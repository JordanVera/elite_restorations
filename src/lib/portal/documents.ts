/**
 * Rules for staff-uploaded portal documents. Pure, so the admin UI, the
 * API routes, and the tests share one allow-list and one visibility check.
 * Bytes stay in the private Blob store. This module never builds a URL.
 */

export const DOCUMENT_MAX_BYTES = 25 * 1024 * 1024;

export const DOCUMENT_TYPES = {
  "application/pdf": ["pdf"],
  "image/jpeg": ["jpg", "jpeg"],
  "image/png": ["png"],
  "image/webp": ["webp"],
} as const;

export type DocumentMimeType = keyof typeof DOCUMENT_TYPES;

export const DOCUMENT_MIME_TYPES = Object.keys(DOCUMENT_TYPES) as DocumentMimeType[];

export const DOCUMENT_ACCEPT = [
  ...DOCUMENT_MIME_TYPES,
  ...Object.values(DOCUMENT_TYPES).flat().map((ext) => `.${ext}`),
].join(",");

export const PORTAL_DOCUMENT_CATEGORIES = [
  "CONTRACT",
  "WARRANTY",
  "COMPLETION_CERTIFICATE",
  "PERMIT",
  "SIGNED_AGREEMENT",
  "OTHER",
] as const;

export type PortalDocumentCategory = (typeof PORTAL_DOCUMENT_CATEGORIES)[number];

export const PORTAL_DRIVE_STATUSES = ["NOT_CONFIGURED", "PENDING", "SYNCED", "FAILED"] as const;

export type PortalDriveSyncStatus = (typeof PORTAL_DRIVE_STATUSES)[number];

export const DOCUMENT_CATEGORY_LABELS: Record<"en" | "es", Record<PortalDocumentCategory, string>> = {
  en: {
    CONTRACT: "Contract",
    WARRANTY: "Warranty",
    COMPLETION_CERTIFICATE: "Completion Certificate",
    PERMIT: "Permit",
    SIGNED_AGREEMENT: "Signed Agreement",
    OTHER: "Other",
  },
  es: {
    CONTRACT: "Contrato",
    WARRANTY: "Garantía",
    COMPLETION_CERTIFICATE: "Certificado de Finalización",
    PERMIT: "Permiso",
    SIGNED_AGREEMENT: "Acuerdo Firmado",
    OTHER: "Otro",
  },
};

/** English labels used as the Google Drive filename prefix. */
export const DRIVE_FILE_PREFIX: Record<PortalDocumentCategory, string> = {
  CONTRACT: "Contract",
  WARRANTY: "Warranty",
  COMPLETION_CERTIFICATE: "Completion Certificate",
  PERMIT: "Permit",
  SIGNED_AGREEMENT: "Signed Agreement",
  OTHER: "Other",
};

const ID_PATTERN = /^[A-Za-z0-9_-]{8,40}$/;

export function isDocumentMime(value: string): value is DocumentMimeType {
  return Object.hasOwn(DOCUMENT_TYPES, value);
}

export function isDocumentCategory(value: string): value is PortalDocumentCategory {
  return (PORTAL_DOCUMENT_CATEGORIES as readonly string[]).includes(value);
}

export function parseDocumentCategory(value: unknown): PortalDocumentCategory | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return isDocumentCategory(trimmed) ? trimmed : null;
}

function extensionOf(name: string): string {
  const match = /\.([A-Za-z0-9]+)$/.exec(name);
  return match ? match[1].toLowerCase() : "";
}

/** Declared type, or one inferred from the extension when the browser left it blank. */
export function resolveDocumentMime(name: string, declared: string): DocumentMimeType | null {
  const type = declared.toLowerCase().trim();
  if (isDocumentMime(type)) return type;
  if (type && type !== "application/octet-stream") return null;
  const ext = extensionOf(name);
  for (const candidate of DOCUMENT_MIME_TYPES) {
    if ((DOCUMENT_TYPES[candidate] as readonly string[]).includes(ext)) return candidate;
  }
  return null;
}

/** Detects the real type from the first bytes. HEIC, HTML, and SVG are rejected. */
export function sniffDocumentType(bytes: Uint8Array): DocumentMimeType | null {
  const at = (offset: number, ...values: number[]) => values.every((value, index) => bytes[offset + index] === value);
  const ascii = (offset: number, text: string) => at(offset, ...Array.from(text, (char) => char.charCodeAt(0)));
  if (at(0, 0xff, 0xd8, 0xff)) return "image/jpeg";
  if (at(0, 0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return "image/png";
  if (ascii(0, "RIFF") && ascii(8, "WEBP")) return "image/webp";
  if (ascii(0, "%PDF-")) return "application/pdf";
  return null;
}

export function describeDocumentFile(file: { name: string; type: string; size: number }): string | null {
  if (!resolveDocumentMime(file.name, file.type)) return "Use a PDF, JPG, PNG, or WebP file.";
  if (file.size <= 0) return "That file is empty.";
  if (file.size > DOCUMENT_MAX_BYTES) return "Files must be 25 MB or smaller.";
  return null;
}

/**
 * Confirms the bytes match the declared type. A renamed HTML file or a JPEG
 * labeled as a PDF is rejected.
 */
export function verifyDocumentBytes(bytes: Uint8Array, declared: DocumentMimeType): DocumentMimeType | null {
  if (bytes.byteLength <= 0 || bytes.byteLength > DOCUMENT_MAX_BYTES) return null;
  const sniffed = sniffDocumentType(bytes);
  if (!sniffed || sniffed !== declared) return null;
  return sniffed;
}

export function cleanDocumentTitle(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, 200);
}

export function cleanDocumentNotes(value: string): string | null {
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 2000);
  return cleaned || null;
}

