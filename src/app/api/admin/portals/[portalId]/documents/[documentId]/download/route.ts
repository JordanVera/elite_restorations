import { documentFileResponse, inlineRequested } from "@/server/portal/document-response";
import { isAdminIdentity, requireDocumentAdmin } from "@/server/portal/document-http";
import { getAdminDocumentFile } from "@/server/portal/documents";

export const runtime = "nodejs";

export async function GET(request: Request, ctx: RouteContext<"/api/admin/portals/[portalId]/documents/[documentId]/download">) {
  const admin = await requireDocumentAdmin("view_customers");
  if (!isAdminIdentity(admin)) return new Response("Not found", { status: 404 });
  const { portalId, documentId } = await ctx.params;
  const file = await getAdminDocumentFile(portalId, documentId);
  if (!file) return new Response("Not found", { status: 404 });
  return documentFileResponse(file, inlineRequested(request));
}
