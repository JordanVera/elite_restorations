import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage } from "pdf-lib";

import { AGREEMENT_BUSINESS, CERTIFICATE_TITLE } from "@/lib/agreements/constants";
import { formatSignatureTimestamps } from "@/lib/agreements/bytes";
import {
  formatLongDate,
  formatShortDate,
  parseIsoDate,
  cancellationDate,
  type CivilDate,
} from "@/lib/signing/business-days";
import { INITIAL_LABELS, type AgreementDraft, type InitialKey, type ServiceKey } from "@/lib/signing/fields";

const INK = rgb(0.08, 0.08, 0.1);
const MUTED = rgb(0.35, 0.33, 0.3);
const RULE = rgb(0.75, 0.72, 0.68);

const CHECKS: Record<ServiceKey, { xmin: number; ymin: number; xmax: number; ymax: number }> = {
  roofing: { xmin: 46.55, ymin: 284.75, xmax: 54.12, ymax: 296.77 },
  packOut: { xmin: 219.35, ymin: 284.75, xmax: 226.92, ymax: 296.77 },
  interior: { xmin: 392.15, ymin: 284.75, xmax: 399.72, ymax: 296.77 },
  stormHail: { xmin: 46.55, ymin: 298.9, xmax: 54.12, ymax: 310.92 },
  fireSmoke: { xmin: 219.35, ymin: 298.9, xmax: 226.92, ymax: 310.92 },
  other: { xmin: 392.15, ymin: 298.9, xmax: 399.72, ymax: 310.92 },
  windHurricane: { xmin: 46.55, ymin: 313.05, xmax: 54.12, ymax: 325.07 },
  boardUp: { xmin: 219.35, ymin: 313.05, xmax: 226.92, ymax: 325.07 },
  waterMitigation: { xmin: 46.55, ymin: 327.2, xmax: 54.12, ymax: 339.22 },
  flood: { xmin: 219.35, ymin: 327.2, xmax: 226.92, ymax: 339.22 },
};

type Line = { page: number; x: number; htmlBottom: number; width: number; size?: number };

const LINES = {
  agreementDate: { page: 0, x: 342, htmlBottom: 144.1, width: 85 },
  clientNames: { page: 0, x: 108, htmlBottom: 213.5, width: 174 },
  phone: { page: 0, x: 337, htmlBottom: 213.5, width: 178 },
  propertyAddress: { page: 0, x: 118, htmlBottom: 226.6, width: 160 },
  email: { page: 0, x: 333, htmlBottom: 226.6, width: 184 },
  cityZip: { page: 0, x: 87, htmlBottom: 239.7, width: 188 },
  mortgage: { page: 0, x: 387, htmlBottom: 239.7, width: 126 },
  carrier: { page: 0, x: 118, htmlBottom: 252.8, width: 155 },
  claim: { page: 0, x: 366, htmlBottom: 252.8, width: 150 },
  loss: { page: 0, x: 98, htmlBottom: 265.9, width: 178 },
  deductible: { page: 0, x: 384, htmlBottom: 265.9, width: 118 },
  other: { page: 0, x: 431, htmlBottom: 310.4, width: 90 },
  deposit: { page: 2, x: 322, htmlBottom: 418.6, width: 58 },
  owner: { page: 5, x: 366, htmlBottom: 76.4, width: 164 },
  property: { page: 5, x: 347, htmlBottom: 88, width: 178 },
} satisfies Record<string, Line>;

const INITIAL_BOXES: Record<InitialKey, Line> = {
  deductible: { page: 0, x: 279.5, htmlBottom: 625.9, width: 28.4, size: 8 },
  estimateFee: { page: 1, x: 284.3, htmlBottom: 117.2, width: 28.4, size: 8 },
  liquidated: { page: 2, x: 46.9, htmlBottom: 244.8, width: 28.4, size: 8 },
  disclosure: { page: 4, x: 420.7, htmlBottom: 437.4, width: 28.4, size: 8 },
};

type SigSlot = { page: number; x: number; htmlTop: number; htmlBottom: number; width: number; rise: number };
type TextSlot = Line;

