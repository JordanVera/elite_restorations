import "server-only";

import { sha256Hex } from "@/lib/agreements/bytes";
import { signingCopy } from "@/lib/signing/copy";
import { cleanSignerName } from "@/lib/agreements/bytes";
import { SIGNING_CONSENT_VERSION, parseSignature, readAgreementDraft } from "@/lib/signing/fields";
import { signingSignaturePath } from "@/lib/signing/token";
import { appendAuditCertificate, executeAgreementPdf, type SignatureStamp } from "@/lib/signing/stamp";
import { deleteFiles, readFileBytes, storageMode, storeFile } from "@/server/portal/storage";
import { db } from "@/server/db/client";
import { scheduleSigningFollowUp } from "@/server/signing/notify";
import { saveCountersignature } from "@/server/signing/store";

export async function countersignAgreement(
  id: string,
  admin: { id: string; name: string },
  body: unknown,
): Promise<{ ok: true; message: string } | { ok: false; message: string }> {
  if (storageMode() === "none") return { ok: false, message: "File storage is not configured." };
  const raw = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const signature = parseSignature(
    typeof raw.signatureMode === "string" ? raw.signatureMode : "",
    typeof raw.signaturePngBase64 === "string" ? raw.signaturePngBase64 : "",
    typeof raw.signatureText === "string" ? raw.signatureText : "",
  );
  const signerName = cleanSignerName(typeof raw.signerName === "string" ? raw.signerName : "") ?? cleanSignerName(admin.name);
  if (!signature || !signerName) return { ok: false, message: "Add a signature before you countersign." };

  const row = await db().signingRequest.findUnique({ where: { id }, include: { parties: true } });
  if (!row || row.status !== "SIGNED" || !row.signedAt || !row.originalBlobPath || !row.originalSha256) {
    return { ok: false, message: "Countersign after the customer has signed." };
  }
  const client = row.parties.find((party) => party.role === "CLIENT");
  const coOwner = row.parties.find((party) => party.role === "CO_OWNER");
  if (!client?.signatureMode || !client.signedAt) return { ok: false, message: "The customer signature is missing from this record." };

  const original = await readFileBytes(row.originalBlobPath);
  if (!original || sha256Hex(original) !== row.originalSha256) {
    return { ok: false, message: "The original file could not be opened. Download is still available if the signed PDF is stored." };
  }
  const clientPng = client.signatureBlobPath ? await readFileBytes(client.signatureBlobPath) : null;
  const coPng = coOwner?.signatureBlobPath ? await readFileBytes(coOwner.signatureBlobPath) : null;
  if (client.signatureMode === "DRAW" && !clientPng) return { ok: false, message: "The customer signature image could not be opened." };
  if (row.coOwnerEnabled && coOwner?.signatureMode === "DRAW" && !coPng) {
    return { ok: false, message: "The co-owner signature image could not be opened." };
  }

  const toStamp = (
    party: { name: string; signatureMode: "DRAW" | "TYPE" | null; signatureText: string | null; signedAt: Date | null },
    png: Uint8Array | null,
  ): SignatureStamp => {
    if (party.signatureMode !== "DRAW" && party.signatureMode !== "TYPE") throw new Error("Signature mode is missing.");
    return {
      mode: party.signatureMode,
      name: party.name,
      text: party.signatureText ?? undefined,
      png: png ?? undefined,
      signedAt: party.signedAt ?? row.signedAt ?? new Date(),
    };
  };

  const elite: SignatureStamp = {
    mode: signature.mode,
    name: signerName,
    text: signature.text,
    png: signature.png,
    signedAt: new Date(),
  };
  const fields = readAgreementDraft(row.fields);
  const initials = {
    deductible: row.initialDeductible ?? "",
    estimateFee: row.initialEstimateFee ?? "",
    liquidated: row.initialLiquidated ?? "",
    disclosure: row.initialDisclosure ?? "",
  };
  if (!initials.deductible || !initials.estimateFee || !initials.liquidated || !initials.disclosure) {
    return { ok: false, message: "The initials on this record are incomplete." };
  }

  const execution = {
    fields,
    transactionAt: row.signedAt,
    initials,
    client: toStamp(client, clientPng),
    coOwner: row.coOwnerEnabled && coOwner?.signatureMode && coOwner.signedAt ? toStamp(coOwner, coPng) : null,
    elite,
  };

  let signed: Uint8Array;
  try {
    const executed = await executeAgreementPdf(original, execution);
    signed = await appendAuditCertificate(executed, {
      agreementId: row.id,
      templateVersion: row.templateVersion,
      consentVersion: row.esignConsentVersion || SIGNING_CONSENT_VERSION,
      consentText: signingCopy.consent,
      clientEmail: fields.email || null,
      signerIp: row.signerIp || "unknown",
      signerUserAgent: row.signerUserAgent || "unknown",
      originalSha256: row.originalSha256,
      signedContentSha256: sha256Hex(executed),
      execution,
    });
  } catch {
    return { ok: false, message: "The signed PDF could not be rebuilt." };
  }

  const signaturePath = signature.mode === "DRAW" ? signingSignaturePath(row.id, "elite") : null;
  if (!row.signedBlobPath) return { ok: false, message: "The signed PDF path is missing." };
  try {
    if (signaturePath && signature.png) await storeFile(signaturePath, Buffer.from(signature.png), "image/png", { overwrite: true });
    await storeFile(row.signedBlobPath, Buffer.from(signed), "application/pdf", { overwrite: true });
  } catch {
    return { ok: false, message: "The countersigned PDF could not be stored." };
  }

  try {
    await saveCountersignature(row.id, {
      admin: { id: admin.id, name: signerName },
      signature,
      signaturePath,
      signedSha256: sha256Hex(signed),
      signedAt: elite.signedAt,
    });
  } catch (error) {
    if (signaturePath) await deleteFiles([signaturePath]);
    return { ok: false, message: error instanceof Error ? error.message : "The countersignature could not be saved." };
  }

  const day = elite.signedAt.toISOString().slice(0, 10);
  scheduleSigningFollowUp({ id: row.id, filename: `Representation-Agreement-countersigned-${day}.pdf`, bytes: signed });
  return { ok: true, message: "Countersignature saved on the signed PDF." };
}
