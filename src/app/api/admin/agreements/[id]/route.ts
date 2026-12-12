import { can } from "@/server/auth/policy";
import { getAdmin } from "@/server/auth/session";
import { agreementFileForAdmin } from "@/server/portal/agreements";
import { fileResponse } from "@/server/portal/serve-file";

export const runtime = "nodejs";

/** Staff download. The private Blob URL never leaves the server. */
export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const admin = await getAdmin();
  if (!admin || !can(admin.role, "view_customers")) return new Response("Not found", { status: 404 });
  const { id } = await ctx.params;
  const which = new URL(request.url).searchParams.get("which") === "signed" ? "signed" : "original";
  const file = await agreementFileForAdmin(id, which);
  if (!file) return new Response("Not found", { status: 404 });
  return fileResponse(file, new URL(request.url).searchParams.has("download"));
}