const CLIENT_SIG: SigSlot[] = [
  { page: 3, x: 113, htmlTop: 198.8, htmlBottom: 210.4, width: 90, rise: 0 },
  { page: 4, x: 90, htmlTop: 537.2, htmlBottom: 548.7, width: 145, rise: 12 },
  { page: 6, x: 113, htmlTop: 199.1, htmlBottom: 210.7, width: 122, rise: 8 },
];
const CLIENT_NAME: TextSlot[] = [
  { page: 3, x: 269, htmlBottom: 210.4, width: 90 },
  { page: 4, x: 105, htmlBottom: 561.8, width: 132 },
  { page: 6, x: 105, htmlBottom: 222.3, width: 136 },
];
const CLIENT_DATE: TextSlot[] = [
  { page: 3, x: 391, htmlBottom: 210.4, width: 44 },
  { page: 4, x: 72, htmlBottom: 574.9, width: 168 },
  { page: 6, x: 72, htmlBottom: 233.9, width: 168 },
];
const CO_SIG: SigSlot[] = [
  { page: 3, x: 219, htmlTop: 212.4, htmlBottom: 224, width: 90, rise: 0 },
  { page: 4, x: 90, htmlTop: 601.2, htmlBottom: 612.7, width: 145, rise: 14 },
  { page: 6, x: 372, htmlTop: 199.1, htmlBottom: 210.7, width: 122, rise: 8 },
];
const CO_NAME: TextSlot[] = [
  { page: 3, x: 375, htmlBottom: 224, width: 90 },
  { page: 4, x: 105, htmlBottom: 625.8, width: 132 },
  { page: 6, x: 364, htmlBottom: 222.3, width: 136 },
];
const CO_DATE: TextSlot[] = [
  { page: 3, x: 496, htmlBottom: 224, width: 44 },
  { page: 4, x: 72, htmlBottom: 638.9, width: 168 },
  { page: 6, x: 330, htmlBottom: 233.9, width: 168 },
];
const ELITE_SIG: SigSlot = { page: 4, x: 349, htmlTop: 537.2, htmlBottom: 548.7, width: 145, rise: 12 };
const ELITE_DATE: TextSlot = { page: 4, x: 330, htmlBottom: 574.9, width: 168 };

const CANCEL_LINES: Line[] = [
  { page: 7, x: 139, htmlBottom: 80.1, width: 104 },
  { page: 7, x: 139, htmlBottom: 396.9, width: 104 },
];
const CANCEL_BY_LINES: Line[] = [
  { page: 7, x: 219, htmlBottom: 290.3, width: 104 },
  { page: 7, x: 219, htmlBottom: 607.1, width: 104 },
];

export type SignatureStamp = {
  mode: "DRAW" | "TYPE";
  name: string;
  text?: string;
  png?: Uint8Array;
  signedAt: Date;
};

export type ExecutionStamp = {
  fields: AgreementDraft;
  transactionAt: Date;
  initials: Record<InitialKey, string>;
  client: SignatureStamp;
  coOwner: SignatureStamp | null;
  elite: SignatureStamp | null;
};

export type AuditStamp = {
  agreementId: string;
  templateVersion: string;
  consentVersion: string;
  consentText: string;
  clientEmail?: string | null;
  signerIp: string;
  signerUserAgent: string;
  originalSha256: string;
  signedContentSha256: string;
  execution: ExecutionStamp;
};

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

async function openPdf(bytes: Uint8Array) {
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const italic = await doc.embedFont(StandardFonts.TimesRomanItalic);
  return { doc, regular, bold, italic };
}

function pageAt(doc: PDFDocument, index: number): PDFPage {
  const page = doc.getPage(index);
  if (!page) throw new Error(`Agreement PDF is missing page ${index + 1}.`);
  return page;
}

function baseline(page: PDFPage, htmlBottom: number): number {
  return page.getHeight() - htmlBottom + 1.7;
}

function drawFitted(page: PDFPage, font: PDFFont, text: string, line: Line, size = line.size ?? 8.5) {
  const value = safe(text).trim();
  if (!value) return;
  let fontSize = size;
  while (fontSize > 6 && font.widthOfTextAtSize(value, fontSize) > line.width) fontSize -= 0.25;
  let shown = value;
  if (font.widthOfTextAtSize(shown, fontSize) > line.width) {
    while (shown.length > 1 && font.widthOfTextAtSize(`${shown}...`, fontSize) > line.width) shown = shown.slice(0, -1);
    shown = `${shown}...`;
  }
  page.drawText(shown, { x: line.x, y: baseline(page, line.htmlBottom), size: fontSize, font, color: INK });
}

