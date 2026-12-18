import "server-only";

import { portalBaseUrl } from "@/server/portal/tokens";
import { decryptSecret, encryptSecret, randomToken, sha256 } from "@/server/security/crypto";

export function issueSigningToken(): { token: string; tokenHash: string; tokenEncrypted: string } {
  const token = randomToken(32);
  return { token, tokenHash: sha256(token), tokenEncrypted: encryptSecret(token) };
}

export function hashSigningToken(token: string): string {
  return sha256(token);
}

export function revealSigningToken(tokenEncrypted: string): string | null {
  try {
    return decryptSecret(tokenEncrypted);
  } catch {
    return null;
  }
}

export async function signingPageUrl(token: string): Promise<string> {
  return `${await portalBaseUrl()}/sign/${token}`;
}

export async function signingAdminUrl(id: string): Promise<string> {
  return `${await portalBaseUrl()}/admin/agreements/${id}`;
}
