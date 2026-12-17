import { NextResponse } from "next/server";

import { can } from "@/server/auth/policy";
import { getAdmin } from "@/server/auth/session";
import { isRateLimited } from "@/server/rate-limit";
import { countersignAgreement } from "@/server/signing/countersign";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 1_500_000;

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const admin = await getAdmin();
  if (!admin || !can(admin.role, "manage_portals")) return NextResponse.json({ ok: false, message: "Not found." }, { status: 404 });
  if (isRateLimited(`signing-countersign:${admin.id}`, { max: 8 })) {
    return NextResponse.json({ ok: false, message: "Too many attempts. Wait a few minutes." }, { status: 429 });
  }
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return NextResponse.json({ ok: false, message: "The signature image is too large." }, { status: 413 });
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "The signature could not be read." }, { status: 400 });
  }
  const { id } = await ctx.params;
  const result = await countersignAgreement(id, admin, body);
  return NextResponse.json(result, { status: result.ok ? 200 : 400 });
}
