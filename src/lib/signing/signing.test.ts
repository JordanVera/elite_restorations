import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { PDFDocument } from "pdf-lib";

import { CERTIFICATE_TITLE } from "@/lib/agreements/constants";
import { sha256Hex } from "@/lib/agreements/bytes";
import { portalCopyProblem } from "@/lib/copy-guards";
import { customerSigningStatus } from "@/lib/signing/access";
import { addBusinessDays, cancellationDate, chicagoCivil, isBusinessDay, isFederalHoliday } from "@/lib/signing/business-days";
import { collectSigningStrings, signingCopy } from "@/lib/signing/copy";
import { completeCustomerSigning, type ReadySigningRecord } from "@/lib/signing/complete";
import {
  INITIAL_LABELS,
  SERVICE_LABELS,
  emptyDraft,
  parseAgreementDraft,
  parseSignBody,
} from "@/lib/signing/fields";
import { signingNotice } from "@/lib/signing/notice";
import { appendAuditCertificate, executeAgreementPdf, fillAgreementTemplate, type ExecutionStamp } from "@/lib/signing/stamp";
import { isSigningTokenShape } from "@/lib/signing/token";

const TEMPLATE = "private/templates/representation-agreement.pdf";
const TEMPLATE_SHA = "bcb00f46acc37c6c34dbacd3ea15082659bd7e0ff2bcaddcf3c59a5ee7523fc7";
const SIGNED_AT = new Date("2026-12-17T18:00:00.000Z");

const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64",
);

function pdfPlaintext(bytes: Uint8Array): string {
  const dir = mkdtempSync(path.join(tmpdir(), "sign-pdf-"));
  const file = path.join(dir, "doc.pdf");
  writeFileSync(file, bytes);
  return execFileSync("pdftotext", ["-layout", file, "-"], { encoding: "utf8" });
}

function sampleDraft() {
  const draft = emptyDraft();
  draft.agreementDate = "2026-12-01";
  draft.clientNames = "Jordan Vera";
  draft.phone = "(713) 555-0100";
  draft.propertyAddress = "1842 Oak Shadow Lane";
  draft.email = "jordan@example.com";
  draft.cityZip = "Katy 77494";
  draft.mortgageCompany = "First Lien Bank";
  draft.insuranceCarrier = "Harbor Mutual";
  draft.claimNumber = "CLM-88421";
  draft.dateOfLoss = "2026-11-02";
  draft.policyDeductible = "2,500";
  draft.services.roofing = true;
  draft.services.other = true;
  draft.servicesOther = "Siding";
  draft.depositOverride = "1,000";
  draft.coOwnerEnabled = true;
  draft.coOwnerName = "Riley Chen";
  return draft;
}

function execution(extra: Partial<ExecutionStamp> = {}): ExecutionStamp {
  return {
    fields: sampleDraft(),
    transactionAt: SIGNED_AT,
    initials: { deductible: "QV", estimateFee: "QV", liquidated: "QV", disclosure: "QV" },
    client: { mode: "TYPE", name: "Jordan Vera", text: "Jordan Vera", signedAt: SIGNED_AT },
    coOwner: { mode: "TYPE", name: "Riley Chen", text: "Riley Chen", signedAt: SIGNED_AT },
    elite: null,
    ...extra,
  };
}

test("the representation template stays private, verbatim, and eight pages", async () => {
  assert.equal(existsSync(TEMPLATE), true);
  assert.equal(existsSync("public/templates/representation-agreement.pdf"), false);
  assert.equal(existsSync("public/representation-agreement.pdf"), false);
  const bytes = readFileSync(TEMPLATE);
  assert.equal(sha256Hex(bytes), TEMPLATE_SHA);
  const doc = await PDFDocument.load(bytes);
  assert.equal(doc.getPageCount(), 8);
  const text = execFileSync("pdftotext", ["-layout", TEMPLATE, "-"], { encoding: "utf8" });
  assert.match(text, /Client initials:/);
  assert.match(text, /NOTICE OF CANCELLATION/);
  assert.match(text, /Texas Property Code/);
  assert.doesNotMatch(text, /CLM-88421/);
});

