import { createHash, timingSafeEqual } from "node:crypto";

import { MAX_AGREEMENT_BYTES, MAX_SIGNATURE_PNG_BYTES } from "@/lib/agreements/constants";
import { portalCopyProblem } from "@/lib/copy-guards";
import { sniffUploadType } from "@/lib/selections/uploads";

export function sha256Hex(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}

export function hashesMatch(actual: string, expected: string): boolean {
  const left = Buffer.from(actual.trim().toLowerCase());
  const right = Buffer.from(expected.trim().toLowerCase());
  if (left.length !== right.length || left.length !== 64) return false;
  return timingSafeEqual(left, right);
}

/** Magic bytes plus the size cap. A renamed HTML file or an oversized PDF stops here. */
export function describeAgreementFile(bytes: Uint8Array): string | null {
  if (bytes.byteLength <= 0) return "The PDF is empty.";
  if (bytes.byteLength > MAX_AGREEMENT_BYTES) return "The PDF is larger than 10 MB.";
  if (sniffUploadType(bytes) !== "application/pdf") return "Upload a PDF file. The file does not look like a PDF.";
  return null;
}

export function agreementTitleResult(value: string): { ok: true; title: string } | { ok: false; message: string } {
  const title = value.replace(/\s+/g, " ").trim() || "Representation Agreement";
  if (title.length > 140) return { ok: false, message: "The title must be 140 characters or fewer." };
  const problem = portalCopyProblem("Agreement title", title);
  if (problem) return { ok: false, message: problem };
  return { ok: true, title };
}

export function cleanSignerName(value: string): string | null {
  const name = value.normalize("NFC").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > 120) return null;
  if (!/^[\p{L}\p{M}][\p{L}\p{M}.'’ -]*[\p{L}\p{M}.]$/u.test(name) && !/^[\p{L}\p{M}]{2,120}$/u.test(name)) return null;
  if (!/\p{L}/u.test(name)) return null;
  return name;
}

export function cleanSignatureText(value: string): string | null {
  const text = value.normalize("NFC").replace(/\s+/g, " ").trim();
  if (text.length < 2 || text.length > 80) return null;
  if (!/^[\p{L}\p{M}0-9.'’ -]+$/u.test(text)) return null;
  if (!/\p{L}/u.test(text)) return null;
  return text;
}

/** Blank means the signer skipped the optional field. A non-empty invalid value is rejected by the caller. */
export function cleanSignerEmail(value: string): string | null {
  const email = value.trim().toLowerCase();
  if (!email) return null;
  if (email.length > 200) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

export function decodeSignaturePng(value: string): Uint8Array | null {
  const cleaned = value.replace(/^data:image\/png;base64,/i, "").replace(/\s/g, "");
  if (!cleaned || cleaned.length > MAX_SIGNATURE_PNG_BYTES * 2) return null;
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned)) return null;
  const bytes = Buffer.from(cleaned, "base64");
  if (bytes.byteLength < 24 || bytes.byteLength > MAX_SIGNATURE_PNG_BYTES) return null;
  return pngSize(bytes) ? new Uint8Array(bytes) : null;
}

export function pngSize(bytes: Uint8Array): { width: number; height: number } | null {
  if (bytes.length < 24) return null;
  if (bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4e || bytes[3] !== 0x47) return null;
  const width = readUint32(bytes, 16);
  const height = readUint32(bytes, 20);
  if (width < 1 || height < 1 || width > 4000 || height > 2000) return null;
  return { width, height };
}

function readUint32(bytes: Uint8Array, offset: number): number {
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(offset);
}

export type SignatureTimestamps = { utc: string; chicago: string };

/** Fixed format so the PDF and the tests do not depend on the server locale. */
export function formatSignatureTimestamps(date: Date): SignatureTimestamps {
  const pad = (value: number) => String(value).padStart(2, "0");
  const utc = `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}:${pad(date.getUTCSeconds())} UTC`;
  const chicago = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  }).format(date);
  return { utc, chicago };
}
