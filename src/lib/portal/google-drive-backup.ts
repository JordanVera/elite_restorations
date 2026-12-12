import "server-only";

import { createHash, createSign, randomBytes } from "node:crypto";

import {
  driveBackupFileName,
  type PortalDocumentCategory,
} from "@/lib/portal/documents";

/**
 * Google Drive REST API v3 backup for a portal document.
 * Auth is a service-account JWT or an OAuth refresh token. No googleapis client.
 *
 * Shared drives: folder lookup sends supportsAllDrives and includeItemsFromAllDrives.
 * Folder create and file upload send supportsAllDrives. includeItemsFromAllDrives is a
 * list/get parameter; Drive rejects it on files.create.
 */

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive";
const FOLDER_MIME = "application/vnd.google-apps.folder";

export type DriveBackupRequest = {
  title: string;
  category: PortalDocumentCategory;
  fileName: string;
  mimeType: string;
  bytes: Uint8Array;
  customerName: string;
  /** Saved folder on the portal, when a previous backup already chose one. */
  googleDriveFolderId?: string | null;
  /** When set, the backup updates this Drive file instead of adding another copy. */
  driveFileId?: string | null;
};

export type DriveBackupResult =
  | { status: "NOT_CONFIGURED" }
  | { status: "FAILED"; error: string }
  | {
      status: "SYNCED";
      driveFileId: string;
      driveFolderId: string;
      driveWebViewLink: string | null;
    };

export type DriveEnv = Record<string, string | undefined>;

export type DriveBackupOptions = {
  env?: DriveEnv;
  fetch?: typeof fetch;
  now?: () => number;
};

type ServiceAccount = { clientEmail: string; privateKey: string };

type ReadyConfig =
  | { status: "ready"; mode: "service_account"; account: ServiceAccount; rootFolderId: string }
  | { status: "ready"; mode: "oauth"; clientId: string; clientSecret: string; refreshToken: string; rootFolderId: string };

type DriveConfig = ReadyConfig | { status: "missing" } | { status: "incomplete"; error: string };

type TokenCache = { key: string; token: string; expiresAt: number };

let tokenCache: TokenCache | null = null;

export function parseServiceAccountJson(raw: string): ServiceAccount | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const candidates = [trimmed];
  if (!trimmed.startsWith("{")) {
    try {
      candidates.push(Buffer.from(trimmed, "base64").toString("utf8"));
    } catch {
      return null;
    }
  }
  for (const text of candidates) {
    try {
      const json = JSON.parse(text) as { client_email?: unknown; private_key?: unknown };
      if (typeof json.client_email !== "string" || typeof json.private_key !== "string") continue;
      const privateKey = json.private_key.includes("\\n") ? json.private_key.replace(/\\n/g, "\n") : json.private_key;
      if (!privateKey.includes("BEGIN") || !json.client_email.includes("@")) continue;
      return { clientEmail: json.client_email, privateKey };
    } catch {
      continue;
    }
  }
  return null;
}

export function driveFolderName(customerName: string): string {
  return customerName.replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);
}

/** missing = no Drive env at all. incomplete = a partial setup staff should see as a failure. */
export function resolveDriveConfig(env: DriveEnv): DriveConfig {
  const rootFolderId = env.GOOGLE_DRIVE_ROOT_FOLDER_ID?.trim() ?? "";
  const serviceRaw = env.GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON?.trim() ?? "";
  const clientId = env.GOOGLE_DRIVE_CLIENT_ID?.trim() ?? "";
  const clientSecret = env.GOOGLE_DRIVE_CLIENT_SECRET?.trim() ?? "";
  const refreshToken = env.GOOGLE_DRIVE_REFRESH_TOKEN?.trim() ?? "";
  const oauthStarted = Boolean(clientId || clientSecret || refreshToken);

  if (serviceRaw) {
    const account = parseServiceAccountJson(serviceRaw);
    if (!account) return { status: "incomplete", error: "GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON could not be read." };
    if (!rootFolderId) return { status: "incomplete", error: "GOOGLE_DRIVE_ROOT_FOLDER_ID is not set." };
    return { status: "ready", mode: "service_account", account, rootFolderId };
  }

  if (oauthStarted || rootFolderId) {
    const missing: string[] = [];
    if (!clientId) missing.push("GOOGLE_DRIVE_CLIENT_ID");
    if (!clientSecret) missing.push("GOOGLE_DRIVE_CLIENT_SECRET");
    if (!refreshToken) missing.push("GOOGLE_DRIVE_REFRESH_TOKEN");
    if (!rootFolderId) missing.push("GOOGLE_DRIVE_ROOT_FOLDER_ID");
    if (missing.length) return { status: "incomplete", error: `Google Drive backup is missing ${missing.join(", ")}.` };
    return { status: "ready", mode: "oauth", clientId, clientSecret, refreshToken, rootFolderId };
  }

  return { status: "missing" };
}

