import "server-only";

import { randomBytes } from "node:crypto";

import { revalidatePath } from "next/cache";

import {
  cleanDocumentNotes,
  cleanDocumentTitle,
  customerCanDownload,
  DOCUMENT_MAX_BYTES,
  displayFileName,
  documentBlobPath,
  isDocumentMime,
  parseCustomerVisible,
  parseDocumentCategory,
  resolveDocumentMime,
  sha256Hex,
  storageFileName,
  toCustomerDocument,
  verifyDocumentBytes,
  visibleCustomerDocuments,
  type CustomerDocument,
  type DocumentMimeType,
  type PortalDocumentCategory,
  type PortalDriveSyncStatus,
} from "@/lib/portal/documents";
import { backupPortalDocumentToDrive, resolveDriveConfig } from "@/lib/portal/google-drive-backup";
import { logActivity } from "@/server/activity";
import { db } from "@/server/db/client";
import { deleteFiles, readFileStream, storageMode, storeFile, STORAGE_MISSING } from "@/server/portal/storage";

export type DocumentActor = { id: string; email: string; name: string };

export type AdminDocumentDTO = {
  id: string;
  category: PortalDocumentCategory;
  title: string;
  notes: string | null;
  customerVisible: boolean;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string | null;
  driveWebViewLink: string | null;
  driveSyncStatus: PortalDriveSyncStatus;
  driveSyncedAt: string | null;
  driveError: string | null;
  createdAt: string;
  updatedAt: string;
};

export type DocumentFailure = { ok: false; status: number; message: string };
export type DocumentSuccess<T> = { ok: true } & T;

type UploadInput = { name: string; type: string; bytes: Uint8Array };

const adminSelect = {
  id: true,
  category: true,
  title: true,
  notes: true,
  customerVisible: true,
  fileName: true,
  mimeType: true,
  sizeBytes: true,
  uploadedBy: true,
  driveWebViewLink: true,
  driveSyncStatus: true,
  driveSyncedAt: true,
  driveError: true,
  createdAt: true,
  updatedAt: true,
} as const;

function newDocumentId(): string {
  return `c${Date.now().toString(36)}${randomBytes(12).toString("hex")}`.slice(0, 32);
}

function toAdminDTO(row: {
  id: string;
  category: PortalDocumentCategory;
  title: string;
  notes: string | null;
  customerVisible: boolean;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  uploadedBy: string | null;
  driveWebViewLink: string | null;
  driveSyncStatus: PortalDriveSyncStatus;
  driveSyncedAt: Date | null;
  driveError: string | null;
  createdAt: Date;
  updatedAt: Date;
}): AdminDocumentDTO {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    notes: row.notes,
    customerVisible: row.customerVisible,
    fileName: row.fileName,
    mimeType: row.mimeType,
    sizeBytes: row.sizeBytes,
    uploadedBy: row.uploadedBy,
    driveWebViewLink: row.driveWebViewLink,
    driveSyncStatus: row.driveSyncStatus,
    driveSyncedAt: row.driveSyncedAt?.toISOString() ?? null,
    driveError: row.driveError,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  };
}

function revalidatePortal(portalId: string) {
  revalidatePath(`/admin/portals/${portalId}`);
}

function inspectUpload(file: UploadInput): { ok: true; mimeType: DocumentMimeType; fileName: string; storageName: string } | DocumentFailure {
  if (file.bytes.byteLength > DOCUMENT_MAX_BYTES) return { ok: false, status: 413, message: "Files must be 25 MB or smaller." };
  const declared = resolveDocumentMime(file.name, file.type);
  if (!declared) return { ok: false, status: 400, message: "Use a PDF, JPG, PNG, or WebP file." };
  if (file.bytes.byteLength <= 0) return { ok: false, status: 400, message: "That file is empty." };
  const verified = verifyDocumentBytes(file.bytes, declared);
  if (!verified) return { ok: false, status: 400, message: "That file doesn't look like a PDF, JPG, PNG, or WebP." };
  return { ok: true, mimeType: verified, fileName: displayFileName(file.name, verified), storageName: storageFileName(file.name, verified) };
}

async function readBytes(pathname: string): Promise<Uint8Array | null> {
  const stream = await readFileStream(pathname);
  if (!stream) return null;
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const next = await reader.read();
      if (next.done) break;
      if (next.value?.byteLength) chunks.push(next.value);
    }
  } finally {
    await reader.cancel().catch(() => undefined);
  }
  if (!chunks.length) return null;
  const merged = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0));
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

