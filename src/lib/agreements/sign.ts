import { ESIGN_CONSENT_VERSION } from "@/lib/agreements/constants";
import {
  cleanSignatureText,
  cleanSignerEmail,
  cleanSignerName,
  decodeSignaturePng,
  hashesMatch,
  sha256Hex,
} from "@/lib/agreements/bytes";
import { agreementCopy } from "@/lib/agreements/copy";
import { stampAgreementPdf } from "@/lib/agreements/stamp";
import type { DriveSyncInput, DriveSyncResult } from "@/lib/agreements/drive";
import type { PortalLocale } from "@/lib/selections/portal-copy";

export type AgreementRecordStatus = "PENDING" | "SIGNED" | "VOIDED";

export type LoadedAgreement = {
  id: string;
  portalId: string;
  status: AgreementRecordStatus;
  title: string;
  originalBlobPathname: string;
  originalSha256: string;
  portalReference: string;
};

export type SignCommand = {
  portalId: string;
  portalOpen: boolean;
  locale: PortalLocale;
  consentAccepted: boolean;
  signerName: string;
  signerEmail: string;
  signatureMode: string;
  signaturePngBase64: string;
  signatureText: string;
  signerIp: string;
  signerUserAgent: string;
  now: Date;
};

export type SignedPatch = {
  signerName: string;
  signerEmail: string | null;
  signatureMode: "DRAW" | "TYPE";
  esignConsentAccepted: true;
  esignConsentVersion: string;
  signedAt: Date;
  signerIp: string;
  signerUserAgent: string;
  signedBlobPathname: string;
  signedBlobUrl: string | null;
  signedSha256: string;
};

export type SignDeps = {
  load: (portalId: string) => Promise<LoadedAgreement | null>;
  readOriginal: (pathname: string) => Promise<Uint8Array | null>;
  uploadSigned: (pathname: string, bytes: Uint8Array) => Promise<{ url: string | null }>;
  deleteBlob: (pathname: string) => Promise<void>;
  markSigned: (agreement: LoadedAgreement, patch: SignedPatch) => Promise<"ok" | "conflict">;
  syncDrive: (input: DriveSyncInput) => Promise<DriveSyncResult>;
  recordDrive: (agreementId: string, fileId: string, syncedAt: Date) => Promise<void>;
  signedPath: (agreement: LoadedAgreement) => string;
};

export type SignOutcome =
  | { status: 200; agreementId: string; signedAt: string; signedSha256: string }
  | { status: 400 | 404 | 409 | 422; error: SignFailure };

export type SignFailure =
  | "closed"
  | "missing"
  | "consent"
  | "name"
  | "email"
  | "signature"
  | "signed"
  | "mismatch"
  | "unreadable";

/**
 * Cross-portal tokens and closed links are 404, matching the selection file
 * route, so one portal link cannot tell whether another portal has an agreement.
 * A second signature on the same agreement is 409.
 */
export function agreementAccessStatus(input: {
  portalOpen: boolean;
  record: { portalId: string; status: AgreementRecordStatus } | null;
  requestPortalId: string;
}): 404 | 409 | null {
  if (!input.portalOpen) return 404;
  if (!input.record || input.record.portalId !== input.requestPortalId) return 404;
  if (input.record.status === "SIGNED") return 409;
  if (input.record.status !== "PENDING") return 404;
  return null;
}

export async function executeAgreementSign(command: SignCommand, deps: SignDeps): Promise<SignOutcome> {
  const loaded = command.portalOpen ? await deps.load(command.portalId) : null;
  const access = agreementAccessStatus({
    portalOpen: command.portalOpen,
    record: loaded,
    requestPortalId: command.portalId,
  });
  if (access === 404) return { status: 404, error: command.portalOpen ? "missing" : "closed" };
  if (access === 409 || !loaded) return { status: 409, error: "signed" };
  if (command.consentAccepted !== true) return { status: 400, error: "consent" };

  const signerName = cleanSignerName(command.signerName);
  if (!signerName) return { status: 400, error: "name" };
  const emailProvided = command.signerEmail.trim().length > 0;
  const signerEmail = cleanSignerEmail(command.signerEmail);
  if (emailProvided && !signerEmail) return { status: 400, error: "email" };

  const signature = parseSignature(command.signatureMode, command.signaturePngBase64, command.signatureText);
  if (!signature) return { status: 400, error: "signature" };

  const original = await deps.readOriginal(loaded.originalBlobPathname);
  if (!original) return { status: 422, error: "unreadable" };
  const originalHash = sha256Hex(original);
  if (!hashesMatch(originalHash, loaded.originalSha256)) return { status: 409, error: "mismatch" };

  const consent = agreementCopy(command.locale);
  let stamped: Uint8Array;
  try {
    stamped = await stampAgreementPdf(original, {
      title: loaded.title,
      portalReference: loaded.portalReference,
      signerName,
      signatureMode: signature.mode,
      signaturePng: signature.mode === "DRAW" ? signature.png : undefined,
      signatureText: signature.mode === "TYPE" ? signature.text : undefined,
      consentText: consent.consent,
      consentVersion: ESIGN_CONSENT_VERSION,
      signedAt: command.now,
      signerIp: command.signerIp.slice(0, 64) || "unknown",
      signerUserAgent: command.signerUserAgent.slice(0, 400) || "unknown",
      originalSha256: originalHash,
      agreementId: loaded.id,
      signerEmail,
    });
  } catch {
    return { status: 422, error: "unreadable" };
  }

  const signedSha256 = sha256Hex(stamped);
  const pathname = deps.signedPath(loaded);
  let storedUrl: string | null = null;
  try {
    const stored = await deps.uploadSigned(pathname, stamped);
    storedUrl = stored.url;
  } catch {
    return { status: 422, error: "unreadable" };
  }

  const marked = await deps.markSigned(loaded, {
    signerName,
    signerEmail,
    signatureMode: signature.mode,
    esignConsentAccepted: true,
    esignConsentVersion: ESIGN_CONSENT_VERSION,
    signedAt: command.now,
    signerIp: command.signerIp.slice(0, 64) || "unknown",
    signerUserAgent: command.signerUserAgent.slice(0, 512) || "unknown",
    signedBlobPathname: pathname,
    signedBlobUrl: storedUrl,
    signedSha256,
  });
  if (marked !== "ok") {
    await deps.deleteBlob(pathname).catch(() => undefined);
    return { status: 409, error: "signed" };
  }

  try {
    const driveName = signedFilename(loaded.title, command.now);
    const drive = await deps.syncDrive({ filename: driveName, bytes: stamped, title: loaded.title });
    if (drive.synced) await deps.recordDrive(loaded.id, drive.fileId, command.now);
  } catch {
    // Drive is optional. The signed PDF is already stored.
  }

  return { status: 200, agreementId: loaded.id, signedAt: command.now.toISOString(), signedSha256 };
}

function parseSignature(
  mode: string,
  pngBase64: string,
  text: string,
): { mode: "DRAW"; png: Uint8Array } | { mode: "TYPE"; text: string } | null {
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

function signedFilename(title: string, when: Date): string {
  const slug = title
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60) || "Representation-Agreement";
  const day = when.toISOString().slice(0, 10);
  return `${slug}-signed-${day}.pdf`;
}
