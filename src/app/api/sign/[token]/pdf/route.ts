import { customerAgreementPdf } from "@/server/signing/customer";
import { pdfBytesResponse } from "@/server/signing/http";
import { clientIp } from "@/server/trpc/init";

export const runtime = "nodejs";

export async function GET(request: Request, ctx: { params: Promise<{ token: string }> }) {
  const { token } = await ctx.params;
  const file = await customerAgreementPdf(token, clientIp(request));
  if (file === "rate") return new Response("Too many attempts", { status: 429 });
  if (file === "missing") return new Response("Not found", { status: 404 });
  return pdfBytesResponse(file.bytes, file.filename, new URL(request.url).searchParams.has("download"));
}
