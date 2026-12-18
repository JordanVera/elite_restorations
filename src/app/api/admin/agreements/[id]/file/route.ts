import { can } from "@/server/auth/policy";
import { getAdmin } from "@/server/auth/session";
import { readAgreementDraft } from "@/lib/signing/fields";
import { fillAgreementTemplate } from "@/lib/signing/stamp";
import { pdfBytesResponse } from "@/server/signing/http";
import { signingFileRecord } from "@/server/signing/store";
import { readRepresentationTemplate } from "@/server/signing/template";
import { readFileBytes } from "@/server/portal/storage";

export const runtime = "nodejs";

export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const admin = await getAdmin();
  if (!admin || !can(admin.role, "manage_portals")) return new Response("Not found", { status: 404 });
  const { id } = await ctx.params;
  const row = await signingFileRecord(id);
  if (!row) return new Response("Not found", { status: 404 });
  const url = new URL(request.url);
  const which = url.searchParams.get("which");
  const download = url.searchParams.has("download");
  if (which === "signed") {
    if (!row.signedBlobPath) return new Response("Not found", { status: 404 });
    const bytes = await readFileBytes(row.signedBlobPath);
    if (!bytes) return new Response("Not found", { status: 404 });
    return pdfBytesResponse(bytes, "Representation-Agreement-signed.pdf", download);
  }
  if (which === "original" && row.originalBlobPath) {
    const bytes = await readFileBytes(row.originalBlobPath);
    if (bytes) return pdfBytesResponse(bytes, "Representation-Agreement.pdf", download);
  }
  const template = await readRepresentationTemplate();
  if (!template) return new Response("Not found", { status: 404 });
  try {
    const bytes = await fillAgreementTemplate(template, readAgreementDraft(row.fields));
    return pdfBytesResponse(bytes, "Representation-Agreement-preview.pdf", download);
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
