import type { PortalAccess } from "@/lib/selections/access";

export type PortalClosedReason = Exclude<PortalAccess, "open"> | "invalid";

/** Invalid and paused links are 404. Revoked and expired links are gone. */
export function portalClosedStatus(reason: PortalClosedReason): 404 | 410 {
  return reason === "revoked" || reason === "expired" ? 410 : 404;
}

export function isPortalClosedReason(value: string | null | undefined): value is PortalClosedReason {
  return value === "invalid" || value === "unpublished" || value === "revoked" || value === "expired";
}
