import { db } from "@/server/db/client";
import { isRateLimited } from "@/server/rate-limit";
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
import { createPortalDocument, listAdminDocuments } from "@/server/portal/documents";

export const runtime = "nodejs";

export async function GET(_request: Request, ctx: RouteContext<"/api/admin/portals/[portalId]/documents">) {
  const admin = await requireDocumentAdmin("view_customers");
  if (!isAdminIdentity(admin)) return admin;
  const { portalId } = await ctx.params;
  const portal = await db().customerPortal.findUnique({ where: { id: portalId }, select: { id: true } });
  if (!portal) return documentJson({ ok: false, message: "Portal not found." }, 404);
  const documents = await listAdminDocuments(portalId);
  return documentJson({ ok: true, documents });
}

export async function POST(request: Request, ctx: RouteContext<"/api/admin/portals/[portalId]/documents">) {
  const admin = await requireDocumentAdmin("manage_portals");
  if (!isAdminIdentity(admin)) return admin;
  if (isRateLimited(`portal-doc:${admin.id}`, { max: 30 })) {
    return documentJson({ ok: false, message: "Too many uploads in a short time. Wait a few minutes." }, 429);
  }
  const oversized = rejectOversizedUpload(request);
  if (oversized) return oversized;
  const form = await readForm(request);
  if (!isFormData(form)) return form;
  const file = await fileFromForm(form);
  if (!file) return documentJson({ ok: false, message: "Choose a PDF or image to upload." }, 400);
  const { portalId } = await ctx.params;
  const result = await createPortalDocument(portalId, actorFrom(admin), {
    title: String(form.get("title") ?? ""),
    category: String(form.get("category") ?? ""),
    notes: String(form.get("notes") ?? ""),
    customerVisible: form.get("customerVisible"),
    file,
  });
  if (!result.ok) return failureResponse(result);
  return documentJson({ ok: true, document: result.document }, 201);
}
