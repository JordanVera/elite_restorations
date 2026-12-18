/** Client-safe agreement fields. No Node APIs. */

export const REPRESENTATION_TEMPLATE_VERSION = "2026-12-17";
export const SIGNING_CONSENT_VERSION = "2026-12-17";

export const SERVICE_KEYS = [
  "roofing",
  "stormHail",
  "windHurricane",
  "waterMitigation",
  "packOut",
  "fireSmoke",
  "boardUp",
  "flood",
  "interior",
  "other",
] as const;

export type ServiceKey = (typeof SERVICE_KEYS)[number];

export const SERVICE_LABELS: Record<ServiceKey, string> = {
  roofing: "Roofing",
  stormHail: "Storm and hail damage",
  windHurricane: "Wind and hurricane damage",
  waterMitigation: "Water damage and mitigation",
  packOut: "Pack-out, contents and storage",
  fireSmoke: "Fire and smoke restoration",
  boardUp: "Emergency board-up and tarping",
  flood: "Flood damage",
  interior: "Interior repairs",
  other: "Other",
};

export const INITIAL_KEYS = ["deductible", "estimateFee", "liquidated", "disclosure"] as const;
export type InitialKey = (typeof INITIAL_KEYS)[number];

export const INITIAL_LABELS: Record<InitialKey, string> = {
  deductible: "Section 2.3 deductible",
  estimateFee: "Section 2.6 estimate preparation and documentation fee",
  liquidated: "Section 6.2 liquidated damages",
  disclosure: "Section 10 disclosure acknowledgment",
};

export type AgreementDraft = {
  jobberQuoteId: string | null;
  agreementDate: string;
  clientNames: string;
  phone: string;
  propertyAddress: string;
  email: string;
  cityZip: string;
  mortgageCompany: string;
  insuranceCarrier: string;
  claimNumber: string;
  dateOfLoss: string;
  policyDeductible: string;
  services: Record<ServiceKey, boolean>;
  servicesOther: string;
  depositOverride: string;
  coOwnerEnabled: boolean;
  coOwnerName: string;
};

export function emptyServices(): Record<ServiceKey, boolean> {
  return {
    roofing: false,
    stormHail: false,
    windHurricane: false,
    waterMitigation: false,
    packOut: false,
    fireSmoke: false,
    boardUp: false,
    flood: false,
    interior: false,
    other: false,
  };
}

export function emptyDraft(): AgreementDraft {
  const draft: AgreementDraft = {
    jobberQuoteId: null,
    agreementDate: "",
    clientNames: "",
    phone: "",
    propertyAddress: "",
    email: "",
    cityZip: "",
    mortgageCompany: "",
    insuranceCarrier: "",
    claimNumber: "",
    dateOfLoss: "",
    policyDeductible: "",
    services: emptyServices(),
    servicesOther: "",
    depositOverride: "",
    coOwnerEnabled: false,
    coOwnerName: "",
  };
  return draft;
}
