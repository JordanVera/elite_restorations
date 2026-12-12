import "server-only";

import { revalidatePath } from "next/cache";
import { PDFDocument } from "pdf-lib";

import { agreementSignedPath } from "@/lib/agreements/constants";
import { agreementTitleResult, describeAgreementFile, sha256Hex } from "@/lib/agreements/bytes";
import { syncSignedAgreementToDrive } from "@/lib/agreements/drive";
import {
  executeAgreementSign,
  type LoadedAgreement,
  type SignCommand,
  type SignOutcome,
  type SignedPatch,
} from "@/lib/agreements/sign";
import type { AdminAgreementSummary } from "@/lib/agreements/types";
import { cleanFileName } from "@/lib/selections/uploads";
import { logActivity } from "@/server/activity";
import type { AdminIdentity } from "@/server/auth/session";
import { db, type Prisma } from "@/server/db/client";
import { resolvePortal } from "@/server/portal/customer";
import { deleteFiles, privateFileUrl, readFileBytes, storageMode, storeNewFile } from "@/server/portal/storage";
import { isRateLimited } from "@/server/rate-limit";
import { randomToken } from "@/server/security/crypto";

type Tx = Prisma.TransactionClient;

/**
 * Representation Agreement uploads and signatures.
 * This module does not send email or SMS. Staff share the portal link themselves.
 */

function actor(admin: AdminIdentity) {
  return { actorType: "ADMIN" as const, actorId: admin.id, actorName: admin.name };
}

function refresh(portalId: string) {
  revalidatePath(`/admin/portals/${portalId}`);
  revalidatePath("/admin/portals");
  revalidatePath("/admin");
}

function isUniqueViolation(error: unknown): boolean {
  return Boolean(error && typeof error === "object" && "code" in error && (error as { code?: string }).code === "P2002");
}

async function lockPortal(tx: Tx, portalId: string) {
  await tx.$executeRaw`SELECT "id" FROM "CustomerPortal" WHERE "id" = ${portalId} FOR UPDATE`;
}

export async function agreementUploadAllowed(portalId: string): Promise<{ ok: true } | { ok: false; message: string }> {
  const portal = await db().customerPortal.findUnique({ where: { id: portalId }, select: { id: true, status: true } });
  if (!portal) return { ok: false, message: "Portal not found." };
  if (portal.status === "REVOKED") return { ok: false, message: "This portal was revoked and can no longer be changed." };
  const signed = await db().portalAgreement.findFirst({ where: { portalId, status: "SIGNED" }, select: { id: true } });
  if (signed) return { ok: false, message: "A signed agreement is already on this portal. It cannot be replaced." };
  return { ok: true };
}

export async function adminAgreementSummary(portalId: string): Promise<AdminAgreementSummary | null> {
  const row = await db().portalAgreement.findFirst({
    where: { portalId, status: { in: ["PENDING", "SIGNED"] } },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      status: true,
      originalFilename: true,
      originalSizeBytes: true,
      originalSha256: true,
      signedSha256: true,
      signerName: true,
      signerEmail: true,
      signatureMode: true,
      signedAt: true,
      signerIp: true,
    },
  });
  if (!row || row.status === "VOIDED") return null;
  return {
    id: row.id,
    title: row.title,
    status: row.status,
    originalFilename: row.originalFilename,
    originalSizeBytes: row.originalSizeBytes,
    originalSha256: row.originalSha256,
    signedSha256: row.signedSha256,
    signerName: row.signerName,
    signerEmail: row.signerEmail,
    signatureMode: row.signatureMode,
    signedAt: row.signedAt?.toISOString() ?? null,
    signerIp: row.signerIp,
  };
}