function cleanDriveError(message: string): string {
  const trimmed = message.replace(/\s+/g, " ").trim();
  const redacted = trimmed
    .replace(/ya29\.[A-Za-z0-9_\-]+/g, "[token]")
    .replace(/-----BEGIN[\s\S]*?-----END [^-]+-----/g, "[key]");
  if (!redacted || redacted.startsWith("<") || redacted.toLowerCase().includes("<html")) {
    return "Google Drive returned an unexpected response.";
  }
  return redacted.slice(0, 400);
}

function cacheKey(config: ReadyConfig): string {
  if (config.mode === "service_account") return `sa:${config.account.clientEmail}`;
  return `oa:${createHash("sha256").update(config.refreshToken).digest("hex")}`;
}

function base64url(value: string | Buffer): string {
  const buffer = typeof value === "string" ? Buffer.from(value) : value;
  return buffer.toString("base64url");
}

function signServiceAccountJwt(account: ServiceAccount, nowSeconds: number): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64url(
    JSON.stringify({
      iss: account.clientEmail,
      scope: DRIVE_SCOPE,
      aud: TOKEN_URL,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    }),
  );
  const unsigned = `${header}.${payload}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  return `${unsigned}.${signer.sign(account.privateKey).toString("base64url")}`;
}

async function readGoogleError(response: Response): Promise<string> {
  const text = await response.text().catch(() => "");
  try {
    const json = JSON.parse(text) as {
      error?: { message?: string } | string;
      error_description?: string;
    };
    if (typeof json.error === "string") return json.error_description || json.error;
    if (json.error && typeof json.error === "object" && json.error.message) return json.error.message;
  } catch {
    if (text.trim().startsWith("<") || /<html/i.test(text)) return "Google Drive returned an unexpected response.";
  }
  return `Google Drive request failed (${response.status}).`;
}

async function driveFetch(
  fetchImpl: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs = 30_000,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw new Error("Google Drive request timed out.");
    throw error instanceof Error ? error : new Error("Google Drive request failed.");
  } finally {
    clearTimeout(timer);
  }
}

async function accessToken(config: ReadyConfig, fetchImpl: typeof fetch, nowMs: number, useCache: boolean): Promise<string> {
  const key = cacheKey(config);
  if (useCache && tokenCache && tokenCache.key === key && tokenCache.expiresAt > nowMs + 60_000) return tokenCache.token;

  const body = new URLSearchParams();
  if (config.mode === "service_account") {
    body.set("grant_type", "urn:ietf:params:oauth:grant-type:jwt-bearer");
    body.set("assertion", signServiceAccountJwt(config.account, Math.floor(nowMs / 1000)));
  } else {
    body.set("grant_type", "refresh_token");
    body.set("client_id", config.clientId);
    body.set("client_secret", config.clientSecret);
    body.set("refresh_token", config.refreshToken);
  }

  const response = await driveFetch(fetchImpl, TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) throw new Error(await readGoogleError(response));
  const json = (await response.json()) as { access_token?: unknown; expires_in?: unknown };
  if (typeof json.access_token !== "string" || !json.access_token) throw new Error("Google Drive did not return an access token.");
  const expiresIn = typeof json.expires_in === "number" ? json.expires_in : 3600;
  if (useCache) tokenCache = { key, token: json.access_token, expiresAt: nowMs + expiresIn * 1000 };
  return json.access_token;
}

type DriveFile = { id?: string; name?: string; webViewLink?: string };

async function driveJson(
  fetchImpl: typeof fetch,
  url: string,
  token: string,
  init?: RequestInit,
): Promise<{ files?: DriveFile[]; nextPageToken?: string; id?: string; webViewLink?: string }> {
  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${token}`);
  const response = await driveFetch(fetchImpl, url, { ...init, headers });
  if (!response.ok) throw new Error(await readGoogleError(response));
  return (await response.json()) as { files?: DriveFile[]; nextPageToken?: string; id?: string; webViewLink?: string };
}

