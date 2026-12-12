import { createSign, randomBytes } from "node:crypto";

export type DriveSyncInput = {
  filename: string;
  bytes: Uint8Array;
  title: string;
};

export type DriveSyncResult =
  | { synced: false; reason: "unconfigured" | "error"; message?: string }
  | { synced: true; fileId: string };

type ServiceAccount = {
  client_email: string;
  private_key: string;
  token_uri: string;
};

const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive";
const TOKEN_URI = "https://oauth2.googleapis.com/token";

/**
 * Copies a signed PDF into a Drive folder when both environment variables are set.
 * Missing configuration returns immediately and does not call the network.
 */
export async function syncSignedAgreementToDrive(
  input: DriveSyncInput,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<DriveSyncResult> {
  const json = env.GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON?.trim();
  const folderId = env.GOOGLE_DRIVE_AGREEMENTS_FOLDER_ID?.trim();
  if (!json || !folderId) return { synced: false, reason: "unconfigured" };

  try {
    const account = parseServiceAccount(json);
    const accessToken = await fetchAccessToken(account, fetchImpl);
    const fileId = await uploadPdf(accessToken, folderId, input, fetchImpl);
    return { synced: true, fileId };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Drive upload failed.";
    return { synced: false, reason: "error", message };
  }
}

function parseServiceAccount(json: string): ServiceAccount {
  let parsed: { client_email?: unknown; private_key?: unknown; token_uri?: unknown };
  try {
    parsed = JSON.parse(json) as { client_email?: unknown; private_key?: unknown; token_uri?: unknown };
  } catch {
    throw new Error("Service account JSON could not be read.");
  }
  if (typeof parsed.client_email !== "string" || !parsed.client_email.includes("@")) {
    throw new Error("Service account JSON is missing client_email.");
  }
  if (typeof parsed.private_key !== "string" || !parsed.private_key.includes("PRIVATE KEY")) {
    throw new Error("Service account JSON is missing private_key.");
  }
  const tokenUri = typeof parsed.token_uri === "string" && parsed.token_uri.startsWith("https://") ? parsed.token_uri : TOKEN_URI;
  return {
    client_email: parsed.client_email,
    private_key: parsed.private_key.replace(/\\n/g, "\n"),
    token_uri: tokenUri,
  };
}

function serviceAccountJwt(account: ServiceAccount, nowSeconds: number): string {
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = base64url(
    JSON.stringify({
      iss: account.client_email,
      scope: DRIVE_SCOPE,
      aud: account.token_uri,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    }),
  );
  const signingInput = `${header}.${claims}`;
  const signer = createSign("RSA-SHA256");
  signer.update(signingInput);
  signer.end();
  return `${signingInput}.${signer.sign(account.private_key).toString("base64url")}`;
}

async function fetchAccessToken(account: ServiceAccount, fetchImpl: typeof fetch): Promise<string> {
  const assertion = serviceAccountJwt(account, Math.floor(Date.now() / 1000));
  const response = await fetchImpl(account.token_uri, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Drive authorization failed (${response.status}).`);
  const payload = (await response.json()) as { access_token?: unknown };
  if (typeof payload.access_token !== "string" || !payload.access_token) throw new Error("Drive authorization returned no token.");
  return payload.access_token;
}

async function uploadPdf(accessToken: string, folderId: string, input: DriveSyncInput, fetchImpl: typeof fetch): Promise<string> {
  const boundary = `er-agreement-${randomBytes(8).toString("hex")}`;
  const meta = JSON.stringify({
    name: input.filename,
    parents: [folderId],
    mimeType: "application/pdf",
    description: input.title,
  });
  const preamble = Buffer.from(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/pdf\r\n\r\n`,
  );
  const closing = Buffer.from(`\r\n--${boundary}--`);
  const body = Buffer.concat([preamble, Buffer.from(input.bytes), closing]);
  const response = await fetchImpl(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&supportsAllDrives=true&fields=id",
    {
      method: "POST",
      headers: {
        authorization: `Bearer ${accessToken}`,
        "content-type": `multipart/related; boundary=${boundary}`,
      },
      body,
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!response.ok) throw new Error(`Drive upload failed (${response.status}).`);
  const payload = (await response.json()) as { id?: unknown };
  if (typeof payload.id !== "string" || !payload.id) throw new Error("Drive upload returned no file id.");
  return payload.id;
}

function base64url(value: string): string {
  return Buffer.from(value).toString("base64url");
}