/** Hashes the stored PDF, voids any unsigned copy, and records the new pending agreement. */
export async function commitAgreementFile(
  portalId: string,
  admin: AdminIdentity,
  input: { pathname: string; filename: string; title: string },
): Promise<{ ok: true; message: string } | { ok: false; message: string }> {
  const allowed = await agreementUploadAllowed(portalId);
  if (!allowed.ok) return allowed;
  if (storageMode() === "none") return { ok: false, message: "File uploads are not configured (JOBBER_BLOB_READ_WRITE_TOKEN missing)." };
  const titled = agreementTitleResult(input.title);
  if (!titled.ok) {
    await discardUnreferenced(input.pathname);
    return titled;
  }
  const stored = await readFileBytes(input.pathname);
  if (!stored) return { ok: false, message: "The uploaded PDF could not be read. Try again." };
  const problem = describeAgreementFile(stored);
  if (problem || !(await pdfOpens(stored))) {
    await discardUnreferenced(input.pathname);
    return { ok: false, message: problem ?? "That PDF could not be opened. Upload an unlocked PDF." };
  }
  const blobUrl = await privateFileUrl(input.pathname);
  const filename = pdfFilename(input.filename);
  const hash = sha256Hex(stored);

  try {
    const message = await db().$transaction(async (tx) => {
      await lockPortal(tx, portalId);
      const portal = await tx.customerPortal.findUnique({ where: { id: portalId }, select: { status: true } });
      if (!portal || portal.status === "REVOKED") return "This portal was revoked and can no longer be changed.";
      const current = await tx.portalAgreement.findFirst({
        where: { portalId, status: { in: ["PENDING", "SIGNED"] } },
        select: { id: true, status: true, title: true },
      });
      if (current?.status === "SIGNED") return "A signed agreement is already on this portal. It cannot be replaced.";
      if (current?.status === "PENDING") {
        await tx.portalAgreement.update({ where: { id: current.id }, data: { status: "VOIDED" } });
        await logActivity(
          {
            ...actor(admin),
            action: "agreement.voided",
            entityType: "PortalAgreement",
            entityId: current.id,
            portalId,
            metadata: { title: current.title },
          },
          tx,
        );
      }
      const created = await tx.portalAgreement.create({
        data: {
          portalId,
          title: titled.title,
          status: "PENDING",
          originalBlobPathname: input.pathname,
          originalBlobUrl: blobUrl,
          originalFilename: filename,
          originalSizeBytes: stored.byteLength,
          originalSha256: hash,
          createdById: admin.id,
        },
        select: { id: true },
      });
      await logActivity(
        {
          ...actor(admin),
          action: "agreement.uploaded",
          entityType: "PortalAgreement",
          entityId: created.id,
          portalId,
          metadata: { title: titled.title, sha256: hash },
        },
        tx,
      );
      return null;
    });
    if (message) {
      await discardUnreferenced(input.pathname);
      return { ok: false, message };
    }
  } catch (error) {
    await discardUnreferenced(input.pathname);
    if (isUniqueViolation(error)) return { ok: false, message: "That file is already attached. Upload it again." };
    throw error;
  }
  refresh(portalId);
  return { ok: true, message: "Representation agreement uploaded. It is waiting for the customer's signature." };
}

export async function voidPendingAgreement(
  portalId: string,
  admin: AdminIdentity,
): Promise<{ ok: true; message: string } | { ok: false; message: string }> {
  const result = await db().$transaction(async (tx) => {
    await lockPortal(tx, portalId);
    const current = await tx.portalAgreement.findFirst({
      where: { portalId, status: "PENDING" },
      select: { id: true, title: true },
    });
    if (!current) return { ok: false as const, message: "There is no unsigned agreement to remove." };
    await tx.portalAgreement.update({ where: { id: current.id }, data: { status: "VOIDED" } });
    await logActivity(
      {
        ...actor(admin),
        action: "agreement.voided",
        entityType: "PortalAgreement",
        entityId: current.id,
        portalId,
        metadata: { title: current.title },
      },
      tx,
    );
    return { ok: true as const, message: "Unsigned agreement removed." };
  });
  if (result.ok) refresh(portalId);
  return result;
}

