import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { inflateSync } from "node:zlib";
import test from "node:test";

import { portalCopyProblem } from "@/lib/copy-guards";
import {
  CERTIFICATE_TITLE,
  agreementOriginalPath,
  hashSnippet,
  isAgreementOriginalPath,
} from "@/lib/agreements/constants";
import {
  cleanSignerName,
  describeAgreementFile,
  formatSignatureTimestamps,
  hashesMatch,
  sha256Hex,
} from "@/lib/agreements/bytes";
import { agreementCopy, collectAgreementStrings } from "@/lib/agreements/copy";
import { syncSignedAgreementToDrive } from "@/lib/agreements/drive";
import { agreementAccessStatus, executeAgreementSign, type LoadedAgreement, type SignCommand, type SignDeps } from "@/lib/agreements/sign";
import { stampAgreementPdf } from "@/lib/agreements/stamp";

const banned =
  /\b(?:certified|authorized|preferred|partner|dealer|guarantee|guaranteed|endorsed|official|gratis)\b|\bfree estimate\b|\bfree consultation\b|\bmold\b|281[-.\s]?748[-.\s]?0227|\b77082\b/i;

const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

const SIGNED_AT = new Date("2026-12-12T18:17:00.000Z");

function pdfPlaintext(bytes: Uint8Array): string {
  const raw = Buffer.from(bytes);
  const parts = [raw.toString("latin1")];
  const source = raw.toString("latin1");
  const re = /stream\r?\n([\s\S]*?)endstream/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(source))) {
    const body = match[1].replace(/^\r?\n/, "").replace(/\r?\n$/, "");
    try {
      parts.push(inflateSync(Buffer.from(body, "latin1")).toString("latin1"));
    } catch {
      // Leave non-flate streams as they are. The raw bytes are already included.
    }
  }
  return parts
    .join("\n")
    .replace(/\\([()\\])/g, "$1")
    .replace(/<([0-9A-Fa-f\s]{4,})>/g, (_full, hex: string) => {
      const cleaned = hex.replace(/\s/g, "");
      if (cleaned.length % 2 !== 0) return _full;
      let out = "";
      for (let i = 0; i < cleaned.length; i += 2) out += String.fromCharCode(Number.parseInt(cleaned.slice(i, i + 2), 16));
      return out;
    });
}

async function blankPdf(): Promise<Uint8Array> {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  doc.addPage([612, 792]);
  const page = doc.getPage(0);
  page.drawText("Representation Agreement body", { x: 48, y: 700, size: 12 });
  return doc.save();
}

