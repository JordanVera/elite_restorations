import { NextResponse } from "next/server";

import type { AgreementSignError } from "@/lib/agreements/copy";
import { signPortalAgreement } from "@/server/portal/agreements";
import { clientIp } from "@/server/trpc/init";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 1_500_000;

/** Records an electronic signature. Does not send email or SMS. */
export async function POST(request: Request, ctx: { params: Promise<{ token: string }> }) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "signature" satisfies AgreementSignError }, { status: 413 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "generic" satisfies AgreementSignError }, { status: 400 });
  }
  const { token } = await ctx.params;
  const outcome = await signPortalAgreement(token, body, {
    ip: clientIp(request),
    userAgent: request.headers.get("user-agent") ?? "unknown",
  });
  if (outcome.status === 200) {
    return NextResponse.json({
      ok: true,
      agreementId: outcome.agreementId,
      signedAt: outcome.signedAt,
      signedSha256: outcome.signedSha256,
    });
  }
  return NextResponse.json({ ok: false, error: outcome.error satisfies AgreementSignError }, { status: outcome.status });
}