async function adminDocument(id: string): Promise<AdminDocumentDTO | null> {
  const row = await db().portalDocument.findUnique({ where: { id }, select: adminSelect });
  return row ? toAdminDTO(row) : null;
}

/**
 * Drive errors are recorded on the row. They never remove the uploaded file.
 */
async function applyDriveBackup(documentId: string, bytes: Uint8Array): Promise<void> {
  const row = await db().portalDocument.findUnique({
    where: { id: documentId },
    select: {
      id: true,
      portalId: true,
      title: true,
      category: true,
      fileName: true,
      mimeType: true,
      driveFileId: true,
      portal: { select: { googleDriveFolderId: true, quote: { select: { client: { select: { name: true } } } } } },
    },
  });
  if (!row) return;

  if (resolveDriveConfig(process.env).status === "missing") {
    await db().portalDocument.update({
      where: { id: documentId },
      data: { driveSyncStatus: "NOT_CONFIGURED", driveError: null },
    });
    return;
  }

  await db().portalDocument.update({
    where: { id: documentId },
    data: { driveSyncStatus: "PENDING", driveError: null },
  });

  const result = await backupPortalDocumentToDrive({
    title: row.title,
    category: row.category,
    fileName: row.fileName,
    mimeType: row.mimeType,
    bytes,
    customerName: row.portal.quote.client.name,
    googleDriveFolderId: row.portal.googleDriveFolderId,
    driveFileId: row.driveFileId,
  }).catch((error: unknown) => ({
    status: "FAILED" as const,
    error: error instanceof Error ? error.message : "Google Drive backup failed.",
  }));

  if (result.status === "NOT_CONFIGURED") {
    await db().portalDocument.update({
      where: { id: documentId },
      data: { driveSyncStatus: "NOT_CONFIGURED", driveError: null, driveSyncedAt: null },
    });
    return;
  }
  if (result.status === "FAILED") {
    await db().portalDocument.update({
      where: { id: documentId },
      data: { driveSyncStatus: "FAILED", driveError: result.error.slice(0, 400) },
    });
    return;
  }

  await db().portalDocument.update({
    where: { id: documentId },
    data: {
      driveSyncStatus: "SYNCED",
      driveFileId: result.driveFileId,
      driveFolderId: result.driveFolderId,
      driveWebViewLink: result.driveWebViewLink,
      driveSyncedAt: new Date(),
      driveError: null,
    },
  });
  if (result.driveFolderId) {
    await db().customerPortal.updateMany({
      where: { id: row.portalId, googleDriveFolderId: null },
      data: { googleDriveFolderId: result.driveFolderId },
    });
  }
}

export async function listAdminDocuments(portalId: string): Promise<AdminDocumentDTO[]> {
  const rows = await db().portalDocument.findMany({
    where: { portalId },
    orderBy: { createdAt: "desc" },
    select: adminSelect,
  });
  return rows.map(toAdminDTO);
}

export async function listCustomerDocuments(portalId: string): Promise<CustomerDocument[]> {
  const rows = await db().portalDocument.findMany({
    where: { portalId, customerVisible: true },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      portalId: true,
      customerVisible: true,
      category: true,
      title: true,
      fileName: true,
      mimeType: true,
      sizeBytes: true,
      createdAt: true,
    },
  });
  return visibleCustomerDocuments(rows, portalId).map((row) => toCustomerDocument(row));
}

export async function getAdminDocumentFile(portalId: string, documentId: string) {
  const row = await db().portalDocument.findFirst({
    where: { id: documentId, portalId },
    select: { blobPathname: true, mimeType: true, fileName: true, sizeBytes: true },
  });
  if (!row || !isDocumentMime(row.mimeType)) return null;
  return row;
}

export async function getCustomerDocumentFile(portalId: string, documentId: string) {
  const row = await db().portalDocument.findFirst({
    where: { id: documentId, portalId, customerVisible: true },
    select: { portalId: true, customerVisible: true, blobPathname: true, mimeType: true, fileName: true, sizeBytes: true },
  });
  if (!row || !customerCanDownload(row, portalId) || !isDocumentMime(row.mimeType)) return null;
  return row;
}

async function portalExists(portalId: string): Promise<boolean> {
  const portal = await db().customerPortal.findUnique({ where: { id: portalId }, select: { id: true } });
  return Boolean(portal);
}

