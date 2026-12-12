import assert from "node:assert/strict";
import test from "node:test";

import { assertWarrantyCopy } from "@/lib/warranty";

import { documentCopy, warrantyPath } from "./document-copy";
import {
  DOCUMENT_CATEGORY_LABELS,
  DOCUMENT_MAX_BYTES,
  customerCanDownload,
  describeDocumentFile,
  displayFileName,
  documentBlobPath,
  driveBackupFileName,
  parseCustomerVisible,
  resolveDocumentMime,
  sha256Hex,
  sniffDocumentType,
  storageFileName,
  toCustomerDocument,
  verifyDocumentBytes,
  visibleCustomerDocuments,
} from "./documents";

const bytes = (...values: number[]) => new Uint8Array(values);
const ascii = (text: string) => new Uint8Array(Array.from(text, (char) => char.charCodeAt(0)));

const bannedWord =
  /\b(?:certified|authorized|preferred|partner|dealer|guarantee|guaranteed|endorsed|official)\b|\bfree estimate\b|\bmold\b|public adjuster|281[-.\s]?748[-.\s]?0227|\bInc\./i;

test("sniffDocumentType accepts PDF and common images and rejects everything else", () => {
  assert.equal(sniffDocumentType(ascii("%PDF-1.7")), "application/pdf");
  assert.equal(sniffDocumentType(bytes(0xff, 0xd8, 0xff, 0xe0)), "image/jpeg");
  assert.equal(sniffDocumentType(bytes(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)), "image/png");
  assert.equal(sniffDocumentType(ascii("RIFF\0\0\0\0WEBPVP8 ")), "image/webp");
  assert.equal(sniffDocumentType(ascii("<html><script>alert(1)</script>")), null);
  assert.equal(sniffDocumentType(ascii("<svg xmlns='http://www.w3.org/2000/svg'>")), null);
  assert.equal(sniffDocumentType(ascii("\0\0\0\x18ftypheic")), null);
  assert.equal(sniffDocumentType(bytes(0x4d, 0x5a)), null);
});

test("describeDocumentFile enforces PDF, JPG, PNG, WebP, and 25 MB", () => {
  assert.equal(describeDocumentFile({ name: "a.pdf", size: 12, type: "application/pdf" }), null);
  assert.equal(describeDocumentFile({ name: "photo.JPG", size: 12, type: "" }), null);
  assert.equal(describeDocumentFile({ name: "photo.webp", size: 12, type: "application/octet-stream" }), null);
  assert.match(describeDocumentFile({ name: "notes.txt", size: 12, type: "text/plain" }) ?? "", /PDF, JPG, PNG, or WebP/);
  assert.match(describeDocumentFile({ name: "a.heic", size: 12, type: "image/heic" }) ?? "", /PDF, JPG, PNG, or WebP/);
  assert.match(describeDocumentFile({ name: "a.pdf", size: 0, type: "application/pdf" }) ?? "", /empty/);
  assert.equal(describeDocumentFile({ name: "a.pdf", size: DOCUMENT_MAX_BYTES, type: "application/pdf" }), null);
  assert.match(describeDocumentFile({ name: "a.pdf", size: DOCUMENT_MAX_BYTES + 1, type: "application/pdf" }) ?? "", /25 MB/);
});

test("verifyDocumentBytes rejects a file whose bytes do not match the declared type", () => {
  const pdf = ascii("%PDF-1.7\n");
  assert.equal(verifyDocumentBytes(pdf, "application/pdf"), "application/pdf");
  assert.equal(verifyDocumentBytes(pdf, "image/jpeg"), null);
  assert.equal(verifyDocumentBytes(ascii("<html></html>"), "application/pdf"), null);
  assert.equal(resolveDocumentMime("contract.pdf", "application/pdf"), "application/pdf");
  assert.equal(resolveDocumentMime("photo.gif", "image/gif"), null);
});

test("stored names stay inside the portal folder and drop a misleading extension", () => {
  assert.equal(displayFileName("C:\\Users\\me\\contract.pdf", "application/pdf"), "contract.pdf");
  assert.equal(displayFileName("../../evil.html", "application/pdf"), "evil.pdf");
  assert.equal(displayFileName("\u0000", "image/png"), "document.png");
  const storage = storageFileName("Kitchen Agreement (final).pdf", "application/pdf");
  assert.equal(storage, "Kitchen-Agreement-final.pdf");
  const path = documentBlobPath("portal1234", "doc123456", storage);
  assert.equal(path, "portal-documents/portal1234/doc123456-Kitchen-Agreement-final.pdf");
  assert.throws(() => documentBlobPath("../portal", "doc123456", storage));
  assert.throws(() => documentBlobPath("portal1234", "doc123456", "../secret.pdf"));
});

