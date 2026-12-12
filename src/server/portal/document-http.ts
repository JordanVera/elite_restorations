import "server-only";

import { NextResponse } from "next/server";

import { DOCUMENT_MAX_BYTES } from "@/lib/portal/documents";
import { can, type Permission } from "@/server/auth/policy";
import { AuthError, assertAdmin, type AdminIdentity } from "@/server/auth/session";
import type { DocumentActor, DocumentFailure } from "@/server/portal/documents";

export function documentJson(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function requireDocumentAdmin(permission: Permission): Promise<AdminIdentity | NextResponse> {
  try {
    const admin = await assertAdmin(permission);
    if (!can(admin.role, permission)) return documentJson({ ok: false, message: "You do not have permission to do that." }, 403);
    return admin;
  } catch (error) {
    if (error instanceof AuthError) return documentJson({ ok: false, message: error.message }, 401);
    throw error;
  }
}

export function isAdminIdentity(value: AdminIdentity | NextResponse): value is AdminIdentity {
  return !(value instanceof NextResponse);
}

export function actorFrom(admin: AdminIdentity): DocumentActor {
  return { id: admin.id, email: admin.email, name: admin.name };
}

export function failureResponse(result: DocumentFailure) {
  return documentJson({ ok: false, message: result.message }, result.status);
}

/** Rejects an obvious oversized body before the multipart parser reads it. */
export function rejectOversizedUpload(request: Request): NextResponse | null {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(length) && length > DOCUMENT_MAX_BYTES + 1024 * 1024) {
    return documentJson({ ok: false, message: "Files must be 25 MB or smaller." }, 413);
  }
  return null;
}

export async function readForm(request: Request): Promise<FormData | NextResponse> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.includes("multipart/form-data")) return documentJson({ ok: false, message: "Upload the file as form data." }, 415);
  try {
    return await request.formData();
  } catch {
    return documentJson({ ok: false, message: "The upload was interrupted. Try again." }, 400);
  }
}

export function isFormData(value: FormData | NextResponse): value is FormData {
  return value instanceof FormData;
}

export async function fileFromForm(form: FormData, key = "file"): Promise<{ name: string; type: string; bytes: Uint8Array } | null> {
  const value = form.get(key);
  if (!(value instanceof File) || !value.name) return null;
  return { name: value.name, type: value.type, bytes: new Uint8Array(await value.arrayBuffer()) };
}