export async function agreementFileForAdmin(id: string, which: "original" | "signed") {
  const row = await db().portalAgreement.findUnique({
    where: { id },
    select: {
      originalBlobPathname: true,
      originalFilename: true,
      originalSizeBytes: true,
      signedBlobPathname: true,
      signedSha256: true,
      status: true,
      title: true,
    },
  });
  if (!row) return null;
  if (which === "signed") {
    if (row.status !== "SIGNED" || !row.signedBlobPathname) return null;
    return {
      blobPathname: row.signedBlobPathname,
      contentType: "application/pdf",
      originalName: signedDownloadName(row.title),
      size: 0,
    };
  }
  return {
    blobPathname: row.originalBlobPathname,
    contentType: "application/pdf",
    originalName: row.originalFilename,
    size: row.originalSizeBytes,
  };
}

export async function agreementFileForPortal(portalId: string, which: "original" | "signed") {
  const row = await db().portalAgreement.findFirst({
    where: { portalId, status: { in: ["PENDING", "SIGNED"] } },
    orderBy: { createdAt: "desc" },
    select: {
      status: true,
      title: true,
      originalBlobPathname: true,
      originalFilename: true,
      originalSizeBytes: true,
      signedBlobPathname: true,
    },
  });
  if (!row || row.status === "VOIDED") return null;
  if (which === "signed") {
    if (row.status !== "SIGNED" || !row.signedBlobPathname) return null;
    return {
      blobPathname: row.signedBlobPathname,
      contentType: "application/pdf",
      originalName: signedDownloadName(row.title),
      size: 0,
    };
  }
  return {
    blobPathname: row.originalBlobPathname,
    contentType: "application/pdf",
    originalName: row.originalFilename,
    size: row.originalSizeBytes,
  };
}

export async function signPortalAgreement(
  token: string,
  body: unknown,
  meta: { ip: string; userAgent: string },
): Promise<SignOutcome | { status: 400 | 429; error: "generic" | "rate" }> {
  const resolved = await resolvePortal(token);
  if (resolved.access !== "open") return { status: 404, error: "closed" };
  if (isRateLimited(`portal-sign:${resolved.portal.id}`, { max: 8 })) return { status: 429, error: "rate" };
  const fields = readSignFields(body);
  if (!fields) return { status: 400, error: "generic" };

  const command: SignCommand = {
    portalId: resolved.portal.id,
    portalOpen: true,
    locale: resolved.portal.locale,
    signerIp: meta.ip,
    signerUserAgent: meta.userAgent,
    now: new Date(),
    ...fields,
  };
  const outcome = await executeAgreementSign(command, {
    load: loadAgreement,
    readOriginal: readFileBytes,
    uploadSigned: async (pathname, bytes) => ({ url: await storeNewFile(pathname, Buffer.from(bytes), "application/pdf") }),
    deleteBlob: async (pathname) => {
      await deleteFiles([pathname]);
    },
    markSigned: (agreement, patch) => markSigned(resolved.portal.id, resolved.portal.clientName, agreement, patch),
    syncDrive: (input) => syncSignedAgreementToDrive(input),
    recordDrive: (agreementId, fileId, syncedAt) => recordDriveCopy(resolved.portal.id, agreementId, fileId, syncedAt),
    signedPath: (agreement) => agreementSignedPath(agreement.portalId, agreement.id, randomToken(9)),
  });
  if (outcome.status === 200) refresh(resolved.portal.id);
  return outcome;
}

async function loadAgreement(portalId: string): Promise<LoadedAgreement | null> {
  const row = await db().portalAgreement.findFirst({
    where: { portalId, status: { in: ["PENDING", "SIGNED"] } },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      portalId: true,
      status: true,
      title: true,
      originalBlobPathname: true,
      originalSha256: true,
      portal: { select: { title: true, quote: { select: { quoteNumber: true } } } },
    },
  });
  if (!row) return null;
  return {
    id: row.id,
    portalId: row.portalId,
    status: row.status,
    title: row.title,
    originalBlobPathname: row.originalBlobPathname,
    originalSha256: row.originalSha256,
    portalReference: `Quote #${row.portal.quote.quoteNumber} · ${row.portal.title}`,
  };
}