test("cancellation dates count Monday through Saturday and skip Sundays and federal holidays", () => {
  assert.equal(isBusinessDay({ year: 2026, month: 12, day: 19 }), true);
  assert.equal(isBusinessDay({ year: 2026, month: 12, day: 20 }), false);
  assert.equal(isFederalHoliday({ year: 2026, month: 12, day: 25 }), true);
  assert.equal(isFederalHoliday({ year: 2026, month: 1, day: 19 }), true);
  assert.deepEqual(addBusinessDays({ year: 2026, month: 12, day: 18 }, 3), { year: 2026, month: 12, day: 22 });
  assert.deepEqual(addBusinessDays({ year: 2026, month: 12, day: 23 }, 3), { year: 2026, month: 12, day: 28 });
  assert.deepEqual(addBusinessDays({ year: 2026, month: 7, day: 2 }, 3), { year: 2026, month: 7, day: 7 });
  assert.deepEqual(addBusinessDays({ year: 2022, month: 12, day: 30 }, 3), { year: 2023, month: 1, day: 4 });
  assert.deepEqual(chicagoCivil(SIGNED_AT), { year: 2026, month: 12, day: 17 });
  assert.deepEqual(chicagoCivil(new Date("2026-12-17T05:00:00.000Z")), { year: 2026, month: 12, day: 16 });
  assert.deepEqual(cancellationDate(SIGNED_AT).cancelBy, { year: 2026, month: 12, day: 21 });
});

test("staff fields require a client, an address, a service, and a co-owner name when that box is on", () => {
  const bad = parseAgreementDraft({ clientNames: "A", propertyAddress: "12", cityZip: "Katy 77494", services: { roofing: true } });
  assert.equal(bad.ok, false);
  const missingService = parseAgreementDraft({ clientNames: "Jordan Vera", propertyAddress: "1842 Oak Shadow Lane", cityZip: "Katy 77494" });
  assert.equal(missingService.ok, false);
  const co = parseAgreementDraft({
    ...sampleDraft(),
    services: sampleDraft().services,
    coOwnerEnabled: true,
    coOwnerName: "",
  });
  assert.equal(co.ok, false);
  const ok = parseAgreementDraft(sampleDraft());
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.draft.policyDeductible, "2,500");
    assert.equal(ok.draft.coOwnerName, "Riley Chen");
  }
});

test("a signature body needs consent, the disclosure, four initials, and a co-owner when enabled", () => {
  const body = {
    consentAccepted: true,
    disclosureAccepted: true,
    signerName: "Jordan Vera",
    initials: { deductible: "qv", estimateFee: "J.V.", liquidated: "JV", disclosure: "JV" },
    signatureMode: "TYPE",
    signatureText: "Jordan Vera",
    coOwnerName: "Riley Chen",
    coOwnerSignatureMode: "TYPE",
    coOwnerSignatureText: "Riley Chen",
  };
  const parsed = parseSignBody(body, true);
  assert.equal(parsed.ok, true);
  if (parsed.ok) assert.equal(parsed.body.initials.deductible, "QV");
  assert.equal(parseSignBody({ ...body, consentAccepted: false }, true).ok, false);
  assert.equal(parseSignBody({ ...body, disclosureAccepted: false }, true).ok, false);
  assert.equal(parseSignBody({ ...body, initials: { ...body.initials, liquidated: "" } }, true).ok, false);
  assert.equal(parseSignBody({ ...body, coOwnerName: "" }, true).ok, false);
  assert.equal(parseSignBody(body, false).ok, true);
});