test("sha256 matches known vectors and rejects a different file", () => {
  assert.equal(sha256Hex(new Uint8Array()), "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
  assert.equal(sha256Hex(Buffer.from("abc")), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  const hash = sha256Hex(Buffer.from("agreement"));
  assert.equal(hashesMatch(hash, hash.toUpperCase()), true);
  assert.equal(hashesMatch(hash, sha256Hex(Buffer.from("agreement "))), false);
  assert.equal(hashesMatch("abc", "abc"), false);
  assert.equal(hashSnippet(hash), `${hash.slice(0, 12)}…${hash.slice(-8)}`);
});

test("agreement uploads accept PDF magic bytes and reject other files and oversized PDFs", () => {
  assert.equal(describeAgreementFile(Buffer.from("%PDF-1.7\n")), null);
  assert.match(describeAgreementFile(Buffer.from("<html></html>")) ?? "", /PDF/);
  assert.match(describeAgreementFile(new Uint8Array()) ?? "", /empty/);
  assert.match(describeAgreementFile(new Uint8Array(10 * 1024 * 1024 + 1)) ?? "", /10 MB/);
});

test("agreement paths stay inside the portal that owns them", () => {
  const pathname = agreementOriginalPath("portalabc123", "fileid1234");
  assert.equal(isAgreementOriginalPath(pathname, "portalabc123"), true);
  assert.equal(isAgreementOriginalPath(pathname, "portalxyz789"), false);
  assert.equal(isAgreementOriginalPath(`../${pathname}`, "portalabc123"), false);
  assert.equal(isAgreementOriginalPath(pathname.replace("-original.pdf", "-signed.pdf"), "portalabc123"), false);
});

test("customer agreement copy is English and Spanish, names the business, and avoids banned phrases", () => {
  assert.deepEqual(Object.keys(agreementCopy("en")), Object.keys(agreementCopy("es")));
  for (const locale of ["en", "es"] as const) {
    const strings = collectAgreementStrings(locale);
    const joined = strings.join("\n");
    assert.match(joined, /Elite Restorations/);
    assert.match(joined, /\(713\) 909-0034/);
    assert.equal(banned.test(joined), false, joined.match(banned)?.[0] ?? "banned phrase");
    assert.equal(joined.includes("77082"), false);
    for (const text of strings) assert.equal(portalCopyProblem(`${locale} agreement`, text), null, text);
  }
  assert.match(agreementCopy("en").consent, /ESIGN Act/);
  assert.match(agreementCopy("en").consent, /Texas Uniform Electronic Transactions Act \(UETA\)/);
  assert.match(agreementCopy("es").consent, /ESIGN Act/);
  assert.match(agreementCopy("es").consent, /UETA/);
  assert.equal(agreementCopy("en").errors.consent.includes("consent"), true);
});

test("signature timestamps include UTC and Central Time", () => {
  const times = formatSignatureTimestamps(SIGNED_AT);
  assert.equal(times.utc, "2026-12-12 18:17:00 UTC");
  assert.match(times.chicago, /12:17:00/);
  assert.match(times.chicago, /CST/);
});

test("pdf-lib stamps a drawn signature and a typed signature with an audit certificate", async () => {
  const original = await blankPdf();
  const originalHash = sha256Hex(original);
  const { PDFDocument } = await import("pdf-lib");
  const base = {
    title: "Representation Agreement",
    portalReference: "Quote #1042 · Kitchen",
    signerName: "Jordan Vera",
    consentText: agreementCopy("en").consent,
    consentVersion: "2026-12-12",
    signedAt: SIGNED_AT,
    signerIp: "203.0.113.10",
    signerUserAgent: "TestBrowser/1.0",
    originalSha256: originalHash,
    agreementId: "agr_test_record",
    signerEmail: "jordan@example.com",
  };

  const drawn = await stampAgreementPdf(original, { ...base, signatureMode: "DRAW", signaturePng: TINY_PNG });
  const typed = await stampAgreementPdf(original, { ...base, signatureMode: "TYPE", signatureText: "Jordan Vera" });

  for (const [mode, bytes] of [
    ["DRAW", drawn],
    ["TYPE", typed],
  ] as const) {
    const doc = await PDFDocument.load(bytes);
    assert.ok(doc.getPageCount() >= 2, mode);
    const text = pdfPlaintext(bytes);
    assert.match(text, new RegExp(CERTIFICATE_TITLE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    assert.match(text, /Jordan Vera/);
    assert.match(text, /Quote #1042/);
    assert.match(text, /agr_test_record/);
    assert.match(text, /2026-12-12/);
    assert.match(text, /203\.0\.113\.10/);
    assert.match(text, /TestBrowser\/1\.0/);
    assert.match(text, new RegExp(originalHash));
    assert.match(text, /ESIGN ACT AND TEXAS UETA CONSENT/);
    assert.match(text, /Elite Restorations/);
    assert.match(text, /\(713\) 909-0034/);
    assert.equal(text.includes("77082"), false);
    assert.notEqual(sha256Hex(bytes), originalHash);
  }

  assert.match(pdfPlaintext(drawn), /\/Subtype\s*\/Image/);
  assert.doesNotMatch(pdfPlaintext(typed), /\/Subtype\s*\/Image/);
  const typedText = pdfPlaintext(typed);
  assert.match(typedText, /Jordan Vera/);
});

test("a closed link, a foreign portal, and a voided agreement are 404; a second signature is 409", () => {
  const pending = { portalId: "portal-a", status: "PENDING" as const };
  assert.equal(agreementAccessStatus({ portalOpen: false, record: pending, requestPortalId: "portal-a" }), 404);
  assert.equal(agreementAccessStatus({ portalOpen: true, record: null, requestPortalId: "portal-a" }), 404);
  assert.equal(
    agreementAccessStatus({ portalOpen: true, record: { portalId: "portal-b", status: "PENDING" }, requestPortalId: "portal-a" }),
    404,
  );
  assert.equal(
    agreementAccessStatus({ portalOpen: true, record: { portalId: "portal-a", status: "VOIDED" }, requestPortalId: "portal-a" }),
    404,
  );
  assert.equal(agreementAccessStatus({ portalOpen: true, record: { portalId: "portal-a", status: "SIGNED" }, requestPortalId: "portal-a" }), 409);
  assert.equal(agreementAccessStatus({ portalOpen: true, record: pending, requestPortalId: "portal-a" }), null);
});

test("signing requires ESIGN consent, rejects a hash mismatch, and rejects a second signature", async () => {
  const original = await blankPdf();
  const record: LoadedAgreement = {
    id: "agr_1",
    portalId: "portal-a",
    status: "PENDING",
    title: "Representation Agreement",
    originalBlobPathname: "portal-agreements/portal-a/file-original.pdf",
    originalSha256: sha256Hex(original),
    portalReference: "Quote #9 · Bath",
  };
  const uploads: Uint8Array[] = [];
  const deleted: string[] = [];
  let marks = 0;

  const deps = (status: LoadedAgreement["status"] = "PENDING", bytes: Uint8Array | null = original): SignDeps => ({
    load: async (portalId) => (portalId === "portal-a" ? { ...record, status } : null),
    readOriginal: async () => bytes,
    uploadSigned: async (_pathname, body) => {
      uploads.push(body);
      return { url: null };
    },
    deleteBlob: async (pathname) => {
      deleted.push(pathname);
    },
    markSigned: async () => {
      marks += 1;
      return "ok";
    },
    syncDrive: (input) => syncSignedAgreementToDrive(input, {}),
    recordDrive: async () => undefined,
    signedPath: () => "portal-agreements/portal-a/agr_1-signed-test.pdf",
  });

  const command = (overrides: Partial<SignCommand> = {}): SignCommand => ({
    portalId: "portal-a",
    portalOpen: true,
    locale: "en",
    consentAccepted: true,
    signerName: "Jordan Vera",
    signerEmail: "",
    signatureMode: "TYPE",
    signaturePngBase64: "",
    signatureText: "Jordan Vera",
    signerIp: "203.0.113.10",
    signerUserAgent: "TestBrowser/1.0",
    now: SIGNED_AT,
    ...overrides,
  });

  const noConsent = await executeAgreementSign(command({ consentAccepted: false }), deps());
  assert.equal(noConsent.status, 400);
  assert.equal(noConsent.error, "consent");
  assert.equal(uploads.length, 0);

  const mismatch = await executeAgreementSign(command(), deps("PENDING", Buffer.from("%PDF-1.7\nnot the original")));
  assert.equal(mismatch.status, 409);
  assert.equal(mismatch.error, "mismatch");
  assert.equal(uploads.length, 0);

  const again = await executeAgreementSign(command(), deps("SIGNED"));
  assert.equal(again.status, 409);
  assert.equal(again.error, "signed");
  assert.equal(marks, 0);

  const otherPortal = await executeAgreementSign(command({ portalId: "portal-b" }), deps());
  assert.equal(otherPortal.status, 404);
  assert.equal(uploads.length, 0);

  const closed = await executeAgreementSign(command({ portalOpen: false }), deps());
  assert.equal(closed.status, 404);
  assert.equal(closed.error, "closed");

  const typed = await executeAgreementSign(command(), deps());
  assert.equal(typed.status, 200);
  if (typed.status === 200) assert.equal(typed.signedSha256, sha256Hex(uploads[0]));
  assert.equal(marks, 1);

  const drawn = await executeAgreementSign(
    command({ signatureMode: "DRAW", signaturePngBase64: TINY_PNG.toString("base64"), signatureText: "" }),
    deps(),
  );
  assert.equal(drawn.status, 200);
  assert.equal(uploads.length, 2);
  assert.match(pdfPlaintext(uploads[1]), /\/Subtype\s*\/Image/);

  marks = 0;
  const conflictDeps = deps();
  conflictDeps.markSigned = async () => "conflict";
  const conflict = await executeAgreementSign(command(), conflictDeps);
  assert.equal(conflict.status, 409);
  assert.deepEqual(deleted, ["portal-agreements/portal-a/agr_1-signed-test.pdf"]);
});

test("printed names accept ordinary names and reject blanks", () => {
  assert.equal(cleanSignerName("Jordan Vera"), "Jordan Vera");
  assert.equal(cleanSignerName("  María  López "), "María López");
  assert.equal(cleanSignerName("A"), null);
  assert.equal(cleanSignerName("https://example.com"), null);
});

test("Drive archive no-ops when unconfigured and uploads when both variables are set", async () => {
  const input = { filename: "agreement-signed.pdf", bytes: Buffer.from("%PDF-1.4\n"), title: "Representation Agreement" };
  let calls = 0;
  const skipped = await syncSignedAgreementToDrive(input, {}, async () => {
    calls += 1;
    throw new Error("network");
  });
  assert.deepEqual(skipped, { synced: false, reason: "unconfigured" });
  assert.equal(calls, 0);

  const partial = await syncSignedAgreementToDrive(input, { GOOGLE_DRIVE_AGREEMENTS_FOLDER_ID: "folder" }, async () => {
    calls += 1;
    throw new Error("network");
  });
  assert.equal(partial.synced, false);
  if (!partial.synced) assert.equal(partial.reason, "unconfigured");
  assert.equal(calls, 0);

  const invalid = await syncSignedAgreementToDrive(
    input,
    { GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: "{", GOOGLE_DRIVE_AGREEMENTS_FOLDER_ID: "folder" },
    async () => {
      calls += 1;
      throw new Error("network");
    },
  );
  assert.equal(invalid.synced, false);
  if (!invalid.synced) assert.equal(invalid.reason, "error");
  assert.equal(calls, 0);

  const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const pem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
  const seen: string[] = [];
  const synced = await syncSignedAgreementToDrive(
    input,
    {
      GOOGLE_DRIVE_SERVICE_ACCOUNT_JSON: JSON.stringify({
        client_email: "agreements@example.iam.gserviceaccount.com",
        private_key: pem,
        token_uri: "https://oauth2.googleapis.com/token",
      }),
      GOOGLE_DRIVE_AGREEMENTS_FOLDER_ID: "folder-123",
    },
    async (url, init) => {
      const href = String(url);
      seen.push(href);
      if (href.includes("oauth2.googleapis.com")) return Response.json({ access_token: "test-token" });
      const body = Buffer.from(init?.body as Uint8Array);
      assert.equal(body.includes(Buffer.from("%PDF-1.4")), true);
      assert.equal(body.includes(Buffer.from("folder-123")), true);
      assert.equal(new Headers(init?.headers).get("authorization"), "Bearer test-token");
      return Response.json({ id: "drive-file-1" });
    },
  );
  assert.deepEqual(synced, { synced: true, fileId: "drive-file-1" });
  assert.equal(seen.length, 2);
});

test("signing still succeeds when the optional Drive hook is unconfigured", async () => {
  const original = await blankPdf();
  let driveCalls = 0;
  const outcome = await executeAgreementSign(
    {
      portalId: "portal-a",
      portalOpen: true,
      locale: "es",
      consentAccepted: true,
      signerName: "Ana Ruiz",
      signerEmail: "ana@example.com",
      signatureMode: "TYPE",
      signaturePngBase64: "",
      signatureText: "Ana Ruiz",
      signerIp: "198.51.100.4",
      signerUserAgent: "TestBrowser/1.0",
      now: SIGNED_AT,
    },
    {
      load: async () => ({
        id: "agr_es",
        portalId: "portal-a",
        status: "PENDING",
        title: "Acuerdo de representacion",
        originalBlobPathname: "original.pdf",
        originalSha256: sha256Hex(original),
        portalReference: "Quote #3 · Portal",
      }),
      readOriginal: async () => original,
      uploadSigned: async () => ({ url: "https://example.private.blob.vercel-storage.com/signed.pdf" }),
      deleteBlob: async () => undefined,
      markSigned: async (_agreement, patch) => {
        assert.equal(patch.esignConsentAccepted, true);
        assert.equal(patch.signerEmail, "ana@example.com");
        assert.equal(patch.signatureMode, "TYPE");
        return "ok";
      },
      syncDrive: async (file) => {
        driveCalls += 1;
        return syncSignedAgreementToDrive(file, {});
      },
      recordDrive: async () => {
        throw new Error("Drive record should not run when sync is skipped.");
      },
      signedPath: () => "signed.pdf",
    },
  );
  assert.equal(outcome.status, 200);
  assert.equal(driveCalls, 1);
});

test("agreement code does not send email or SMS", () => {
  const root = path.resolve("src");
  const files = [
    "server/portal/agreements.ts",
    "server/portal/agreement-actions.ts",
    "lib/agreements/sign.ts",
    "lib/agreements/stamp.ts",
    "lib/agreements/drive.ts",
    "lib/agreements/copy.ts",
    "app/api/portal/[token]/agreement/sign/route.ts",
    "app/api/portal/[token]/agreement/route.ts",
    "app/api/admin/portals/[id]/agreement/route.ts",
    "components/portal/representation-agreement.tsx",
    "components/admin/portal/agreement-card.tsx",
  ];
  const source = files.map((file) => readFileSync(path.join(root, file), "utf8")).join("\n");
  assert.doesNotMatch(source, /nodemailer|sendMail|sendEmail|scheduleStaff|twilio|messages\.create/i);
});