function drawCheck(page: PDFPage, box: { xmin: number; ymin: number; xmax: number; ymax: number }) {
  const x1 = box.xmin + 1.15;
  const x2 = box.xmax - 1.05;
  const yTop = page.getHeight() - box.ymin - 2.4;
  const yBot = page.getHeight() - box.ymax + 2.3;
  const midX = x1 + (x2 - x1) * 0.38;
  const midY = yBot + (yTop - yBot) * 0.08;
  page.drawLine({ start: { x: x1, y: midY }, end: { x: midX, y: yBot }, thickness: 1.05, color: INK });
  page.drawLine({ start: { x: midX, y: yBot }, end: { x: x2, y: yTop }, thickness: 1.15, color: INK });
}

function dateText(date: CivilDate, width: number): string {
  return width < 56 ? formatShortDate(date) : formatLongDate(date);
}

function drawDate(page: PDFPage, font: PDFFont, date: CivilDate, line: Line) {
  drawFitted(page, font, dateText(date, line.width), line, line.width < 56 ? 7.5 : 8);
}

async function embedOptional(doc: PDFDocument, png: Uint8Array | undefined): Promise<PDFImage | null> {
  if (!png) return null;
  return doc.embedPng(png);
}

function drawSignature(page: PDFPage, italic: PDFFont, signature: SignatureStamp, slot: SigSlot, image: PDFImage | null) {
  const bottom = page.getHeight() - slot.htmlBottom + 1.8;
  const ceiling = page.getHeight() - (slot.htmlTop - slot.rise);
  const maxH = Math.max(7, ceiling - bottom);
  const maxW = Math.max(20, slot.width - 2);
  if (signature.mode === "DRAW") {
    if (!image) throw new Error("A drawn signature image is required.");
    const scale = Math.min(maxW / image.width, maxH / image.height);
    page.drawImage(image, {
      x: slot.x,
      y: bottom,
      width: image.width * scale,
      height: image.height * scale,
    });
    return;
  }
  const text = safe(signature.text || signature.name);
  let size = Math.min(11, Math.max(7, maxH * 0.78));
  while (size > 6.5 && italic.widthOfTextAtSize(text, size) > maxW) size -= 0.25;
  page.drawText(text, { x: slot.x + 1, y: bottom + 0.3, size, font: italic, color: INK });
}

function propertyLine(fields: AgreementDraft): string {
  const street = fields.propertyAddress.trim();
  const city = fields.cityZip.trim();
  if (street && city) return `${street}, ${city}`;
  return street || city;
}

/** Fills staff blanks and service marks. No initials, signatures, or cancellation dates. */
export async function fillAgreementTemplate(template: Uint8Array, fields: AgreementDraft): Promise<Uint8Array> {
  const { doc, regular } = await openPdf(template);
  const first = pageAt(doc, 0);
  for (const key of Object.keys(CHECKS) as ServiceKey[]) {
    if (fields.services[key]) drawCheck(first, CHECKS[key]);
  }
  const agreement = parseIsoDate(fields.agreementDate);
  if (agreement) drawDate(first, regular, agreement, LINES.agreementDate);
  drawFitted(first, regular, fields.clientNames, LINES.clientNames);
  drawFitted(first, regular, fields.phone, LINES.phone);
  drawFitted(first, regular, fields.propertyAddress, LINES.propertyAddress);
  drawFitted(first, regular, fields.email, LINES.email);
  drawFitted(first, regular, fields.cityZip, LINES.cityZip);
  drawFitted(first, regular, fields.mortgageCompany, LINES.mortgage);
  drawFitted(first, regular, fields.insuranceCarrier, LINES.carrier);
  drawFitted(first, regular, fields.claimNumber, LINES.claim);
  const loss = parseIsoDate(fields.dateOfLoss);
  if (loss) drawDate(first, regular, loss, LINES.loss);
  drawFitted(first, regular, fields.policyDeductible, LINES.deductible);
  if (fields.services.other) drawFitted(first, regular, fields.servicesOther, LINES.other);
  if (fields.depositOverride) drawFitted(pageAt(doc, LINES.deposit.page), regular, fields.depositOverride, LINES.deposit, 8);
  const disclosure = pageAt(doc, LINES.owner.page);
  drawFitted(disclosure, regular, fields.clientNames, LINES.owner);
  drawFitted(disclosure, regular, propertyLine(fields), LINES.property, 8);
  return doc.save({ useObjectStreams: false, updateFieldAppearances: false });
}

