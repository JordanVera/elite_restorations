import { NextResponse } from "next/server";

import { can } from "@/server/auth/policy";
import { getAdmin } from "@/server/auth/session";
import { isRateLimited } from "@/server/rate-limit";
import { searchSigningQuotes } from "@/server/signing/store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const admin = await getAdmin();
  if (!admin || !can(admin.role, "manage_portals")) return NextResponse.json([], { status: 404 });
  if (isRateLimited(`signing-quotes:${admin.id}`, { max: 60 })) return NextResponse.json([], { status: 429 });
  const q = new URL(request.url).searchParams.get("q") ?? "";
  const rows = await searchSigningQuotes(q);
  return NextResponse.json(rows);
}