async function markSigned(
  portalId: string,
  clientName: string,
  agreement: LoadedAgreement,
  patch: SignedPatch,
): Promise<"ok" | "conflict"> {
  return db().$transaction(async (tx) => {
    await lockPortal(tx, portalId);
    const updated = await tx.portalAgreement.updateMany({
      where: { id: agreement.id, portalId, status: "PENDING" },
      data: {
        status: "SIGNED",
        signerName: patch.signerName,
        signerEmail: patch.signerEmail,
        signatureMode: patch.signatureMode,
        esignConsentAccepted: true,
        esignConsentVersion: patch.esignConsentVersion,
        signedAt: patch.signedAt,
        signerIp: patch.signerIp,
        signerUserAgent: patch.signerUserAgent,
        signedBlobPathname: patch.signedBlobPathname,
        signedBlobUrl: patch.signedBlobUrl,
        signedSha256: patch.signedSha256,
      },
    });
    if (updated.count !== 1) return "conflict";
    await logActivity(
      {
        actorType: "CUSTOMER",
        actorName: clientName,
        action: "agreement.signed",
        entityType: "PortalAgreement",
        entityId: agreement.id,
        portalId,
        metadata: { title: agreement.title, signatureMode: patch.signatureMode, signerName: patch.signerName },
      },
      tx,
    );
    return "ok";
  });
}

async function recordDriveCopy(portalId: string, agreementId: string, fileId: string, syncedAt: Date) {
  await db().$transaction(async (tx) => {
    const updated = await tx.portalAgreement.updateMany({
      where: { id: agreementId, portalId, status: "SIGNED", driveFileId: null },
      data: { driveFileId: fileId, driveSyncedAt: syncedAt },
    });
    if (updated.count !== 1) return;
    await logActivity(
      {
        actorType: "SYSTEM",
        action: "agreement.drive_synced",
        entityType: "PortalAgreement",
        entityId: agreementId,
        portalId,
        metadata: { driveFileId: fileId },
      },
      tx,
    );
  });
}

function readSignFields(body: unknown): Pick<
  SignCommand,
  "consentAccepted" | "signerName" | "signerEmail" | "signatureMode" | "signaturePngBase64" | "signatureText"
> | null {
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  return {
    consentAccepted: record.consentAccepted === true,
    signerName: typeof record.signerName === "string" ? record.signerName : "",
    signerEmail: typeof record.signerEmail === "string" ? record.signerEmail : "",
    signatureMode: typeof record.signatureMode === "string" ? record.signatureMode : "",
    signaturePngBase64: typeof record.signaturePngBase64 === "string" ? record.signaturePngBase64 : "",
    signatureText: typeof record.signatureText === "string" ? record.signatureText : "",
  };
}

async function pdfOpens(bytes: Uint8Array): Promise<boolean> {
  try {
    await PDFDocument.load(bytes, { ignoreEncryption: true, updateMetadata: false });
    return true;
  } catch {
    return false;
  }
}

function pdfFilename(name: string): string {
  const cleaned = cleanFileName(name || "representation-agreement.pdf");
  return cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf`;
}

async function discardUnreferenced(pathname: string) {
  const referenced = await db().portalAgreement.findFirst({
    where: { OR: [{ originalBlobPathname: pathname }, { signedBlobPathname: pathname }] },
    select: { id: true },
  });
  if (!referenced) await deleteFiles([pathname]);
}

function signedDownloadName(title: string): string {
  const base = cleanFileName(title || "Representation Agreement").replace(/\.pdf$/i, "");
  return `${base}-signed.pdf`;
}
