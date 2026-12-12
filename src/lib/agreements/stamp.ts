import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";

import { AGREEMENT_BUSINESS, CERTIFICATE_TITLE } from "@/lib/agreements/constants";
import { formatSignatureTimestamps, type SignatureTimestamps } from "@/lib/agreements/bytes";

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN = 48;

const INK = rgb(0.12, 0.1, 0.08);
const MUTED = rgb(0.38, 0.35, 0.31);
const RULE = rgb(0.75, 0.72, 0.68);
const PAPER = rgb(1, 1, 1);

export type AgreementStamp = {
  title: string;
  portalReference: string;
  signerName: string;
  signatureMode: "DRAW" | "TYPE";
  signaturePng?: Uint8Array;
  signatureText?: string;
  consentText: string;
  consentVersion: string;
  signedAt: Date;
  signerIp: string;
  signerUserAgent: string;
  originalSha256: string;
  agreementId: string;
  signerEmail?: string | null;
};

/** Standard PDF fonts only encode WinAnsi, so anything else becomes "?". */
function safe(text: string): string {
  return text.replace(/[^\n\x20-\x7E\u00A0-\u00FF]/gu, "?");
}

function breakLong(word: string, font: PDFFont, size: number, width: number): string[] {
  if (font.widthOfTextAtSize(word, size) <= width) return [word];
  const parts: string[] = [];
  let current = "";
  for (const char of word) {
    const next = current + char;
    if (font.widthOfTextAtSize(next, size) <= width) current = next;
    else {
      if (current) parts.push(current);
      current = char;
    }
  }
  if (current) parts.push(current);
  return parts;
}

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const lines: string[] = [];
  for (const paragraph of safe(text).split("\n")) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (!words.length) {
      lines.push("");
      continue;
    }
    let line = "";
    for (const word of words) {
      for (const piece of breakLong(word, font, size, width)) {
        const next = line ? `${line} ${piece}` : piece;
        if (font.widthOfTextAtSize(next, size) <= width) line = next;
        else {
          if (line) lines.push(line);
          line = piece;
        }
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

/**
 * Stamps the signature onto the last page and appends an audit certificate.
 * The original bytes are not modified in place. The caller hashes both copies.
 */
export async function stampAgreementPdf(original: Uint8Array, stamp: AgreementStamp): Promise<Uint8Array> {
  const doc = await PDFDocument.load(original, { ignoreEncryption: true, updateMetadata: false });
  try {
    const form = doc.getForm();
    if (form.getFields().length) form.flatten();
  } catch {
    // A PDF with no form, or a form that cannot be flattened, still gets the certificate page.
  }

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const italic = await doc.embedFont(StandardFonts.TimesRomanItalic);
  const signatureImage = stamp.signatureMode === "DRAW" ? await embedSignaturePng(doc, stamp.signaturePng) : null;
  if (stamp.signatureMode === "TYPE" && !stamp.signatureText?.trim()) {
    throw new Error("A typed signature is required.");
  }

  const times = formatSignatureTimestamps(stamp.signedAt);
  drawLastPageSignature(doc.getPage(doc.getPageCount() - 1), stamp, times, { regular, bold, italic, signatureImage });
  drawCertificate(doc, stamp, times, { regular, bold, italic, signatureImage });
  return doc.save({ useObjectStreams: false, updateFieldAppearances: false });
}

async function embedSignaturePng(doc: PDFDocument, png: Uint8Array | undefined): Promise<PDFImage> {
  if (!png || png.byteLength < 24) throw new Error("A drawn signature image is required.");
  return doc.embedPng(png);
}

function drawLastPageSignature(
  page: PDFPage,
  stamp: AgreementStamp,
  times: SignatureTimestamps,
  fonts: { regular: PDFFont; bold: PDFFont; italic: PDFFont; signatureImage: PDFImage | null },
) {
  const pageW = page.getWidth();
  const pageH = page.getHeight();
  const boxW = Math.min(Math.max(pageW - 36, 180), 540);
  const boxH = Math.min(116, Math.max(88, pageH * 0.2));
  const x = Math.max(12, (pageW - boxW) / 2);
  const y = Math.max(16, Math.min(32, pageH * 0.05));
  page.drawRectangle({
    x,
    y,
    width: boxW,
    height: boxH,
    color: PAPER,
    borderColor: RULE,
    borderWidth: 0.9,
    opacity: 1,
  });

  let cursor = y + boxH - 16;
  page.drawText(safe(`Signed electronically for ${AGREEMENT_BUSINESS.name}`), {
    x: x + 12,
    y: cursor,
    size: 8,
    font: fonts.bold,
    color: MUTED,
  });
  cursor -= 36;
  if (fonts.signatureImage) {
    const maxW = Math.min(220, boxW - 24);
    const maxH = 32;
    const scale = Math.min(maxW / fonts.signatureImage.width, maxH / fonts.signatureImage.height);
    page.drawImage(fonts.signatureImage, {
      x: x + 12,
      y: cursor,
      width: fonts.signatureImage.width * scale,
      height: fonts.signatureImage.height * scale,
    });
  } else {
    page.drawText(safe(stamp.signatureText ?? stamp.signerName), {
      x: x + 12,
      y: cursor + 6,
      size: 20,
      font: fonts.italic,
      color: INK,
    });
  }
  page.drawText(safe(`Printed name: ${stamp.signerName}`), {
    x: x + 12,
    y: y + 22,
    size: 9,
    font: fonts.regular,
    color: INK,
  });
  page.drawText(safe(times.chicago), {
    x: x + 12,
    y: y + 10,
    size: 8,
    font: fonts.regular,
    color: MUTED,
  });
}

type Fonts = { regular: PDFFont; bold: PDFFont; italic: PDFFont; signatureImage: PDFImage | null };

function drawCertificate(doc: PDFDocument, stamp: AgreementStamp, times: SignatureTimestamps, fonts: Fonts) {
  const contentW = PAGE_W - MARGIN * 2;
  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN;

  const nextPage = () => {
    page = doc.addPage([PAGE_W, PAGE_H]);
    y = PAGE_H - MARGIN;
  };
  const ensure = (need: number) => {
    if (y - need < MARGIN) nextPage();
  };
  const text = (value: string, size: number, font: PDFFont, color = INK) => {
    page.drawText(safe(value), { x: MARGIN, y, size, font, color });
  };

  text(AGREEMENT_BUSINESS.name.toUpperCase(), 9, fonts.bold, MUTED);
  y -= 14;
  text(AGREEMENT_BUSINESS.phoneDisplay, 9, fonts.regular, MUTED);
  y -= 22;
  text(CERTIFICATE_TITLE, 16, fonts.bold);
  y -= 10;
  page.drawLine({ start: { x: MARGIN, y }, end: { x: PAGE_W - MARGIN, y }, thickness: 0.8, color: RULE });
  y -= 18;

  const rows: Array<[string, string]> = [
    ["Document", stamp.title],
    ["Quote / portal", stamp.portalReference],
    ["Agreement record", stamp.agreementId],
    ["Signer printed name", stamp.signerName],
  ];
  if (stamp.signerEmail) rows.push(["Signer email", stamp.signerEmail]);
  rows.push(
    ["Consent version", stamp.consentVersion],
    ["Signed (UTC)", times.utc],
    ["Signed (Central Time)", times.chicago],
    ["IP address", stamp.signerIp || "unknown"],
    ["Browser", stamp.signerUserAgent || "unknown"],
    ["Original PDF SHA-256", stamp.originalSha256],
  );

  for (const [label, value] of rows) {
    const lines = wrap(value, fonts.regular, 9, contentW);
    ensure(16 + lines.length * 12);
    text(label.toUpperCase(), 8, fonts.bold, MUTED);
    y -= 12;
    for (const line of lines) {
      text(line, 9, fonts.regular);
      y -= 12;
    }
    y -= 6;
  }

  ensure(70);
  text("SIGNATURE", 8, fonts.bold, MUTED);
  y -= 28;
  if (fonts.signatureImage) {
    const maxW = 220;
    const maxH = 42;
    const scale = Math.min(maxW / fonts.signatureImage.width, maxH / fonts.signatureImage.height, 1);
    const width = fonts.signatureImage.width * scale;
    const height = fonts.signatureImage.height * scale;
    ensure(height + 8);
    page.drawImage(fonts.signatureImage, { x: MARGIN, y: y - height + 16, width, height });
    y -= height;
  } else {
    text(stamp.signatureText ?? stamp.signerName, 22, fonts.italic);
    y -= 8;
  }
  y -= 16;

  const consentLines = wrap(stamp.consentText, fonts.regular, 9, contentW);
  ensure(20 + consentLines.length * 12);
  text("ESIGN ACT AND TEXAS UETA CONSENT", 8, fonts.bold, MUTED);
  y -= 14;
  for (const line of consentLines) {
    ensure(12);
    text(line, 9, fonts.regular);
    y -= 12;
  }
  y -= 12;
  const note =
    `This page was added when the signer accepted the consent above in the ${AGREEMENT_BUSINESS.name} customer portal. ` +
    "The SHA-256 hash is the original PDF before the signature block and this page were added. " +
    `Call ${AGREEMENT_BUSINESS.phoneDisplay} with questions about this record.`;
  for (const line of wrap(note, fonts.regular, 8, contentW)) {
    ensure(11);
    text(line, 8, fonts.regular, MUTED);
    y -= 11;
  }
}
