"use server";

import { redirect } from "next/navigation";

import { parseAgreementDraft } from "@/lib/signing/fields";
import { assertAdmin } from "@/server/auth/session";
import {
  createSigningRequest,
  extendSigningRequest,
  rotateSigningRequest,
  sendSigningRequest,
  updateSigningRequest,
  voidSigningRequest,
} from "@/server/signing/store";

function message(error: unknown): string {
  return error instanceof Error ? error.message : "The agreement could not be saved.";
}

export async function createAgreementAction(input: unknown): Promise<{ ok: false; message: string } | void> {
  const admin = await assertAdmin("manage_portals");
  const parsed = parseAgreementDraft(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  let id: string;
  try {
    id = await createSigningRequest(parsed.draft, admin);
  } catch (error) {
    return { ok: false, message: message(error) };
  }
  redirect(`/admin/agreements/${id}`);
}

export async function updateAgreementAction(id: string, input: unknown): Promise<{ ok: boolean; message: string }> {
  const admin = await assertAdmin("manage_portals");
  const parsed = parseAgreementDraft(input);
  if (!parsed.ok) return { ok: false, message: parsed.message };
  try {
    return await updateSigningRequest(id, parsed.draft, admin);
  } catch (error) {
    return { ok: false, message: message(error) };
  }
}

export async function sendAgreementAction(id: string) {
  const admin = await assertAdmin("manage_portals");
  return sendSigningRequest(id, admin);
}

export async function voidAgreementLinkAction(id: string) {
  const admin = await assertAdmin("manage_portals");
  return voidSigningRequest(id, admin);
}

export async function rotateAgreementLinkAction(id: string) {
  const admin = await assertAdmin("manage_portals");
  return rotateSigningRequest(id, admin);
}

export async function extendAgreementLinkAction(id: string) {
  const admin = await assertAdmin("manage_portals");
  return extendSigningRequest(id, admin);
}
