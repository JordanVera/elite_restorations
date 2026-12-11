import "server-only";

import { site } from "@/lib/site";
import { decryptSecret, encryptSecret, randomToken, sha256 } from "@/server/security/crypto";

/** 32 random bytes, base64url. Only the hash is used for lookups. */
export function issuePortalToken(): { token: string; tokenHash: string; tokenEncrypted: string } {
  const token = randomToken(32);
  return { token, tokenHash: sha256(token), tokenEncrypted: encryptSecret(token) };
}

export function isPortalTokenShape(token: string): boolean {
  return /^[A-Za-z0-9_-]{43}$/.test(token);
}

export function hashPortalToken(token: string): string {
  return sha256(token);
}

export function revealPortalToken(tokenEncrypted: string): string | null {
  try {
    return decryptSecret(tokenEncrypted);
  } catch {
    return null;
  }
}

/**
 * Email and copied links use PORTAL_BASE_URL when it is set.
 * Production never trusts x-forwarded-host. The public site URL is the fallback.
 */
export async function portalBaseUrl(): Promise<string> {
  const configured = process.env.PORTAL_BASE_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  return site.url.replace(/\/+$/, "");
}

export async function portalUrl(token: string): Promise<string> {
  return `${await portalBaseUrl()}/portal/${token}`;
}
