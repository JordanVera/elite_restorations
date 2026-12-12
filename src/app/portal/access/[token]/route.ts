import { NextResponse, type NextRequest } from "next/server";

import { portalAccessRedirectTarget } from "@/lib/selections/portal-access";
import { parsePortalLocale } from "@/lib/selections/portal-copy";
import { consumePortalAccessLink } from "@/server/portal/access";
import { portalBaseUrl } from "@/server/portal/tokens";

export const dynamic = "force-dynamic";

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (forwarded || request.headers.get("x-real-ip") || "unknown").slice(0, 64);
}

/** One-time email link. Every failure lands on the same lookup page. */
export async function GET(request: NextRequest, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  const locale = parsePortalLocale(request.nextUrl.searchParams.get("lang"));
  const result = await consumePortalAccessLink(token, { ip: clientIp(request) });
  const target = portalAccessRedirectTarget(await portalBaseUrl(), result, locale);
  const response = NextResponse.redirect(target, 303);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}