function quoteDriveId(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

async function findCustomerFolder(
  fetchImpl: typeof fetch,
  token: string,
  rootFolderId: string,
  customerName: string,
): Promise<string | null> {
  const wanted = driveFolderName(customerName).toLowerCase();
  if (!wanted) return null;
  let pageToken = "";
  for (let page = 0; page < 20; page += 1) {
    const url = new URL("https://www.googleapis.com/drive/v3/files");
    url.searchParams.set(
      "q",
      `'${quoteDriveId(rootFolderId)}' in parents and mimeType = '${FOLDER_MIME}' and trashed = false`,
    );
    url.searchParams.set("fields", "nextPageToken,files(id,name)");
    url.searchParams.set("pageSize", "100");
    url.searchParams.set("supportsAllDrives", "true");
    url.searchParams.set("includeItemsFromAllDrives", "true");
    url.searchParams.set("corpora", "allDrives");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const data = await driveJson(fetchImpl, url.toString(), token);
    for (const file of data.files ?? []) {
      if (file.id && file.name && file.name.trim().toLowerCase() === wanted) return file.id;
    }
    if (!data.nextPageToken) return null;
    pageToken = data.nextPageToken;
  }
  return null;
}

async function createCustomerFolder(
  fetchImpl: typeof fetch,
  token: string,
  rootFolderId: string,
  customerName: string,
): Promise<string> {
  const name = driveFolderName(customerName);
  if (!name) throw new Error("Customer name is missing, so a Drive folder could not be created.");
  const url = "https://www.googleapis.com/drive/v3/files?supportsAllDrives=true&fields=id";
  const data = await driveJson(fetchImpl, url, token, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, mimeType: FOLDER_MIME, parents: [rootFolderId] }),
  });
  if (!data.id) throw new Error("Google Drive did not return a folder id.");
  return data.id;
}

function ownedBytes(bytes: Uint8Array): Uint8Array<ArrayBuffer> {
  const copy = new ArrayBuffer(bytes.byteLength);
  const view = new Uint8Array(copy);
  view.set(bytes);
  return view;
}

function multipartRelated(metadata: Record<string, unknown>, bytes: Uint8Array, mimeType: string): { body: Uint8Array<ArrayBuffer>; contentType: string } {
  const boundary = `erdoc_${randomBytes(12).toString("hex")}`;
  const head = Buffer.from(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n`);
  const mid = Buffer.from(`--${boundary}\r\nContent-Type: ${mimeType}\r\n\r\n`);
  const tail = Buffer.from(`\r\n--${boundary}--`);
  return { body: ownedBytes(Buffer.concat([head, mid, Buffer.from(bytes), tail])), contentType: `multipart/related; boundary=${boundary}` };
}

function safeDriveLink(value: unknown): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    if (url.hostname !== "drive.google.com" && url.hostname !== "docs.google.com") return null;
    return url.toString();
  } catch {
    return null;
  }
}

async function uploadDocument(
  fetchImpl: typeof fetch,
  token: string,
  folderId: string,
  request: DriveBackupRequest,
): Promise<{ id: string; webViewLink: string | null }> {
  const name = driveBackupFileName(request.category, request.fileName, request.title);
  const existing = request.driveFileId?.trim() || "";
  const send = async (fileId: string | null) => {
    const metadata: Record<string, unknown> = { name };
    if (!fileId) metadata.parents = [folderId];
    const payload = multipartRelated(metadata, request.bytes, request.mimeType);
    const path = fileId
      ? `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(fileId)}?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink`
      : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id,webViewLink";
    const headers = new Headers({ Authorization: `Bearer ${token}`, "Content-Type": payload.contentType });
    const response = await driveFetch(
      fetchImpl,
      path,
      { method: fileId ? "PATCH" : "POST", headers, body: payload.body },
      60_000,
    );
    return response;
  };

  let response = await send(existing || null);
  if (existing && response.status === 404) response = await send(null);
  if (!response.ok) throw new Error(await readGoogleError(response));
  const json = (await response.json()) as { id?: unknown; webViewLink?: unknown };
  if (typeof json.id !== "string" || !json.id) throw new Error("Google Drive did not return a file id.");
  return { id: json.id, webViewLink: safeDriveLink(json.webViewLink) };
}

/**
 * Copies one portal document into the customer's Drive folder.
 * Never throws: missing env is NOT_CONFIGURED, and API failures are FAILED.
 * Future signed-PDF flows should call this same function.
 */
export async function backupPortalDocumentToDrive(
  request: DriveBackupRequest,
  options: DriveBackupOptions = {},
): Promise<DriveBackupResult> {
  try {
    const env = options.env ?? process.env;
    const config = resolveDriveConfig(env);
    if (config.status === "missing") return { status: "NOT_CONFIGURED" };
    if (config.status === "incomplete") return { status: "FAILED", error: config.error };

    const fetchImpl = options.fetch ?? fetch;
    const nowMs = options.now?.() ?? Date.now();
    const token = await accessToken(config, fetchImpl, nowMs, !options.fetch);
    const savedFolder = request.googleDriveFolderId?.trim() || "";
    const folderId =
      savedFolder ||
      (await findCustomerFolder(fetchImpl, token, config.rootFolderId, request.customerName)) ||
      (await createCustomerFolder(fetchImpl, token, config.rootFolderId, request.customerName));
    const uploaded = await uploadDocument(fetchImpl, token, folderId, request);
    return {
      status: "SYNCED",
      driveFileId: uploaded.id,
      driveFolderId: folderId,
      driveWebViewLink: uploaded.webViewLink,
    };
  } catch (error) {
    return { status: "FAILED", error: cleanDriveError(error instanceof Error ? error.message : "Google Drive backup failed.") };
  }
}