test("invalid, draft, voided, and expired links are 404, and a second signature is 409", () => {
  const now = SIGNED_AT;
  const future = new Date(now.getTime() + 86_400_000);
  const past = new Date(now.getTime() - 1000);
  assert.equal(customerSigningStatus(null, now, "read"), 404);
  assert.equal(customerSigningStatus({ status: "DRAFT", expiresAt: future }, now, "read"), 404);
  assert.equal(customerSigningStatus({ status: "VOIDED", expiresAt: future }, now, "read"), 404);
  assert.equal(customerSigningStatus({ status: "EXPIRED", expiresAt: future }, now, "read"), 404);
  assert.equal(customerSigningStatus({ status: "SENT", expiresAt: past }, now, "sign"), 404);
  assert.equal(customerSigningStatus({ status: "VIEWED", expiresAt: future }, now, "sign"), null);
  assert.equal(customerSigningStatus({ status: "SIGNED", expiresAt: past }, now, "read"), null);
  assert.equal(customerSigningStatus({ status: "SIGNED", expiresAt: past }, now, "sign"), 409);
  assert.equal(isSigningTokenShape("a".repeat(43)), true);
  assert.equal(isSigningTokenShape("short"), false);
});

test("signing page copy and the staff notice avoid banned phrases and do not include a customer send", () => {
  const strings = [...collectSigningStrings(), ...Object.values(INITIAL_LABELS), ...Object.values(SERVICE_LABELS)];
  for (const text of strings) assert.equal(portalCopyProblem("signing", text), null, text);
  const notice = signingNotice({
    id: "req_1",
    adminUrl: "https://eliterestorations.com/admin/agreements/req_1",
    clientNames: "Jordan Vera",
    propertyAddress: "1842 Oak Shadow Lane",
    cityZip: "Katy 77494",
    insuranceCarrier: "Harbor Mutual",
    claimNumber: "CLM-88421",
    signedAt: SIGNED_AT,
  });
  assert.equal(portalCopyProblem("signing notice", `${notice.subject}\n${notice.text}`), null);
  assert.match(notice.text, /\/admin\/agreements\/req_1/);
  assert.doesNotMatch(notice.text, /\/sign\//);
  assert.match(notice.subject, /Jordan Vera/);
  const notify = readFileSync("src/server/signing/notify.ts", "utf8");
  const customer = readFileSync("src/server/signing/customer.ts", "utf8");
  assert.match(notify, /to: mailbox\.to/);
  assert.match(notify, /after\(/);
  assert.doesNotMatch(customer, /nodemailer/);
});

test("private signing routes stay noindex and out of the public sitemap", () => {
  const proxy = readFileSync("src/proxy.ts", "utf8");
  const robots = readFileSync("src/app/robots.ts", "utf8");
  const sitemap = readFileSync("src/app/sitemap.ts", "utf8");
  assert.match(proxy, /isUnder\(pathname, '\/sign'\)/);
  assert.match(proxy, /isUnder\(pathname, '\/api\/sign'\)/);
  assert.match(robots, /'\/sign\$'/);
  assert.match(robots, /'\/sign\/'/);
  assert.doesNotMatch(robots, /disallow: \[[^\]]*'\s*\/sign'\s*,/);
  assert.doesNotMatch(sitemap, /\/sign/);
  assert.match(readFileSync("src/app/sign/layout.tsx", "utf8"), /index: false/);
});

test("filled, signed, and countersigned PDFs land on the agreement and add an audit page", async () => {
  const template = new Uint8Array(readFileSync(TEMPLATE));
  const filled = await fillAgreementTemplate(template, sampleDraft());
  const executed = await executeAgreementPdf(filled, execution());
  const countersigned = await executeAgreementPdf(filled, execution({ elite: { mode: "TYPE", name: "Alex Staff", text: "Elite Owner Sign", signedAt: SIGNED_AT } }));
  const drawn = await executeAgreementPdf(
    filled,
    execution({ client: { mode: "DRAW", name: "Jordan Vera", png: TINY_PNG, signedAt: SIGNED_AT } }),
  );
  const finalPdf = await appendAuditCertificate(executed, {
    agreementId: "sign_test",
    templateVersion: "2026-12-17",
    consentVersion: "2026-12-17",
    consentText: signingCopy.consent,
    clientEmail: "jordan@example.com",
    signerIp: "203.0.113.20",
    signerUserAgent: "TestBrowser/1.0",
    originalSha256: sha256Hex(filled),
    signedContentSha256: sha256Hex(executed),
    execution: execution(),
  });

  assert.equal((await PDFDocument.load(filled)).getPageCount(), 8);
  assert.equal((await PDFDocument.load(executed)).getPageCount(), 8);
  assert.ok((await PDFDocument.load(finalPdf)).getPageCount() >= 9);

  const text = pdfPlaintext(finalPdf);
  assert.match(text, /Jordan Vera/);
  assert.match(text, /Riley Chen/);
  assert.match(text, /1842 Oak Shadow Lane/);
  assert.match(text, /CLM-88421/);
  assert.match(text, /Harbor Mutual/);
  assert.match(text, /2,500/);
  assert.match(text, /1,000/);
  assert.match(text, /Siding/);
  assert.match(text, /December 1, 2026/);
  assert.match(text, /December 17, 2026/);
  assert.match(text, /December 21, 2026/);
  assert.match(text, /QV/);
  assert.match(text, new RegExp(CERTIFICATE_TITLE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(text, /203\.0\.113\.20/);
  assert.match(text, /TestBrowser\/1\.0/);
  assert.match(text, new RegExp(sha256Hex(filled)));
  assert.match(text, new RegExp(sha256Hex(executed)));
  assert.match(text, /ESIGN ACT AND TEXAS UETA CONSENT/);
  assert.match(pdfPlaintext(countersigned), /Elite Owner Sign/);
  assert.match(Buffer.from(drawn).toString("latin1"), /\/Subtype\s*\/Image/);
  assert.doesNotMatch(pdfPlaintext(executed), /Elite Owner Sign/);
});

test("signing stores the PDF, rejects a closed link, and rejects a second signature", async () => {
  const template = new Uint8Array(readFileSync(TEMPLATE));
  const record = (status: ReadySigningRecord["status"]): ReadySigningRecord => ({
    id: "cm1234567890abcd",
    documentType: "REPRESENTATION",
    templateVersion: "2026-12-17",
    status,
    expiresAt: new Date(SIGNED_AT.getTime() + 86_400_000),
    coOwnerEnabled: false,
    fields: { ...sampleDraft(), coOwnerEnabled: false, coOwnerName: "" },
  });
  const uploads: string[] = [];
  const deps = {
    readTemplate: async () => template,
    upload: async (pathname: string) => {
      uploads.push(pathname);
    },
    remove: async () => undefined,
    markSigned: async () => "ok" as const,
  };
  const body = {
    consentAccepted: true,
    disclosureAccepted: true,
    signerName: "Jordan Vera",
    initials: { deductible: "JV", estimateFee: "JV", liquidated: "JV", disclosure: "JV" },
    signatureMode: "TYPE",
    signatureText: "Jordan Vera",
  };
  const closed = await completeCustomerSigning(record("DRAFT"), body, { ip: "203.0.113.20", userAgent: "Test", now: SIGNED_AT }, deps);
  assert.equal(closed.status, 404);
  assert.equal(uploads.length, 0);
  const again = await completeCustomerSigning(record("SIGNED"), body, { ip: "203.0.113.20", userAgent: "Test", now: SIGNED_AT }, deps);
  assert.equal(again.status, 409);
  const ok = await completeCustomerSigning(record("SENT"), body, { ip: "203.0.113.20", userAgent: "Test", now: SIGNED_AT }, deps);
  assert.equal(ok.status, 200);
  if (ok.status === 200) {
    assert.equal(ok.signedSha256.length, 64);
    assert.ok(uploads.some((path) => path.endsWith("/signed.pdf")));
    assert.ok(uploads.some((path) => path.endsWith("/original.pdf")));
  }
});
