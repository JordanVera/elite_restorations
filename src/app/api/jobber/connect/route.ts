import { NextResponse, type NextRequest } from "next/server";

import { databaseConfigured } from "@/server/db/client";
import { JOBBER_AUTHORIZE_URL, jobberClientId, jobberClientSecret, jobberRedirectUri } from "@/server/jobber/config";
import { codeChallenge, createOAuthHandoff, OAUTH_COOKIE, signOAuthHandoff } from "@/server/jobber/oauth-state";
import { getAdmin } from "@/server/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Starts Jobber OAuth. Only a signed-in admin can start it. The old
 * `?key=` link is not accepted.
 */
export async function GET(request: NextRequest) {
  const clientId = jobberClientId();
  const clientSecret = jobberClientSecret();
  if (!clientId || !clientSecret) {
    return NextResponse.json({ error: "Jobber connect is not configured." }, { status: 503 });
  }

  const admin = databaseConfigured() ? await getAdmin().catch(() => null) : null;
  if (!admin || admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Sign in as an admin to connect Jobber." }, { status: 401 });
  }

  const redirectUri = jobberRedirectUri();
  const callbackHost = new URL(redirectUri).host;
  if (request.nextUrl.host !== callbackHost) {
    return NextResponse.json(
      { error: `Open the connect link on https://${callbackHost} so Jobber can finish the callback.` },
      { status: 400 },
    );
  }

  const confirmAccountChange = request.nextUrl.searchParams.get("confirmAccount") === "1";
  const handoff = createOAuthHandoff(Date.now(), confirmAccountChange);
  const url = new URL(JOBBER_AUTHORIZE_URL);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", handoff.state);
  url.searchParams.set("code_challenge", codeChallenge(handoff.verifier));
  url.searchParams.set("code_challenge_method", "S256");

  const response = NextResponse.redirect(url);
  response.cookies.set({
    name: OAUTH_COOKIE,
    value: signOAuthHandoff(handoff, clientSecret),
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:" || process.env.VERCEL === "1",
    sameSite: "lax",
    path: "/api/jobber",
    maxAge: 600,
  });
  return response;
}
