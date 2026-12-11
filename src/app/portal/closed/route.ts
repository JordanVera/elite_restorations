import { NextResponse, type NextRequest } from "next/server";

import { closedReasonFromQuery, portalClosedDocument } from "@/lib/selections/portal-closed-html";
import { parsePortalLocale } from "@/lib/selections/portal-copy";

export const dynamic = "force-dynamic";

/** Status page for a portal link the proxy already decided is closed. */
export function GET(request: NextRequest) {
  const reason = closedReasonFromQuery(request.nextUrl.searchParams.get("reason"));
  const locale = parsePortalLocale(request.nextUrl.searchParams.get("lang"));
  const document = portalClosedDocument(reason, locale);
  return new NextResponse(document.html, {
    status: document.status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, nofollow",
      "referrer-policy": "no-referrer",
    },
  });
}
