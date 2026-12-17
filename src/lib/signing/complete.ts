import { sha256Hex } from "@/lib/agreements/bytes";
import { signingCopy } from "@/lib/signing/copy";
import {
  INITIAL_KEYS,
  SIGNING_CONSENT_VERSION,
  parseSignBody,
  type AgreementDraft,
  type ParsedSignature,
} from "@/lib/signing/fields";
import { customerSigningStatus, type SigningStatus } from "@/lib/signing/access";
import { signingSignaturePath, signingOriginalPath, signingSignedPath } from "@/lib/signing/token";
import { appendAuditCertificate, executeAgreementPdf, fillAgreementTemplate, type SignatureStamp } from "@/lib/signing/stamp";

export type ReadySigningRecord = {
  id: string;
  documentType: "REPRESENTATION" | "CONSTRUCTION";
  templateVersion: string;
  status: SigningStatus;
  expiresAt: Date;
  coOwnerEnabled: boolean;
  fields: AgreementDraft;
};

export type SignFailure =
  | "missing"
  | "consent"
  | "disclosure"
  | "name"
  | "initials"
  | "signature"
  | "coOwner"
  | "signed"
  | "unreadable";

export type CompleteOutcome =
  | { status: 200; id: string; signedAt: string; signedSha256: string; filename: string; bytes: Uint8Array }
  | { status: 400 | 404 | 409 | 422; error: SignFailure };

export type SignedPatch = {
  signerName: string;
  coOwnerName: string | null;
  signedAt: Date;
  signerIp: string;
  signerUserAgent: string;
  esignConsentVersion: string;
  initials: Record<(typeof INITIAL_KEYS)[number], string>;
  clientSignature: ParsedSignature;
  coOwnerSignature: ParsedSignature | null;
  clientSignaturePath: string | null;
  coOwnerSignaturePath: string | null;
  originalPath: string;
  originalSha256: string;
  signedPath: string;
  signedSha256: string;
};

export type CompleteDeps = {
  readTemplate: () => Promise<Uint8Array | null>;
  upload: (pathname: string, bytes: Uint8Array, contentType: string) => Promise<void>;
  remove: (pathname: string) => Promise<void>;
  markSigned: (patch: SignedPatch) => Promise<"ok" | "conflict">;
};

export async function completeCustomerSigning(
  record: ReadySigningRecord,
  body: unknown,
  meta: { ip: string; userAgent: string; now: Date },
  deps: CompleteDeps,
): Promise<CompleteOutcome> {
  const access = customerSigningStatus(record, meta.now, "sign");
  if (access === 404 || record.documentType !== "REPRESENTATION") return { status: 404, error: "missing" };
  if (access === 409) return { status: 409, error: "signed" };

  const parsed = parseSignBody(body, record.coOwnerEnabled);
  if (!parsed.ok) return { status: 400, error: parsed.error };

  const template = await deps.readTemplate();
  if (!template) return { status: 422, error: "unreadable" };

  const client: SignatureStamp = {
    mode: parsed.body.signature.mode,
    name: parsed.body.signerName,
    text: parsed.body.signature.text,
    png: parsed.body.signature.png,
    signedAt: meta.now,
  };
  const coOwner: SignatureStamp | null = parsed.body.coOwnerSignature
    ? {
        mode: parsed.body.coOwnerSignature.mode,
        name: parsed.body.coOwnerName ?? "",
        text: parsed.body.coOwnerSignature.text,
        png: parsed.body.coOwnerSignature.png,
        signedAt: meta.now,
      }
    : null;

  let original: Uint8Array;
  let executed: Uint8Array;
  let signed: Uint8Array;
  try {
    original = await fillAgreementTemplate(template, record.fields);
    executed = await executeAgreementPdf(original, {
      fields: record.fields,
      transactionAt: meta.now,
      initials: parsed.body.initials,
      client,
      coOwner,
      elite: null,
    });
    const signedContentSha256 = sha256Hex(executed);
    signed = await appendAuditCertificate(executed, {
      agreementId: record.id,
      templateVersion: record.templateVersion,
      consentVersion: SIGNING_CONSENT_VERSION,
      consentText: signingCopy.consent,
      clientEmail: record.fields.email || null,
      signerIp: meta.ip.slice(0, 64) || "unknown",
      signerUserAgent: meta.userAgent.slice(0, 400) || "unknown",
      originalSha256: sha256Hex(original),
      signedContentSha256,
      execution: {
        fields: record.fields,
        transactionAt: meta.now,
        initials: parsed.body.initials,
        client,
        coOwner,
        elite: null,
      },
    });
  } catch {
    return { status: 422, error: "unreadable" };
  }

  const originalPath = signingOriginalPath(record.id);
  const signedPath = signingSignedPath(record.id);
  const clientSignaturePath = parsed.body.signature.mode === "DRAW" ? signingSignaturePath(record.id, "client") : null;
  const coOwnerSignaturePath =
    parsed.body.coOwnerSignature?.mode === "DRAW" ? signingSignaturePath(record.id, "co-owner") : null;
  const stored: string[] = [];
  try {
    if (clientSignaturePath && parsed.body.signature.png) {
      await deps.upload(clientSignaturePath, parsed.body.signature.png, "image/png");
      stored.push(clientSignaturePath);
    }
    if (coOwnerSignaturePath && parsed.body.coOwnerSignature?.png) {
      await deps.upload(coOwnerSignaturePath, parsed.body.coOwnerSignature.png, "image/png");
      stored.push(coOwnerSignaturePath);
    }
    await deps.upload(originalPath, original, "application/pdf");
    stored.push(originalPath);
    await deps.upload(signedPath, signed, "application/pdf");
    stored.push(signedPath);
  } catch {
    await Promise.all(stored.map((path) => deps.remove(path).catch(() => undefined)));
    return { status: 422, error: "unreadable" };
  }

  const marked = await deps.markSigned({
    signerName: parsed.body.signerName,
    coOwnerName: parsed.body.coOwnerName,
    signedAt: meta.now,
    signerIp: meta.ip.slice(0, 64) || "unknown",
    signerUserAgent: meta.userAgent.slice(0, 512) || "unknown",
    esignConsentVersion: SIGNING_CONSENT_VERSION,
    initials: parsed.body.initials,
    clientSignature: parsed.body.signature,
    coOwnerSignature: parsed.body.coOwnerSignature,
    clientSignaturePath,
    coOwnerSignaturePath,
    originalPath,
    originalSha256: sha256Hex(original),
    signedPath,
    signedSha256: sha256Hex(signed),
  });
  if (marked !== "ok") {
    await Promise.all(stored.map((path) => deps.remove(path).catch(() => undefined)));
    return { status: 409, error: "signed" };
  }

  const day = meta.now.toISOString().slice(0, 10);
  return {
    status: 200,
    id: record.id,
    signedAt: meta.now.toISOString(),
    signedSha256: sha256Hex(signed),
    filename: `Representation-Agreement-signed-${day}.pdf`,
    bytes: signed,
  };
}
