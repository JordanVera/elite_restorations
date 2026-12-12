/** Shared by the admin upload UI, the customer portal, and the server. No Node-only APIs. */

export const MAX_AGREEMENT_BYTES = 10 * 1024 * 1024;
export const MAX_SIGNATURE_PNG_BYTES = 600_000;

/** Bump this when the consent paragraph changes. Stored on the signed record and the PDF. */
export const ESIGN_CONSENT_VERSION = "2026-12-12";

export const AGREEMENT_BUSINESS = {
  name: "Elite Restorations",
  phoneDisplay: "(713) 909-0034",
} as const;

export const CERTIFICATE_TITLE = "Electronic Signature & Audit Certificate";

export function hashSnippet(hex: string): string {
  const value = hex.trim().toLowerCase();
  if (value.length < 20) return value;
  return `${value.slice(0, 12)}…${value.slice(-8)}`;
}

export function agreementOriginalPath(portalId: string, fileId: string): string {
  return `portal-agreements/${portalId}/${fileId}-original.pdf`;
}

export function agreementSignedPath(portalId: string, agreementId: string, fileId: string): string {
  return `portal-agreements/${portalId}/${agreementId}-signed-${fileId}.pdf`;
}

/** Client-chosen upload path. The portal id is compared as a prefix, not interpolated into a regex. */
export function isAgreementOriginalPath(pathname: string, portalId: string): boolean {
  if (!/^[A-Za-z0-9_-]{8,40}$/.test(portalId)) return false;
  const prefix = `portal-agreements/${portalId}/`;
  if (!pathname.startsWith(prefix) || pathname.includes("..")) return false;
  return /^[A-Za-z0-9_-]{8,80}-original\.pdf$/.test(pathname.slice(prefix.length));
}
