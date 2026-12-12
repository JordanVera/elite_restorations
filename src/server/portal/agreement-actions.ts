"use server";

import { assertAdmin } from "@/server/auth/session";
import { isAgreementOriginalPath } from "@/lib/agreements/constants";
import { commitAgreementFile, voidPendingAgreement } from "@/server/portal/agreements";

export type AgreementActionResult = { ok: boolean; message: string };

export async function registerAgreementAction(
  portalId: string,
  pathname: string,
  filename: string,
  title: string,
): Promise<AgreementActionResult> {
  const admin = await assertAdmin("manage_portals");
  if (!isAgreementOriginalPath(String(pathname), portalId)) return { ok: false, message: "That upload does not belong to this portal." };
  return commitAgreementFile(portalId, admin, { pathname: String(pathname), filename: String(filename), title: String(title) });
}

export async function voidAgreementAction(portalId: string): Promise<AgreementActionResult> {
  const admin = await assertAdmin("manage_portals");
  return voidPendingAgreement(portalId, admin);
}
