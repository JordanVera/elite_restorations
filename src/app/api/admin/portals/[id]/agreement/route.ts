import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

import { isAgreementOriginalPath, MAX_AGREEMENT_BYTES, agreementOriginalPath } from "@/lib/agreements/constants";
import { describeAgreementFile } from "@/lib/agreements/bytes";
import { can } from "@/server/auth/policy";
import { getAdmin } from "@/server/auth/session";
import { agreementUploadAllowed, commitAgreementFile } from "@/server/portal/agreements";
import { privateBlobToken } from "@/server/private-blob";
import { isRateLimited } from "@/server/rate-limit";
import { randomToken } from "@/server/security/crypto";
import { storageMode, STORAGE_MISSING, storeNewFile } from "@/server/portal/storage";

export const runtime = "nodejs";

function fail(message: string, status = 400) {
  return NextResponse.json({ ok: false, message }, { status });
}

/**
 * Staff upload a Representation Agreement PDF. With the private Blob store the
 * browser uploads directly. Local development posts the file here.
 */
export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const admin = await getAdmin();
  if (!admin || !can(admin.role, "manage_portals")) return fail("Not found.", 404);
  const { id: portalId } = await ctx.params;
  if (isRateLimited(`agreement-upload:${admin.id}`, { max: 30 })) return fail("Too many uploads in a short time. Wait a few minutes.", 429);

  const allowed = await agreementUploadAllowed(portalId);
  if (!allowed.ok) return fail(allowed.message, allowed.message.includes("not found") ? 404 : 409);

  const mode = storageMode();
  if (mode === "none") return fail(STORAGE_MISSING, 503);
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    if (mode !== "blob") return fail("Direct uploads are not available.", 400);
    let body: HandleUploadBody;
    try {
      body = (await request.json()) as HandleUploadBody;
    } catch {
      return fail("Invalid upload request.");
    }
    try {
      const result = await handleUpload({
        body,
        request,
        token: privateBlobToken(),
        onBeforeGenerateToken: async (pathname) => {
          if (!isAgreementOriginalPath(pathname, portalId)) throw new Error("That upload path is not allowed.");
          const check = await agreementUploadAllowed(portalId);
          if (!check.ok) throw new Error(check.message);
          return {
            allowedContentTypes: ["application/pdf"],
            maximumSizeInBytes: MAX_AGREEMENT_BYTES,
            addRandomSuffix: false,
            allowOverwrite: false,
            validUntil: Date.now() + 10 * 60 * 1000,
          };
        },
      });
      return NextResponse.json(result);
    } catch (error) {
      return fail(error instanceof Error ? error.message : "Upload failed.");
    }
  }

  if (!contentType.includes("multipart/form-data")) return fail("Unsupported upload.", 415);
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_AGREEMENT_BYTES + 64 * 1024) return fail("The PDF is larger than 10 MB.", 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("The upload was interrupted. Try again.");
  }
  const file = form.get("file");
  const title = form.get("title");
  if (!(file instanceof File)) return fail("Choose a PDF to upload.");
  if (file.size <= 0 || file.size > MAX_AGREEMENT_BYTES) return fail("The PDF must be between 1 byte and 10 MB.", 413);

  const bytes = Buffer.from(await file.arrayBuffer());
  const sniffed = describeAgreementFile(bytes);
  if (sniffed) return fail(sniffed);
  const pathname = agreementOriginalPath(portalId, randomToken(16));
  try {
    await storeNewFile(pathname, bytes, "application/pdf");
  } catch (error) {
    console.error("[agreement] upload store failed", error instanceof Error ? error.name : "error");
    return fail("The file could not be saved. Try again.", 500);
  }
  const result = await commitAgreementFile(portalId, admin, {
    pathname,
    filename: file.name,
    title: typeof title === "string" ? title : "",
  });
  if (!result.ok) return fail(result.message, result.message.includes("cannot be replaced") ? 409 : 400);
  return NextResponse.json({ ok: true, message: result.message });
}
