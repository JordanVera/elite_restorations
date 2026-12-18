export type SigningStatus = "DRAFT" | "SENT" | "VIEWED" | "SIGNED" | "VOIDED" | "EXPIRED";

export type SigningAccessRecord = {
  status: SigningStatus;
  expiresAt: Date;
};

/**
 * Invalid, draft, voided, and expired unsigned links are the same 404.
 * A signed file stays available on the link so the customer can download it.
 * Signing again is 409.
 */
export function customerSigningStatus(
  record: SigningAccessRecord | null,
  now: Date,
  purpose: "read" | "sign",
): 404 | 409 | null {
  if (!record) return 404;
  if (record.status === "DRAFT" || record.status === "VOIDED" || record.status === "EXPIRED") return 404;
  if (record.status === "SIGNED") return purpose === "sign" ? 409 : null;
  if (record.status !== "SENT" && record.status !== "VIEWED") return 404;
  if (record.expiresAt.getTime() <= now.getTime()) return 404;
  return null;
}

export function effectiveSigningStatus(record: SigningAccessRecord, now: Date): SigningStatus {
  if ((record.status === "SENT" || record.status === "VIEWED") && record.expiresAt.getTime() <= now.getTime()) return "EXPIRED";
  return record.status;
}

export function signingStatusLabel(status: SigningStatus): string {
  switch (status) {
    case "DRAFT":
      return "Draft";
    case "SENT":
      return "Sent";
    case "VIEWED":
      return "Opened";
    case "SIGNED":
      return "Signed";
    case "VOIDED":
      return "Voided";
    case "EXPIRED":
      return "Expired";
  }
}
