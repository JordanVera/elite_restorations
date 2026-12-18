import { AGREEMENT_BUSINESS, hashSnippet } from "@/lib/agreements/constants";

import { SIGNING_CONSENT_VERSION } from "@/lib/signing/draft";

const phone = AGREEMENT_BUSINESS.phoneDisplay;
const business = AGREEMENT_BUSINESS.name;

export const signingCopy = {
  heading: "Sign the representation agreement",
  intro: `Read the agreement, including pages 6 and 7, before you sign. ${business} keeps the signed file. Call ${phone} with questions before you sign.`,
  disclosureTitle: "Texas Property Code §53.255 disclosure statement",
  disclosureBody:
    "Pages 6 and 7 are the disclosure statement. Read them before you sign. The signature lines on page 7 are part of that statement.",
  disclosureOpen: "Open pages 6 and 7",
  disclosureCheck: "I read the disclosure statement on pages 6 and 7 before I sign.",
  consent: `I agree to sign this agreement electronically. I read the agreement, including the disclosure statement on pages 6 and 7. My electronic signature has the same effect as a handwritten signature under the federal ESIGN Act and the Texas Uniform Electronic Transactions Act (UETA). ${business} will keep the signed agreement and this consent. Call ${phone} with questions before you sign.`,
  consentVersion: `Consent version ${SIGNING_CONSENT_VERSION}`,
  viewerTitle: "Representation agreement PDF",
  disclosureViewer: "Disclosure statement, pages 6 and 7",
  openPdf: "Open the PDF",
  downloadAgreement: "Download the agreement",
  downloadSigned: "Download the signed PDF",
  initialsTitle: "Initials",
  initialsHint: "Add your initials in each place the agreement asks for them.",
  printedName: "Full printed name",
  printedNameHint: "Type your name the way it should appear under the signature.",
  draw: "Draw signature",
  type: "Type signature",
  drawHint: "Sign with a finger or a mouse. Use Clear to start over.",
  typeHint: "Type the signature you want on the agreement.",
  typePlaceholder: "Your signature",
  clear: "Clear",
  coOwnerTitle: "Spouse or co-owner",
  coOwnerBody: "This agreement also needs a signature from the spouse or co-owner on this same link.",
  sign: "Sign agreement",
  signing: "Signing",
  signedTitle: "This agreement is signed",
  signedBody: `You can download the signed PDF on this page. ${business} can open the same file. Call ${phone} if you need help.`,
  signedAt: "Signed",
  hashLabel: "Document hash",
  cancelIntro: "If you sign now, the transaction date is",
  cancelMiddle: "You may cancel through midnight on",
  cancelEnd: "That is the third business day after you sign. Sundays and federal holidays are not counted. Both cancellation notices on page 8 are filled with these dates when you sign.",
  unavailableTitle: "This link is not available",
  unavailableBody: `The link may be expired, or it may have been turned off. Call ${phone} and we will send a new one.`,
  rateTitle: "Please wait",
  rateBody: "Too many attempts in a short time. Wait a few minutes and try again.",
  errors: {
    consent: "Check the electronic signature consent before you sign.",
    disclosure: "Confirm that you read the disclosure statement on pages 6 and 7.",
    name: "Type your full printed name.",
    initials: "Add your initials in all four places.",
    signature: "Add a signature before you sign.",
    coOwner: "The co-owner needs a printed name and a signature on this same link.",
    signed: "This agreement is already signed.",
    missing: "This link is no longer available. Call us and we will send a new one.",
    rate: "Too many attempts in a short time. Wait a few minutes and try again.",
    unreadable: "The agreement could not be prepared. Call us and we will help.",
    generic: "The agreement could not be signed. Check your connection and try again.",
  },
} as const;

export type SigningErrorCode = keyof typeof signingCopy.errors;

export function collectSigningStrings(): string[] {
  const out: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === "string") out.push(value);
    else if (value && typeof value === "object") {
      for (const nested of Object.values(value)) walk(nested);
    }
  };
  walk(signingCopy);
  return out;
}

export function signingHashSnippet(hex: string): string {
  return hashSnippet(hex);
}
