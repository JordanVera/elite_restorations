import "server-only";

import { customerSigningStatus } from "@/lib/signing/access";
import type { SigningErrorCode } from "@/lib/signing/copy";
import { completeCustomerSigning } from "@/lib/signing/complete";
import { readAgreementDraft } from "@/lib/signing/fields";
import { isSigningTokenShape } from "@/lib/signing/token";
import { deleteFiles, readFileBytes, storageMode, storeFile } from "@/server/portal/storage";
import { isRateLimited } from "@/server/rate-limit";
import { db } from "@/server/db/client";
import { scheduleSigningFollowUp } from "@/server/signing/notify";
import { readRepresentationTemplate } from "@/server/signing/template";
import { hashSigningToken } from "@/server/signing/tokens";
import { markSigningSigned } from "@/server/signing/store";
import { fillAgreementTemplate } from "@/lib/signing/stamp";

export async function openSigningLink(token: string, ip: string, purpose: "read" | "sign") {
  if (!isSigningTokenShape(token)) return { kind: "missing" as const };
  if (isRateLimited(`sign-${purpose}:${ip}`, { max: purpose === "sign" ? 8 : 60 })) return { kind: "rate" as const };
  const row = await db().signingRequest.findUnique({ where: { tokenHash: hashSigningToken(token) } });
  if (!row) return { kind: "missing" as const };
  const now = new Date();
  if ((row.status === "SENT" || row.status === "VIEWED") && row.expiresAt.getTime() <= now.getTime()) {
    await db().signingRequest.updateMany({ where: { id: row.id, status: { in: ["SENT", "VIEWED"] } }, data: { status: "EXPIRED" } });
    return { kind: "missing" as const };
  }
  const access = customerSigningStatus(row, now, purpose);
  if (access === 404) return { kind: "missing" as const };
  if (access === 409) return { kind: "signed" as const };
  if (purpose === "read" && row.status === "SENT") {
    await db().signingRequest.updateMany({ where: { id: row.id, status: "SENT" }, data: { status: "VIEWED" } });
  }
  return { kind: "open" as const, row };
}

export async function customerAgreementPdf(token: string, ip: string): Promise<{ filename: string; bytes: Uint8Array } | "missing" | "rate"> {
  const opened = await openSigningLink(token, ip, "read");
  if (opened.kind === "rate") return "rate";
  if (opened.kind !== "open") return "missing";
  const row = opened.row;
  if (row.status === "SIGNED" && row.signedBlobPath) {
    const bytes = await readFileBytes(row.signedBlobPath);
    if (!bytes) return "missing";
    return { filename: "Representation-Agreement-signed.pdf", bytes };
  }
  const template = await readRepresentationTemplate();
  if (!template) return "missing";
  try {
    const bytes = await fillAgreementTemplate(template, readAgreementDraft(row.fields));
    return { filename: "Representation-Agreement.pdf", bytes };
  } catch {
    return "missing";
  }
}

export async function signCustomerAgreement(
  token: string,
  body: unknown,
  meta: { ip: string; userAgent: string },
): Promise<{ status: number; error?: SigningErrorCode; signedAt?: string; signedSha256?: string }> {
  const opened = await openSigningLink(token, meta.ip, "sign");
  if (opened.kind === "rate") return { status: 429, error: "rate" };
  if (opened.kind === "signed") return { status: 409, error: "signed" };
  if (opened.kind !== "open") return { status: 404, error: "missing" };
  if (storageMode() === "none") return { status: 422, error: "unreadable" };
  const row = opened.row;
  const outcome = await completeCustomerSigning(
    {
      id: row.id,
      documentType: row.documentType,
      templateVersion: row.templateVersion,
      status: row.status,
      expiresAt: row.expiresAt,
      coOwnerEnabled: row.coOwnerEnabled,
      fields: readAgreementDraft(row.fields),
    },
    body,
    { ip: meta.ip, userAgent: meta.userAgent, now: new Date() },
    {
      readTemplate: readRepresentationTemplate,
      upload: async (pathname, bytes, contentType) => {
        await storeFile(pathname, Buffer.from(bytes), contentType, { overwrite: true });
      },
      remove: async (pathname) => {
        await deleteFiles([pathname]);
      },
      markSigned: (patch) => markSigningSigned(row.id, patch),
    },
  );
  if (outcome.status !== 200) return { status: outcome.status, error: outcome.error };
  scheduleSigningFollowUp({ id: outcome.id, filename: outcome.filename, bytes: outcome.bytes });
  return { status: 200, signedAt: outcome.signedAt, signedSha256: outcome.signedSha256 };
}
