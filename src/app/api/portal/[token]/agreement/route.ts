import { resolvePortal } from "@/server/portal/customer";
import { agreementFileForPortal } from "@/server/portal/agreements";
import { fileResponse } from "@/server/portal/serve-file";

export const runtime = "nodejs";

/**
 * Streams the agreement PDF for one portal token. Closed links and other
 * portals' files are 404. The response is no-store and nosniff.
 */
export async function GET(request: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const resolved = await resolvePortal(token);
  if (resolved.access !== "open") return new Response("Not found", { status: 404 });
  const which = new URL(request.url).searchParams.get("which") === "signed" ? "signed" : "original";
  const file = await agreementFileForPortal(resolved.portal.id, which);
  if (!file) return new Response("Not found", { status: 404 });
  return fileResponse(file, new URL(request.url).searchParams.has("download"));
}
