import { formatSignatureTimestamps } from "@/lib/agreements/bytes";

export type SigningNoticeInput = {
  id: string;
  adminUrl: string;
  clientNames: string;
  propertyAddress: string;
  cityZip: string;
  insuranceCarrier: string;
  claimNumber: string;
  signedAt: Date;
};

/** Staff-only notice. The customer is not a recipient. */
export function signingNotice(input: SigningNoticeInput): { subject: string; text: string } {
  const when = formatSignatureTimestamps(input.signedAt);
  const subject = `Representation agreement signed: ${oneLine(input.clientNames) || "Customer"}`;
  const lines = [
    "A customer signed a representation agreement.",
    "",
    `Customer: ${oneLine(input.clientNames) || "Not listed"}`,
    `Property: ${oneLine(input.propertyAddress) || "Not listed"}`,
    `City and ZIP: ${oneLine(input.cityZip) || "Not listed"}`,
    `Carrier: ${oneLine(input.insuranceCarrier) || "Not listed"}`,
    `Claim: ${oneLine(input.claimNumber) || "Not listed"}`,
    `Signed: ${when.chicago}`,
    "",
    "Open the record:",
    input.adminUrl,
    "",
    "This notice goes to the Elite Restorations mailbox only.",
  ];
  return { subject, text: lines.join("\n") };
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}
