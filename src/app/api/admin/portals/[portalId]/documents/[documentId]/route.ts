import {
  actorFrom,
  documentJson,
  failureResponse,
  fileFromForm,
  isAdminIdentity,
  isFormData,
  readForm,
  rejectOversizedUpload,
  requireDocumentAdmin,
} from "@/server/portal/document-http";
import { deletePortalDocument, updatePortalDocument } from "@/server/portal/documents";

export const runtime = "nodejs";

async function readPatch(request: Request): Promise<
  | { title?: unknown; category?: unknown; notes?: unknown; customerVisible?: unknown; file?: { name: string; type: string; bytes: Uint8Array } | null }
  | Response
> {
  const type = request.headers.get("content-type") ?? "";
  if (type.includes("application/json")) {
    try {
      const body = (await request.json()) as Record<string, unknown>;
      return {
        title: body.title,
        category: body.category,
        notes: body.notes,
        customerVisible: body.customerVisible,
      };
    } catch {
      return documentJson({ ok: false, message: "The update could not be read." }, 400);
    }
  }
  if (type.includes("multipart/form-data")) {
    const oversized = rejectOversizedUpload(request);
    if (oversized) return oversized;
    const form = await readForm(request);
    if (!isFormData(form)) return form;
    const file = await fileFromForm(form);
    return {
      title: form.has("title") ? form.get("title") : undefined,
      category: form.has("category") ? form.get("category") : undefined,
      notes: form.has("notes") ? form.get("notes") : undefined,
      customerVisible: form.has("customerVisible") ? form.get("customerVisible") : undefined,
      file,
    };
  }
  return documentJson({ ok: false, message: "Send JSON or form data." }, 415);
}

export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/portals/[portalId]/documents/[documentId]">) {
  const admin = await requireDocumentAdmin("manage_portals");
  if (!isAdminIdentity(admin)) return admin;
  const parsed = await readPatch(request);
  if (parsed instanceof Response) return parsed;
  const { portalId, documentId } = await ctx.params;
  const result = await updatePortalDocument(portalId, documentId, actorFrom(admin), parsed);
  if (!result.ok) return failureResponse(result);
  return documentJson({ ok: true, document: result.document });
}

export async function DELETE(_request: Request, ctx: RouteContext<"/api/admin/portals/[portalId]/documents/[documentId]">) {
  const admin = await requireDocumentAdmin("manage_portals");
  if (!isAdminIdentity(admin)) return admin;
  const { portalId, documentId } = await ctx.params;
  const result = await deletePortalDocument(portalId, documentId, actorFrom(admin));
  if (!result.ok) return failureResponse(result);
  return documentJson({ ok: true });
}
