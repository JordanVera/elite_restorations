import { NextResponse } from "next/server";

import type { SigningErrorCode } from "@/lib/signing/copy";
import { signCustomerAgreement } from "@/server/signing/customer";
import { clientIp } from "@/server/trpc/init";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 2_500_000;

export async function POST(request: Request, ctx: { params: Promise<{ token: string }> }) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "signature" satisfies SigningErrorCode }, { status: 413 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "generic" satisfies SigningErrorCode }, { status: 400 });
  }
  const { token } = await ctx.params;
  const outcome = await signCustomerAgreement(token, body, {
    ip: clientIp(request),
    userAgent: request.headers.get("user-agent") ?? "unknown",
  });
  if (outcome.status === 200) {
    return NextResponse.json({ ok: true, signedAt: outcome.signedAt, signedSha256: outcome.signedSha256 });
  }
  const error: SigningErrorCode = outcome.error ?? "generic";
  return NextResponse.json({ ok: false, error }, { status: outcome.status });
}