/** Adds initials, signatures, and both cancellation notices. Does not add the audit page. */
export async function executeAgreementPdf(filled: Uint8Array, execution: ExecutionStamp): Promise<Uint8Array> {
  const { doc, regular, bold, italic } = await openPdf(filled);
  const { transaction, cancelBy } = cancellationDate(execution.transactionAt);
  if (!parseIsoDate(execution.fields.agreementDate)) {
    drawDate(pageAt(doc, 0), regular, transaction, LINES.agreementDate);
  }
  for (const key of Object.keys(INITIAL_BOXES) as InitialKey[]) {
    const line = INITIAL_BOXES[key];
    const page = pageAt(doc, line.page);
    const text = safe(execution.initials[key]);
    const size = 8;
    const width = bold.widthOfTextAtSize(text, size);
    page.drawText(text, {
      x: line.x + Math.max(0, (line.width - width) / 2),
      y: baseline(page, line.htmlBottom),
      size,
      font: bold,
      color: INK,
    });
  }

  const clientImage = execution.client.mode === "DRAW" ? await embedOptional(doc, execution.client.png) : null;
  const coImage = execution.coOwner?.mode === "DRAW" ? await embedOptional(doc, execution.coOwner.png) : null;
  const eliteImage = execution.elite?.mode === "DRAW" ? await embedOptional(doc, execution.elite.png) : null;

  for (const slot of CLIENT_SIG) drawSignature(pageAt(doc, slot.page), italic, execution.client, slot, clientImage);
  for (const line of CLIENT_NAME) drawFitted(pageAt(doc, line.page), regular, execution.client.name, line, 8);
  for (const line of CLIENT_DATE) drawDate(pageAt(doc, line.page), regular, transaction, line);

  if (execution.coOwner) {
    for (const slot of CO_SIG) drawSignature(pageAt(doc, slot.page), italic, execution.coOwner, slot, coImage);
    for (const line of CO_NAME) drawFitted(pageAt(doc, line.page), regular, execution.coOwner.name, line, 8);
    for (const line of CO_DATE) drawDate(pageAt(doc, line.page), regular, transaction, line);
  }
  if (execution.elite) {
    drawSignature(pageAt(doc, ELITE_SIG.page), italic, execution.elite, ELITE_SIG, eliteImage);
    drawDate(pageAt(doc, ELITE_DATE.page), regular, cancellationDate(execution.elite.signedAt).transaction, ELITE_DATE);
  }

  for (const line of CANCEL_LINES) drawFitted(pageAt(doc, line.page), regular, formatLongDate(transaction), line, 8);
  for (const line of CANCEL_BY_LINES) drawFitted(pageAt(doc, line.page), regular, formatLongDate(cancelBy), line, 8);

  return doc.save({ useObjectStreams: false, updateFieldAppearances: false });
}