/** Display name. Paths and control characters are removed. The extension follows the verified type. */
export function displayFileName(original: string, mime: DocumentMimeType): string {
  const base = (original.split(/[\\/]/).pop() ?? "").replace(/[\u0000-\u001f\u007f"<>|*?:]/g, "").replace(/\s+/g, " ").trim();
  const ext = DOCUMENT_TYPES[mime][0];
  const allowed = DOCUMENT_TYPES[mime] as readonly string[];
  const current = extensionOf(base);
  const stem = (allowed.includes(current) ? base.slice(0, -(current.length + 1)) : base.replace(/\.[A-Za-z0-9]+$/, ""))
    .replace(/[. ]+$/g, "")
    .trim();
  const safeStem = stem || "document";
  const full = `${safeStem}.${ext}`;
  if (full.length <= 120) return full;
  return `${safeStem.slice(0, 110 - ext.length)}.${ext}`;
}

/** Blob pathname segment. ASCII only, so the stored key cannot escape the folder. */
export function storageFileName(original: string, mime: DocumentMimeType): string {
  const display = displayFileName(original, mime);
  const ext = DOCUMENT_TYPES[mime][0];
  const stem = display.slice(0, -(ext.length + 1));
  const cleaned = stem
    .normalize("NFKD")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 60);
  return `${cleaned || "document"}.${ext}`;
}

export function documentBlobPath(portalId: string, documentId: string, storageName: string): string {
  if (!ID_PATTERN.test(portalId) || !ID_PATTERN.test(documentId)) throw new Error("Invalid document path.");
  if (!/^[A-Za-z0-9._-]{1,80}$/.test(storageName) || storageName.includes("..")) throw new Error("Invalid document path.");
  return `portal-documents/${portalId}/${documentId}-${storageName}`;
}

export function driveBackupFileName(category: PortalDocumentCategory, fileName: string, title?: string): string {
  const prefix = DRIVE_FILE_PREFIX[category];
  const ext = extensionOf(fileName);
  const stemSource = (title?.trim() || fileName.replace(/\.[A-Za-z0-9]+$/, ""))
    .replace(/[\u0000-\u001f\u007f"/\\]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 140);
  const stem = stemSource || "document";
  const safe = ext ? `${stem}.${ext}` : stem;
  return `[${prefix}] ${safe}`;
}

export function parseCustomerVisible(value: unknown, fallback: boolean): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value !== "string") return fallback;
  const normalized = value.trim().toLowerCase();
  if (normalized === "true" || normalized === "1" || normalized === "on" || normalized === "yes") return true;
  if (normalized === "false" || normalized === "0" || normalized === "off" || normalized === "no") return false;
  return fallback;
}

/** A customer may download a file only from their own portal, and only when staff marked it visible. */
export function customerCanDownload(document: { portalId: string; customerVisible: boolean }, portalId: string): boolean {
  return document.portalId === portalId && document.customerVisible === true;
}

export function visibleCustomerDocuments<T extends { portalId: string; customerVisible: boolean }>(
  documents: readonly T[],
  portalId: string,
): T[] {
  return documents.filter((document) => customerCanDownload(document, portalId));
}

export type CustomerDocument = {
  id: string;
  category: PortalDocumentCategory;
  title: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
};

const CUSTOMER_DOCUMENT_KEYS = ["id", "category", "title", "fileName", "mimeType", "sizeBytes", "createdAt"] as const;

/**
 * The customer payload. Internal notes, blob paths, checksums, and Drive
 * errors are not copied across, even if the caller passes a full row.
 */
export function toCustomerDocument(document: {
  id: string;
  category: PortalDocumentCategory;
  title: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: Date | string;
}): CustomerDocument {
  const createdAt = document.createdAt instanceof Date ? document.createdAt.toISOString() : document.createdAt;
  const view: CustomerDocument = {
    id: document.id,
    category: document.category,
    title: document.title,
    fileName: document.fileName,
    mimeType: document.mimeType,
    sizeBytes: document.sizeBytes,
    createdAt,
  };
  return Object.fromEntries(CUSTOMER_DOCUMENT_KEYS.map((key) => [key, view[key]])) as CustomerDocument;
}

export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const digest = await crypto.subtle.digest("SHA-256", copy);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
