/** 32-byte base64url. Same shape as a customer portal token. */
export function isSigningTokenShape(token: string): boolean {
  return /^[A-Za-z0-9_-]{43}$/.test(token);
}

export const SIGNING_LINK_MS = 30 * 24 * 60 * 60 * 1000;

export function defaultSigningExpiry(now = new Date()): Date {
  return new Date(now.getTime() + SIGNING_LINK_MS);
}

export function signingOriginalPath(id: string): string {
  return `signing/${safeId(id)}/original.pdf`;
}

export function signingSignedPath(id: string): string {
  return `signing/${safeId(id)}/signed.pdf`;
}

export function signingSignaturePath(id: string, role: "client" | "co-owner" | "elite"): string {
  return `signing/${safeId(id)}/${role}-signature.png`;
}

function safeId(id: string): string {
  if (!/^[A-Za-z0-9_-]{8,40}$/.test(id)) throw new Error("Invalid signing record id.");
  return id;
}
