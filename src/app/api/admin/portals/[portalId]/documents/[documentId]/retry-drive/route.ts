import { actorFrom, documentJson, failureResponse, isAdminIdentity, requireDocumentAdmin } from "@/server/portal/document-http";
import { retryPortalDocumentDrive } from "@/server/portal/documents";

export const runtime = "nodejs";

export async function POST(_request: Request, ctx: RouteContext<"/api/admin/portals/[portalId]/documents/[documentId]/retry-drive">) {
  const admin = await requireDocumentAdmin("manage_portals");
  if (!isAdminIdentity(admin)) return admin;
  const { portalId, documentId } = await ctx.params;
  const result = await retryPortalDocumentDrive(portalId, documentId, actorFrom(admin));
  if (!result.ok) return failureResponse(result);
  return documentJson({ ok: true, document: result.document });
}
