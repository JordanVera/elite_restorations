import { NextResponse } from "next/server";

import { resolvePortal } from "@/server/portal/customer";
import { listCustomerDocuments } from "@/server/portal/documents";

export const runtime = "nodejs";

/** Customer-visible documents only. Internal notes and blob paths are not included. */
export async function GET(_request: Request, ctx: RouteContext<"/api/portal/[token]/documents">) {
  const { token } = await ctx.params;
  const resolved = await resolvePortal(token);
  if (resolved.access !== "open") return new Response("Not found", { status: 404 });
  const documents = await listCustomerDocuments(resolved.portal.id);
  return NextResponse.json(
    { ok: true, documents },
    { headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } },
  );
}