export async function createPortalDocument(
  portalId: string,
  actor: DocumentActor,
  input: { title: string; category: string; notes: string; customerVisible: unknown; file: UploadInput },
): Promise<DocumentSuccess<{ document: AdminDocumentDTO }> | DocumentFailure> {
  if (storageMode() === "none") return { ok: false, status: 503, message: STORAGE_MISSING };
  if (!(await portalExists(portalId))) return { ok: false, status: 404, message: "Portal not found." };

  const title = cleanDocumentTitle(input.title);
  if (!title) return { ok: false, status: 400, message: "Add a document title." };
  const category = parseDocumentCategory(input.category);
  if (!category) return { ok: false, status: 400, message: "Choose a document category." };
  const inspected = inspectUpload(input.file);
  if (!inspected.ok) return inspected;

  const id = newDocumentId();
  let pathname: string;
  try {
    pathname = documentBlobPath(portalId, id, inspected.storageName);
  } catch {
    return { ok: false, status: 400, message: "That file name could not be saved." };
  }
  const sha256 = await sha256Hex(input.file.bytes);

  try {
    await storeFile(pathname, Buffer.from(input.file.bytes), inspected.mimeType);
  } catch (error) {
    console.error("[portal-documents] store failed", error instanceof Error ? error.name : "error");
    return { ok: false, status: 500, message: "The file couldn't be saved. Try again." };
  }

  try {
    await db().portalDocument.create({
      data: {
        id,
        portalId,
        category,
        title,
        notes: cleanDocumentNotes(input.notes),
        customerVisible: parseCustomerVisible(input.customerVisible, true),
        fileName: inspected.fileName,
        mimeType: inspected.mimeType,
        sizeBytes: input.file.bytes.byteLength,
        blobPathname: pathname,
        sha256,
        uploadedBy: actor.email,
        driveSyncStatus: "NOT_CONFIGURED",
      },
    });
  } catch (error) {
    await deleteFiles([pathname]);
    console.error("[portal-documents] create failed", error instanceof Error ? error.name : "error");
    return { ok: false, status: 500, message: "The file couldn't be saved. Try again." };
  }

  await applyDriveBackup(id, input.file.bytes).catch((error: unknown) => {
    console.error("[portal-documents] drive backup failed", error instanceof Error ? error.name : "error");
  });
  await logActivity({
    actorType: "ADMIN",
    actorId: actor.id,
    actorName: actor.name,
    action: "document.uploaded",
    entityType: "PortalDocument",
    entityId: id,
    portalId,
    metadata: { title, category },
  });
  revalidatePortal(portalId);
  const document = await adminDocument(id);
  if (!document) return { ok: false, status: 500, message: "The file couldn't be saved. Try again." };
  return { ok: true, document };
}

