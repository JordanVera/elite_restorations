import { cleanSignatureText, cleanSignerEmail, cleanSignerName, decodeSignaturePng } from "@/lib/agreements/bytes";

import { parseIsoDate } from "@/lib/signing/business-days";
import {
  emptyDraft,
  emptyServices,
  INITIAL_KEYS,
  SERVICE_KEYS,
  type AgreementDraft,
  type InitialKey,
  type ServiceKey,
} from "@/lib/signing/draft";

export {
  emptyDraft,
  emptyServices,
  INITIAL_KEYS,
  INITIAL_LABELS,
  REPRESENTATION_TEMPLATE_VERSION,
  SERVICE_KEYS,
  SERVICE_LABELS,
  SIGNING_CONSENT_VERSION,
  type AgreementDraft,
  type InitialKey,
  type ServiceKey,
} from "@/lib/signing/draft";

function line(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function money(value: string): { ok: true; value: string } | { ok: false } {
  const cleaned = value.replace(/[$,\s]/g, "");
  if (!cleaned) return { ok: true, value: "" };
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(cleaned)) return { ok: false };
  const [dollars, cents] = cleaned.split(".");
  const grouped = Number(dollars).toLocaleString("en-US");
  return { ok: true, value: cents !== undefined ? `${grouped}.${cents.padEnd(2, "0")}` : grouped };
}

export function parseAgreementDraft(input: unknown): { ok: true; draft: AgreementDraft } | { ok: false; message: string } {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const servicesInput = raw.services && typeof raw.services === "object" ? (raw.services as Record<string, unknown>) : {};
  const services = emptyServices();
  for (const key of SERVICE_KEYS) services[key] = servicesInput[key] === true;

  const deductible = money(line(raw.policyDeductible, 20));
  if (!deductible.ok) return { ok: false, message: "Enter the deductible as a dollar amount, such as 2500." };
  const deposit = money(line(raw.depositOverride, 20));
  if (!deposit.ok) return { ok: false, message: "Enter the deposit as a dollar amount, or leave it blank." };

  const agreementDate = line(raw.agreementDate, 10);
  if (agreementDate && !parseIsoDate(agreementDate)) return { ok: false, message: "Enter the agreement date as a calendar date." };
  const dateOfLoss = line(raw.dateOfLoss, 10);
  if (dateOfLoss && !parseIsoDate(dateOfLoss)) return { ok: false, message: "Enter the date of loss as a calendar date." };

  const emailRaw = line(raw.email, 200);
  const email = emailRaw ? cleanSignerEmail(emailRaw) : "";
  if (emailRaw && !email) return { ok: false, message: "Enter a valid email, or leave it blank." };

  const phone = line(raw.phone, 40);
  const digits = phone.replace(/\D/g, "");
  if (phone && (digits.length < 7 || digits.length > 15)) return { ok: false, message: "Enter a phone number, or leave it blank." };

  const clientNames = line(raw.clientNames, 160);
  if (clientNames.length < 2) return { ok: false, message: "Enter the client name or names." };
  const propertyAddress = line(raw.propertyAddress, 160);
  if (propertyAddress.length < 4) return { ok: false, message: "Enter the property address." };
  const cityZip = line(raw.cityZip, 80);
  if (cityZip.length < 3) return { ok: false, message: "Enter the city and ZIP." };

  const servicesOther = line(raw.servicesOther, 80);
  if (services.other && servicesOther.length < 2) return { ok: false, message: "Describe the other service, or turn that box off." };
  if (!SERVICE_KEYS.some((key) => services[key])) return { ok: false, message: "Choose at least one service." };

  const coOwnerEnabled = raw.coOwnerEnabled === true;
  const coOwnerName = line(raw.coOwnerName, 120);
  if (coOwnerEnabled && !cleanSignerName(coOwnerName)) {
    return { ok: false, message: "Enter the spouse or co-owner name, or turn that option off." };
  }

  const quoteId = line(raw.jobberQuoteId, 40);
  return {
    ok: true,
    draft: {
      jobberQuoteId: quoteId || null,
      agreementDate,
      clientNames,
      phone,
      propertyAddress,
      email: email ?? "",
      cityZip,
      mortgageCompany: line(raw.mortgageCompany, 120),
      insuranceCarrier: line(raw.insuranceCarrier, 120),
      claimNumber: line(raw.claimNumber, 80),
      dateOfLoss,
      policyDeductible: deductible.value,
      services,
      servicesOther: services.other ? servicesOther : "",
      depositOverride: deposit.value,
      coOwnerEnabled,
      coOwnerName: coOwnerEnabled ? coOwnerName : "",
    },
  };
}

