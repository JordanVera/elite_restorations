import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import test from "node:test";

import { backupPortalDocumentToDrive, driveFolderName, parseServiceAccountJson, resolveDriveConfig } from "./google-drive-backup";

const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const pem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
const serviceJson = JSON.stringify({
  client_email: "backup@example.iam.gserviceaccount.com",
  private_key: pem,
});

const pdf = new Uint8Array(Array.from("%PDF-1.7\nhello", (char) => char.charCodeAt(0)));

type Call = { url: string; method: string; body: string };

function textBody(body: BodyInit | null | undefined): string {
  if (!body) return "";
  if (typeof body === "string") return body;
  if (body instanceof URLSearchParams) return body.toString();
  if (body instanceof Uint8Array) return Buffer.from(body).toString("utf8");
  return "";
}

function mockFetch(handler: (call: Call) => { status?: number; json: unknown } | Promise<{ status?: number; json: unknown }>) {
  const calls: Call[] = [];
  const fetchImpl: typeof fetch = async (input, init) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    const call = { url, method: init?.method ?? "GET", body: textBody(init?.body) };
    calls.push(call);
    const result = await handler(call);
    return new Response(JSON.stringify(result.json), {
      status: result.status ?? 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  return { fetchImpl, calls };
}

const baseRequest = {
  title: "Kitchen agreement",
  category: "CONTRACT" as const,
  fileName: "agreement.pdf",
  mimeType: "application/pdf",
  bytes: pdf,
  customerName: "Ada Lovelace",
};

test("parseServiceAccountJson accepts raw JSON and base64 JSON", () => {
  const parsed = parseServiceAccountJson(serviceJson);
  assert.equal(parsed?.clientEmail, "backup@example.iam.gserviceaccount.com");
  assert.match(parsed?.privateKey ?? "", /BEGIN PRIVATE KEY/);
  const encoded = parseServiceAccountJson(Buffer.from(serviceJson).toString("base64"));
  assert.equal(encoded?.clientEmail, parsed?.clientEmail);
  assert.equal(parseServiceAccountJson("not-json"), null);
  assert.equal(parseServiceAccountJson(""), null);
});

test("resolveDriveConfig distinguishes missing, incomplete, and ready", () => {
  assert.equal(resolveDriveConfig({}).status, "missing");
  assert.equal(resolveDriveConfig({ GOOGLE_DRIVE_ROOT_FOLDER_ID: "root" }).status, "incomplete");
  const ready = resolveDriveConfig({
    GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: serviceJson,
    GOOGLE_DRIVE_ROOT_FOLDER_ID: "root-folder",
    GOOGLE_DRIVE_CLIENT_ID: "ignored-when-service-account-is-set",
  });
  assert.equal(ready.status, "ready");
  if (ready.status === "ready") assert.equal(ready.mode, "service_account");
  const oauth = resolveDriveConfig({
    GOOGLE_DRIVE_CLIENT_ID: "client",
    GOOGLE_DRIVE_CLIENT_SECRET: "secret",
    GOOGLE_DRIVE_REFRESH_TOKEN: "refresh",
    GOOGLE_DRIVE_ROOT_FOLDER_ID: "root-folder",
  });
  assert.equal(oauth.status, "ready");
  if (oauth.status === "ready") assert.equal(oauth.mode, "oauth");
});

test("backup returns NOT_CONFIGURED without calling Drive when env is empty", async () => {
  let called = false;
  const fetchImpl: typeof fetch = async () => {
    called = true;
    return new Response("nope", { status: 500 });
  };
  const result = await backupPortalDocumentToDrive(baseRequest, { env: {}, fetch: fetchImpl });
  assert.deepEqual(result, { status: "NOT_CONFIGURED" });
  assert.equal(called, false);
});

test("backup returns FAILED for a partial setup without calling Drive", async () => {
  let called = false;
  const fetchImpl: typeof fetch = async () => {
    called = true;
    return new Response("{}", { status: 500 });
  };
  const result = await backupPortalDocumentToDrive(baseRequest, {
    env: { GOOGLE_DRIVE_CLIENT_ID: "only-client" },
    fetch: fetchImpl,
  });
  assert.equal(result.status, "FAILED");
  if (result.status === "FAILED") assert.match(result.error, /GOOGLE_DRIVE_CLIENT_SECRET/);
  assert.equal(called, false);
});

test("service account backup reuses a case-insensitive customer folder and uploads multipart", async () => {
  const { fetchImpl, calls } = mockFetch((call) => {
    if (call.url.startsWith("https://oauth2.googleapis.com/token")) {
      assert.match(call.body, /grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer/);
      return { json: { access_token: "token-1", expires_in: 3600 } };
    }
    if (call.url.startsWith("https://www.googleapis.com/drive/v3/files?")) {
      assert.match(call.url, /supportsAllDrives=true/);
      assert.match(call.url, /includeItemsFromAllDrives=true/);
      return { json: { files: [{ id: "folder-ada", name: "ada lovelace" }] } };
    }
    if (call.url.startsWith("https://www.googleapis.com/upload/drive/v3/files?")) {
      assert.match(call.url, /uploadType=multipart/);
      assert.match(call.url, /supportsAllDrives=true/);
      assert.match(call.body, /\[Contract\] Kitchen agreement\.pdf/);
      assert.match(call.body, /%PDF-1\.7/);
      assert.match(call.body, /folder-ada/);
      return { json: { id: "file-1", webViewLink: "https://drive.google.com/file/d/file-1/view" } };
    }
    return { status: 404, json: { error: { message: "unexpected" } } };
  });

  const result = await backupPortalDocumentToDrive(baseRequest, {
    env: { GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: serviceJson, GOOGLE_DRIVE_ROOT_FOLDER_ID: "root-folder" },
    fetch: fetchImpl,
  });
  assert.deepEqual(result, {
    status: "SYNCED",
    driveFileId: "file-1",
    driveFolderId: "folder-ada",
    driveWebViewLink: "https://drive.google.com/file/d/file-1/view",
  });
  assert.equal(calls.some((call) => call.method === "POST" && call.url.includes("/drive/v3/files?supportsAllDrives")), false);
});

test("backup creates a customer folder when none matches, including apostrophes in the name", async () => {
  const { fetchImpl, calls } = mockFetch((call) => {
    if (call.url.startsWith("https://oauth2.googleapis.com/token")) {
      assert.match(call.body, /grant_type=refresh_token/);
      assert.doesNotMatch(call.body, /jwt-bearer/);
      return { json: { access_token: "token-oauth", expires_in: 3600 } };
    }
    if (call.url.includes("/drive/v3/files?") && call.url.includes("mimeType")) {
      assert.match(call.url, /includeItemsFromAllDrives=true/);
      return { json: { files: [{ id: "other", name: "Someone Else" }] } };
    }
    if (call.method === "POST" && call.url.startsWith("https://www.googleapis.com/drive/v3/files?")) {
      assert.match(call.url, /supportsAllDrives=true/);
      const created = JSON.parse(call.body) as { name: string; parents: string[]; mimeType: string };
      assert.equal(created.name, "Mary O'Brien");
      assert.deepEqual(created.parents, ["root-folder"]);
      assert.equal(created.mimeType, "application/vnd.google-apps.folder");
      return { json: { id: "folder-new" } };
    }
    if (call.url.includes("uploadType=multipart")) {
      assert.match(call.body, /folder-new/);
      return { json: { id: "file-2", webViewLink: "https://evil.example/phish" } };
    }
    return { status: 500, json: { error: { message: "unexpected" } } };
  });

  const result = await backupPortalDocumentToDrive(
    { ...baseRequest, customerName: "  Mary   O'Brien ", title: "Permit set", category: "PERMIT", fileName: "permit.pdf" },
    {
      env: {
        GOOGLE_DRIVE_CLIENT_ID: "client",
        GOOGLE_DRIVE_CLIENT_SECRET: "secret",
        GOOGLE_DRIVE_REFRESH_TOKEN: "refresh",
        GOOGLE_DRIVE_ROOT_FOLDER_ID: "root-folder",
      },
      fetch: fetchImpl,
    },
  );
  assert.equal(result.status, "SYNCED");
  if (result.status === "SYNCED") {
    assert.equal(result.driveFolderId, "folder-new");
    assert.equal(result.driveFileId, "file-2");
    assert.equal(result.driveWebViewLink, null);
  }
  assert.equal(driveFolderName("  Mary   O'Brien "), "Mary O'Brien");
  assert.ok(calls.some((call) => call.url.includes("folder-new") || call.body.includes("folder-new")));
});

test("a saved portal folder skips lookup, and an existing Drive file is updated", async () => {
  const { fetchImpl, calls } = mockFetch((call) => {
    if (call.url.startsWith("https://oauth2.googleapis.com/token")) return { json: { access_token: "token-3", expires_in: 3600 } };
    if (call.method === "PATCH" && call.url.includes("/upload/drive/v3/files/existing-file")) {
      assert.match(call.url, /uploadType=multipart/);
      assert.doesNotMatch(call.body, /"parents"/);
      return { json: { id: "existing-file", webViewLink: "https://drive.google.com/file/d/existing-file/view" } };
    }
    return { status: 500, json: { error: { message: "lookup should not run" } } };
  });
  const result = await backupPortalDocumentToDrive(
    { ...baseRequest, googleDriveFolderId: "saved-folder", driveFileId: "existing-file" },
    {
      env: { GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: Buffer.from(serviceJson).toString("base64"), GOOGLE_DRIVE_ROOT_FOLDER_ID: "root" },
      fetch: fetchImpl,
    },
  );
  assert.equal(result.status, "SYNCED");
  if (result.status === "SYNCED") {
    assert.equal(result.driveFolderId, "saved-folder");
    assert.equal(result.driveFileId, "existing-file");
  }
  assert.equal(calls.some((call) => call.url.includes("mimeType")), false);
});

test("Drive API failures return FAILED and do not throw", async () => {
  const { fetchImpl } = mockFetch((call) => {
    if (call.url.startsWith("https://oauth2.googleapis.com/token")) return { json: { access_token: "token-4", expires_in: 3600 } };
    if (call.url.includes("mimeType")) return { status: 403, json: { error: { message: "The user does not have permission. ya29.super-secret" } } };
    return { status: 500, json: {} };
  });
  const result = await backupPortalDocumentToDrive(baseRequest, {
    env: { GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: serviceJson, GOOGLE_DRIVE_ROOT_FOLDER_ID: "root" },
    fetch: fetchImpl,
  });
  assert.equal(result.status, "FAILED");
  if (result.status === "FAILED") {
    assert.match(result.error, /permission/);
    assert.equal(result.error.includes("ya29.super-secret"), false);
    assert.equal(result.error.includes(pem.slice(30, 60)), false);
  }
});

test("an HTML error page becomes a short staff-facing message", async () => {
  const fetchImpl: typeof fetch = async (input) => {
    const url = String(input);
    if (url.startsWith("https://oauth2.googleapis.com/token")) {
      return new Response("<html><body>bad gateway</body></html>", { status: 502, headers: { "Content-Type": "text/html" } });
    }
    return new Response("no", { status: 500 });
  };
  const result = await backupPortalDocumentToDrive(baseRequest, {
    env: { GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: serviceJson, GOOGLE_DRIVE_ROOT_FOLDER_ID: "root" },
    fetch: fetchImpl,
  });
  assert.deepEqual(result, { status: "FAILED", error: "Google Drive returned an unexpected response." });
});