/** Appends the audit page. The signed-content hash is the PDF from before this page. */
export async function appendAuditCertificate(executed: Uint8Array, audit: AuditStamp): Promise<Uint8Array> {
  const { doc, regular, bold, italic } = await openPdf(executed);
  const clientImage = audit.execution.client.mode === "DRAW" ? await embedOptional(doc, audit.execution.client.png) : null;
  const coImage = audit.execution.coOwner?.mode === "DRAW" ? await embedOptional(doc, audit.execution.coOwner.png) : null;
  const eliteImage = audit.execution.elite?.mode === "DRAW" ? await embedOptional(doc, audit.execution.elite.png) : null;
  const times = formatSignatureTimestamps(audit.execution.transactionAt);
  const pageW = 612;
  const pageH = 792;
  const margin = 48;
  const contentW = pageW - margin * 2;
  let page = doc.addPage([pageW, pageH]);
  let y = pageH - margin;

  const nextPage = () => {
    page = doc.addPage([pageW, pageH]);
    y = pageH - margin;
  };
  const ensure = (need: number) => {
    if (y - need < margin) nextPage();
  };
  const text = (value: string, size: number, font: PDFFont, color = INK) => {
    page.drawText(safe(value), { x: margin, y, size, font, color });
  };

  text(AGREEMENT_BUSINESS.name.toUpperCase(), 9, bold, MUTED);
  y -= 14;
  text(AGREEMENT_BUSINESS.phoneDisplay, 9, regular, MUTED);
  y -= 22;
  text(CERTIFICATE_TITLE, 16, bold);
  y -= 10;
  page.drawLine({ start: { x: margin, y }, end: { x: pageW - margin, y }, thickness: 0.8, color: RULE });
  y -= 18;

  const rows: Array<[string, string]> = [
    ["Document", "Insurance Claim Representation Agreement"],
    ["Template version", audit.templateVersion],
    ["Agreement record", audit.agreementId],
    ["Signer printed name", audit.execution.client.name],
  ];
  if (audit.clientEmail) rows.push(["Email on the agreement", audit.clientEmail]);
  if (audit.execution.coOwner) rows.push(["Spouse or co-owner", audit.execution.coOwner.name]);
  if (audit.execution.elite) {
    rows.push(["Elite signature", audit.execution.elite.name]);
    rows.push(["Elite signed (Central Time)", formatSignatureTimestamps(audit.execution.elite.signedAt).chicago]);
  }
  rows.push(
    ["Consent version", audit.consentVersion],
    ["Signed (UTC)", times.utc],
    ["Signed (Central Time)", times.chicago],
    ["IP address", audit.signerIp || "unknown"],
    ["Browser", audit.signerUserAgent || "unknown"],
    ["Original PDF SHA-256", audit.originalSha256],
    ["Signed PDF SHA-256", audit.signedContentSha256],
  );

  for (const [label, value] of rows) {
    const lines = wrap(value, regular, 9, contentW);
    ensure(16 + lines.length * 12);
    text(label.toUpperCase(), 8, bold, MUTED);
    y -= 12;
    for (const line of lines) {
      text(line, 9, regular);
      y -= 12;
    }
    y -= 6;
  }

  ensure(28 + Object.keys(INITIAL_LABELS).length * 14);
  text("INITIALS", 8, bold, MUTED);
  y -= 14;
  for (const key of Object.keys(INITIAL_LABELS) as InitialKey[]) {
    const when = formatSignatureTimestamps(audit.execution.transactionAt);
    const line = `${INITIAL_LABELS[key]}: ${audit.execution.initials[key]} at ${when.chicago}`;
    ensure(12);
    text(line, 9, regular);
    y -= 13;
  }
  y -= 8;

  const drawBlock = (label: string, signature: SignatureStamp, image: PDFImage | null) => {
    ensure(70);
    text(label, 8, bold, MUTED);
    y -= 26;
    if (image) {
      const maxW = 220;
      const maxH = 36;
      const scale = Math.min(maxW / image.width, maxH / image.height, 1);
      const width = image.width * scale;
      const height = image.height * scale;
      ensure(height + 8);
      page.drawImage(image, { x: margin, y: y - height + 14, width, height });
      y -= height;
    } else {
      text(signature.text || signature.name, 18, italic);
      y -= 6;
    }
    y -= 14;
  };

  drawBlock("CLIENT SIGNATURE", audit.execution.client, clientImage);
  if (audit.execution.coOwner) drawBlock("SPOUSE OR CO-OWNER SIGNATURE", audit.execution.coOwner, coImage);
  if (audit.execution.elite) drawBlock("ELITE RESTORATIONS SIGNATURE", audit.execution.elite, eliteImage);

  const consentLines = wrap(audit.consentText, regular, 9, contentW);
  ensure(20 + consentLines.length * 12);
  text("ESIGN ACT AND TEXAS UETA CONSENT", 8, bold, MUTED);
  y -= 14;
  for (const line of consentLines) {
    ensure(12);
    text(line, 9, regular);
    y -= 12;
  }
  y -= 8;
  const note =
    `Original PDF SHA-256 is the filled agreement before initials, signatures, cancellation dates, and this page. ` +
    `Signed PDF SHA-256 is that file after those stamps and before this page. ` +
    `The complete file hash, including this page, is stored with the signing record. ` +
    `Call ${AGREEMENT_BUSINESS.phoneDisplay} with questions about this record.`;
  for (const line of wrap(note, regular, 8, contentW)) {
    ensure(11);
    text(line, 8, regular, MUTED);
    y -= 11;
  }

  return doc.save({ useObjectStreams: false, updateFieldAppearances: false });
}