export async function updatePortalDocument(
  portalId: string,
  documentId: string,
  actor: DocumentActor,
  input: { title?: unknown; category?: unknown; notes?: unknown; customerVisible?: unknown; file?: UploadInput | null },
): Promise<DocumentSuccess<{ document: AdminDocumentDTO }> | DocumentFailure> {
  const existing = await db().portalDocument.findFirst({
    where: { id: documentId, portalId },
    select: { id: true, blobPathname: true, title: true },
  });
  if (!existing) return { ok: false, status: 404, message: "Document not found." };

  const data: {
    title?: string;
    category?: PortalDocumentCategory;
    notes?: string | null;
    customerVisible?: boolean;
    fileName?: string;
    mimeType?: string;
    sizeBytes?: number;
    blobPathname?: string;
    sha256?: string;
    uploadedBy?: string;
  } = {};

  if (input.title !== undefined) {
    const title = cleanDocumentTitle(String(input.title ?? ""));
    if (!title) return { ok: false, status: 400, message: "Add a document title." };
    data.title = title;
  }
  if (input.category !== undefined) {
    const category = parseDocumentCategory(input.category);
    if (!category) return { ok: false, status: 400, message: "Choose a document category." };
    data.category = category;
  }
  if (input.notes !== undefined) data.notes = input.notes === null ? null : cleanDocumentNotes(String(input.notes));
  if (input.customerVisible !== undefined) data.customerVisible = parseCustomerVisible(input.customerVisible, true);

  let nextPath: string | null = null;
  let uploadedBytes: Uint8Array | null = null;
  if (input.file) {
    if (storageMode() === "none") return { ok: false, status: 503, message: STORAGE_MISSING };
    const inspected = inspectUpload(input.file);
    if (!inspected.ok) return inspected;
    try {
      nextPath = documentBlobPath(portalId, existing.id, inspected.storageName);
    } catch {
      return { ok: false, status: 400, message: "That file name could not be saved." };
    }
    try {
      await storeFile(nextPath, Buffer.from(input.file.bytes), inspected.mimeType, { overwrite: nextPath === existing.blobPathname });
    } catch (error) {
      console.error("[portal-documents] replace failed", error instanceof Error ? error.name : "error");
      return { ok: false, status: 500, message: "The file couldn't be saved. Try again." };
    }
    data.fileName = inspected.fileName;
    data.mimeType = inspected.mimeType;
    data.sizeBytes = input.file.bytes.byteLength;
    data.blobPathname = nextPath;
    data.sha256 = await sha256Hex(input.file.bytes);
    data.uploadedBy = actor.email;
    uploadedBytes = input.file.bytes;
  }

  if (!Object.keys(data).length) return { ok: false, status: 400, message: "Nothing to update." };

  try {
    await db().portalDocument.update({ where: { id: existing.id }, data });
  } catch (error) {
    if (nextPath && nextPath !== existing.blobPathname) await deleteFiles([nextPath]);
    console.error("[portal-documents] update failed", error instanceof Error ? error.name : "error");
    return { ok: false, status: 500, message: "The document couldn't be updated. Try again." };
  }

  if (nextPath && nextPath !== existing.blobPathname) await deleteFiles([existing.blobPathname]);
  if (uploadedBytes) {
    await applyDriveBackup(existing.id, uploadedBytes).catch((error: unknown) => {
      console.error("[portal-documents] drive backup failed", error instanceof Error ? error.name : "error");
    });
  }
  await logActivity({
    actorType: "ADMIN",
    actorId: actor.id,
    actorName: actor.name,
    action: "document.updated",
    entityType: "PortalDocument",
    entityId: existing.id,
    portalId,
    metadata: { title: data.title ?? existing.title },
  });
  revalidatePortal(portalId);
  const document = await adminDocument(existing.id);
  if (!document) return { ok: false, status: 500, message: "The document couldn't be updated. Try again." };
  return { ok: true, document };
}

export async function deletePortalDocument(
  portalId: string,
  documentId: string,
  actor: DocumentActor,
): Promise<DocumentSuccess<{ id: string }> | DocumentFailure> {
  const existing = await db().portalDocument.findFirst({
    where: { id: documentId, portalId },
    select: { id: true, blobPathname: true, title: true },
  });
  if (!existing) return { ok: false, status: 404, message: "Document not found." };
  await db().portalDocument.delete({ where: { id: existing.id } });
  await deleteFiles([existing.blobPathname]);
  await logActivity({
    actorType: "ADMIN",
    actorId: actor.id,
    actorName: actor.name,
    action: "document.deleted",
    entityType: "PortalDocument",
    entityId: existing.id,
    portalId,
    metadata: { title: existing.title },
  });
  revalidatePortal(portalId);
  return { ok: true, id: existing.id };
}

export async function retryPortalDocumentDrive(
  portalId: string,
  documentId: string,
  actor: DocumentActor,
): Promise<DocumentSuccess<{ document: AdminDocumentDTO }> | DocumentFailure> {
  const existing = await db().portalDocument.findFirst({
    where: { id: documentId, portalId },
    select: { id: true, blobPathname: true, title: true },
  });
  if (!existing) return { ok: false, status: 404, message: "Document not found." };
  const bytes = await readBytes(existing.blobPathname);
  if (!bytes) return { ok: false, status: 404, message: "The stored file could not be read." };
  await applyDriveBackup(existing.id, bytes).catch((error: unknown) => {
    console.error("[portal-documents] drive retry failed", error instanceof Error ? error.name : "error");
  });
  await logActivity({
    actorType: "ADMIN",
    actorId: actor.id,
    actorName: actor.name,
    action: "document.drive_retried",
    entityType: "PortalDocument",
    entityId: existing.id,
    portalId,
    metadata: { title: existing.title },
  });
  revalidatePortal(portalId);
  const document = await adminDocument(existing.id);
  if (!document) return { ok: false, status: 404, message: "Document not found." };
  return { ok: true, document };
}