export function readAgreementDraft(value: unknown): AgreementDraft {
  const parsed = parseAgreementDraft(value);
  if (parsed.ok) return parsed.draft;
  const fallback = emptyDraft();
  if (!value || typeof value !== "object") return fallback;
  const raw = value as Record<string, unknown>;
  return {
    ...fallback,
    clientNames: line(raw.clientNames, 160),
    phone: line(raw.phone, 40),
    propertyAddress: line(raw.propertyAddress, 160),
    email: line(raw.email, 200),
    cityZip: line(raw.cityZip, 80),
    mortgageCompany: line(raw.mortgageCompany, 120),
    insuranceCarrier: line(raw.insuranceCarrier, 120),
    claimNumber: line(raw.claimNumber, 80),
    servicesOther: line(raw.servicesOther, 80),
    coOwnerName: line(raw.coOwnerName, 120),
  };
}

export function cleanInitials(value: string): string | null {
  const text = value.normalize("NFC").replace(/[.\s]/g, "");
  if (!/^[A-Za-z]{1,6}$/.test(text)) return null;
  return text.toUpperCase();
}

export type SignatureModeName = "DRAW" | "TYPE";

export type ParsedSignature =
  | { mode: "DRAW"; png: Uint8Array; text?: undefined }
  | { mode: "TYPE"; text: string; png?: undefined };

export function parseSignature(mode: string, pngBase64: string, text: string): ParsedSignature | null {
  if (mode === "DRAW") {
    const png = decodeSignaturePng(pngBase64);
    return png ? { mode: "DRAW", png } : null;
  }
  if (mode === "TYPE") {
    const signature = cleanSignatureText(text);
    return signature ? { mode: "TYPE", text: signature } : null;
  }
  return null;
}

export type SignBody = {
  signerName: string;
  initials: Record<InitialKey, string>;
  signature: ParsedSignature;
  coOwnerName: string | null;
  coOwnerSignature: ParsedSignature | null;
};

export type SignBodyError =
  | "consent"
  | "disclosure"
  | "name"
  | "initials"
  | "signature"
  | "coOwner";

export function parseSignBody(
  input: unknown,
  coOwnerEnabled: boolean,
): { ok: true; body: SignBody } | { ok: false; error: SignBodyError } {
  const raw = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  if (raw.consentAccepted !== true) return { ok: false, error: "consent" };
  if (raw.disclosureAccepted !== true) return { ok: false, error: "disclosure" };
  const signerName = cleanSignerName(typeof raw.signerName === "string" ? raw.signerName : "");
  if (!signerName) return { ok: false, error: "name" };
  const initialsRaw = raw.initials && typeof raw.initials === "object" ? (raw.initials as Record<string, unknown>) : {};
  const initials = {} as Record<InitialKey, string>;
  for (const key of INITIAL_KEYS) {
    const cleaned = cleanInitials(typeof initialsRaw[key] === "string" ? initialsRaw[key] : "");
    if (!cleaned) return { ok: false, error: "initials" };
    initials[key] = cleaned;
  }
  const signature = parseSignature(
    typeof raw.signatureMode === "string" ? raw.signatureMode : "",
    typeof raw.signaturePngBase64 === "string" ? raw.signaturePngBase64 : "",
    typeof raw.signatureText === "string" ? raw.signatureText : "",
  );
  if (!signature) return { ok: false, error: "signature" };

  if (!coOwnerEnabled) return { ok: true, body: { signerName, initials, signature, coOwnerName: null, coOwnerSignature: null } };

  const coOwnerName = cleanSignerName(typeof raw.coOwnerName === "string" ? raw.coOwnerName : "");
  const coOwnerSignature = parseSignature(
    typeof raw.coOwnerSignatureMode === "string" ? raw.coOwnerSignatureMode : "",
    typeof raw.coOwnerSignaturePngBase64 === "string" ? raw.coOwnerSignaturePngBase64 : "",
    typeof raw.coOwnerSignatureText === "string" ? raw.coOwnerSignatureText : "",
  );
  if (!coOwnerName || !coOwnerSignature) return { ok: false, error: "coOwner" };
  return { ok: true, body: { signerName, initials, signature, coOwnerName, coOwnerSignature } };
}

export function splitMailingAddress(address: string): { street: string; cityZip: string } {
  const parts = address.split(",").map((part) => part.trim()).filter(Boolean);
  if (parts.length < 3) return { street: address.trim(), cityZip: "" };
  const stateZip = parts[parts.length - 1] ?? "";
  const city = parts[parts.length - 2] ?? "";
  return { street: parts.slice(0, -2).join(", "), cityZip: `${city} ${stateZip}`.replace(/\s+/g, " ").trim() };
}