test("Drive file names use the category prefix", () => {
  assert.equal(driveBackupFileName("CONTRACT", "agreement.pdf", "Kitchen agreement"), "[Contract] Kitchen agreement.pdf");
  assert.equal(
    driveBackupFileName("SIGNED_AGREEMENT", "signed.pdf", "Signed copy"),
    "[Signed Agreement] Signed copy.pdf",
  );
  assert.equal(driveBackupFileName("OTHER", "scan.jpg"), "[Other] scan.jpg");
});

test("customer documents are scoped to one portal and visible files only", () => {
  const rows = [
    { id: "a", portalId: "portal-a", customerVisible: true },
    { id: "b", portalId: "portal-a", customerVisible: false },
    { id: "c", portalId: "portal-b", customerVisible: true },
  ];
  assert.deepEqual(
    visibleCustomerDocuments(rows, "portal-a").map((row) => row.id),
    ["a"],
  );
  assert.equal(customerCanDownload(rows[0], "portal-a"), true);
  assert.equal(customerCanDownload(rows[1], "portal-a"), false);
  assert.equal(customerCanDownload(rows[2], "portal-a"), false);
  assert.equal(customerCanDownload(rows[0], "portal-b"), false);
});

test("the customer view never includes blob paths, notes, or Drive errors", () => {
  const view = toCustomerDocument({
    id: "doc1",
    portalId: "portal-a",
    category: "WARRANTY",
    title: "Workmanship warranty",
    notes: "Internal only",
    customerVisible: true,
    fileName: "warranty.pdf",
    mimeType: "application/pdf",
    sizeBytes: 42,
    blobPathname: "portal-documents/portal-a/doc1-warranty.pdf",
    sha256: "abc",
    uploadedBy: "staff@example.com",
    driveFileId: "drive-file",
    driveFolderId: "drive-folder",
    driveWebViewLink: "https://drive.google.com/file/d/drive-file/view",
    driveSyncStatus: "FAILED",
    driveError: "token ya29.secret",
    createdAt: new Date("2026-12-12T18:00:00.000Z"),
  } as never);
  assert.deepEqual(Object.keys(view).sort(), ["category", "createdAt", "fileName", "id", "mimeType", "sizeBytes", "title"]);
  assert.equal(view.title, "Workmanship warranty");
  assert.equal(view.createdAt, "2026-12-12T18:00:00.000Z");
  assert.equal(JSON.stringify(view).includes("blobPathname"), false);
  assert.equal(JSON.stringify(view).includes("Internal only"), false);
  assert.equal(JSON.stringify(view).includes("ya29"), false);
  assert.equal(JSON.stringify(view).includes("drive-folder"), false);
});

test("sha256 is the hex digest of the file bytes", async () => {
  assert.equal(
    await sha256Hex(ascii("abc")),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  );
});

test("visibility parsing accepts form and JSON values", () => {
  assert.equal(parseCustomerVisible(undefined, true), true);
  assert.equal(parseCustomerVisible("false", true), false);
  assert.equal(parseCustomerVisible("on", false), true);
  assert.equal(parseCustomerVisible(false, true), false);
});

test("category labels and the warranty summary stay within brand rules", () => {
  assert.deepEqual(Object.values(DOCUMENT_CATEGORY_LABELS.en), [
    "Contract",
    "Warranty",
    "Completion Certificate",
    "Permit",
    "Signed Agreement",
    "Other",
  ]);
  assert.deepEqual(Object.values(DOCUMENT_CATEGORY_LABELS.es), [
    "Contrato",
    "Garantía",
    "Certificado de Finalización",
    "Permiso",
    "Acuerdo Firmado",
    "Otro",
  ]);
  for (const locale of ["en", "es"] as const) {
    const copy = documentCopy(locale);
    const labels = Object.values(DOCUMENT_CATEGORY_LABELS[locale]).join("\n");
    assertWarrantyCopy(
      `${locale} portal documents`,
      [copy.heading, copy.empty, copy.warrantyTitle, copy.warrantyBody, copy.warrantyLink, copy.view, copy.download].join("\n"),
    );
    assert.equal(bannedWord.test(labels), false, labels);
    assert.match(copy.warrantyBody, locale === "es" ? /1 año/ : /1-year/);
    assert.match(copy.warrantyBody, locale === "es" ? /5 años/ : /5-year/);
    assert.match(copy.warrantyBody, locale === "es" ? /No cubre materiales/ : /does not cover materials/);
  }
  assert.equal(warrantyPath("en"), "/warranty");
  assert.equal(warrantyPath("es"), "/es/warranty");
  assert.match(documentCopy("en").empty, /once uploaded by our team/);
  assert.match(documentCopy("es").heading, /Sus Documentos/);
});
