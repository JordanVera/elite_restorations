import { NextResponse, type NextRequest } from "next/server";

import { logActivity } from "@/server/activity";
import { getAdmin } from "@/server/auth/session";
import { databaseConfigured } from "@/server/db/client";
import { jobberClientSecret } from "@/server/jobber/config";
import { jobberGraphql } from "@/server/jobber/graphql";
import { OAUTH_COOKIE, readOAuthHandoff, statesMatch } from "@/server/jobber/oauth-state";
import { ACCOUNT_QUERY } from "@/server/jobber/queries";
import { JobberAccountMismatchError, readConnectionSummary } from "@/server/jobber/token-store";
import { exchangeJobberCode, isJobberTokenStoreError, saveJobberTokens } from "@/server/jobber/tokens";
import { safeLog } from "@/server/safe-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function page(title: string, body: string, status: number) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>${title}</title></head>
<body style="font-family: Georgia, serif; max-width: 36rem; margin: 4rem auto; padding: 0 1rem;">
  <h1>${title}</h1>
  <p>${body}</p>
</body>
</html>`;
  const response = new NextResponse(html, {
    status,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
  response.cookies.set({ name: OAUTH_COOKIE, value: "", path: "/api/jobber", maxAge: 0 });
  return response;
}

function toSettings(request: NextRequest, result: string) {
  const url = request.nextUrl.clone();
  url.pathname = "/admin/settings/integrations";
  url.search = `?jobber=${result}`;
  const response = NextResponse.redirect(url);
  response.cookies.set({ name: OAUTH_COOKIE, value: "", path: "/api/jobber", maxAge: 0 });
  return response;
}

export async function GET(request: NextRequest) {
  const secret = jobberClientSecret();
  if (!secret) return page("Jobber is not configured.", "The token exchange is missing its credentials.", 503);

  const admin = databaseConfigured() ? await getAdmin().catch(() => null) : null;

  const oauthError = request.nextUrl.searchParams.get("error");
  if (oauthError) {
    if (admin) return toSettings(request, "denied");
    return page("Jobber did not grant access.", "Start the connect link again while signed in to Jobber.", 400);
  }

  const code = request.nextUrl.searchParams.get("code") ?? "";
  const state = request.nextUrl.searchParams.get("state") ?? "";
  const cookie = request.cookies.get(OAUTH_COOKIE)?.value ?? "";
  const handoff = cookie ? readOAuthHandoff(cookie, secret) : null;
  if (!code || !handoff || !statesMatch(state, handoff.state)) {
    if (admin) return toSettings(request, "expired");
    return page("This connect link expired.", "Open the connect link again and approve access within 10 minutes.", 400);
  }

  let issued: Awaited<ReturnType<typeof exchangeJobberCode>>;
  try {
    issued = await exchangeJobberCode(code, handoff.verifier);
  } catch (error) {
    console.error("[jobber] connect failed", safeLog(error));
    if (admin) return toSettings(request, isJobberTokenStoreError(error) ? "store-error" : "exchange-error");
    const body = isJobberTokenStoreError(error)
      ? "Jobber approved the connection, but the website couldn't save it. Start the connect link again."
      : "The approval was received, but the token exchange failed. Start the connect link again.";
    return page("Jobber did not connect.", body, 502);
  }

  const existing = await readConnectionSummary().catch(() => null);
  let account: { id: string; name: string } | null = null;
  try {
    const data = await jobberGraphql<{ account: { id: string; name: string } | null }>(
      ACCOUNT_QUERY,
      {},
      { retries: 1, accessToken: issued.tokens.accessToken },
    );
    account = data.account;
  } catch (error) {
    console.error("[jobber] account lookup after connect failed", safeLog(error));
  }

  if (existing?.accountId && existing.status === "CONNECTED" && !account) {
    if (admin) return toSettings(request, "account-unverified");
    return page(
      "Jobber did not connect.",
      "Jobber approved access, but this site could not confirm which account it was. The connection already stored here was left as it is.",
      409,
    );
  }

  try {
    await saveJobberTokens(
      {
        accessToken: issued.tokens.accessToken,
        refreshToken: issued.tokens.refreshToken,
        expiresIn: Math.max(1, Math.round((issued.tokens.accessTokenExpiresAt - Date.now()) / 1000)),
      },
      {
        accountId: account?.id ?? null,
        accountName: account?.name ?? null,
        ...(issued.scope ? { scopes: issued.scope } : {}),
        confirmAccountChange: handoff.confirmAccountChange === true,
      },
    );
  } catch (error) {
    console.error("[jobber] saving the connection failed", safeLog(error));
    if (error instanceof JobberAccountMismatchError) {
      if (admin) return toSettings(request, "account-mismatch");
      return page(
        "Jobber account was not switched.",
        "This approval is for a different Jobber account than the one already connected. Sign in as an admin and confirm the switch before connecting.",
        409,
      );
    }
    if (admin) return toSettings(request, isJobberTokenStoreError(error) ? "store-error" : "exchange-error");
    return page("Jobber did not connect.", "The approval was received, but the connection could not be saved.", 502);
  }

  await logActivity({
    actorType: admin ? "ADMIN" : "SYSTEM",
    actorId: admin?.id ?? null,
    actorName: admin?.name ?? null,
    action: "jobber.connected",
    entityType: "JobberConnection",
    entityId: "jobber",
  }).catch(() => undefined);

  if (admin) return toSettings(request, "connected");
  return page("Jobber is connected.", "Estimate forms can now create a client and a request. You can close this tab.", 200);
}
