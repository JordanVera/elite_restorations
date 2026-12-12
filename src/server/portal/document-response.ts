import "server-only";

import { isDocumentMime } from "@/lib/portal/documents";
import { isPreviewableImage } from "@/lib/selections/uploads";
import { readFileStream } from "@/server/portal/storage";

/** Streams a private portal document. Inline is opt-in; the default is a download. */
export async function documentFileResponse(
  file: { blobPathname: string; mimeType: string; fileName: string; sizeBytes: number },
  inlineRequested: boolean,
): Promise<Response> {
  if (!isDocumentMime(file.mimeType)) return new Response("Not found", { status: 404 });
  const stream = await readFileStream(file.blobPathname);
  if (!stream) return new Response("Not found", { status: 404 });
  const inline = inlineRequested && (file.mimeType === "application/pdf" || isPreviewableImage(file.mimeType));
  const asciiName = file.fileName.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");
  const disposition = `${inline ? "inline" : "attachment"}; filename="${asciiName}"; filename*=UTF-8''${encodeURIComponent(file.fileName)}`;
  const headers: Record<string, string> = {
    "Content-Type": file.mimeType,
    "Content-Disposition": disposition,
    "Content-Length": String(file.sizeBytes),
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
  };
  if (file.mimeType !== "application/pdf") headers["Content-Security-Policy"] = "default-src 'none'; sandbox";
  return new Response(stream, { headers });
}

export function inlineRequested(request: Request): boolean {
  const value = new URL(request.url).searchParams.get("inline");
  return value === "1" || value === "true";
}
