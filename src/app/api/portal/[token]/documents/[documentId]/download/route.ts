import { documentFileResponse, inlineRequested } from "@/server/portal/document-response";
import { resolvePortal } from "@/server/portal/customer";
import { getCustomerDocumentFile } from "@/server/portal/documents";

export const runtime = "nodejs";

/** A customer can open only a visible document that belongs to this portal. */
export async function GET(request: Request, ctx: RouteContext<"/api/portal/[token]/documents/[documentId]/download">) {
  const { token, documentId } = await ctx.params;
  const resolved = await resolvePortal(token);
  if (resolved.access !== "open") return new Response("Not found", { status: 404 });
  const file = await getCustomerDocumentFile(resolved.portal.id, documentId);
  if (!file) return new Response("Not found", { status: 404 });
  return documentFileResponse(file, inlineRequested(request));
}
