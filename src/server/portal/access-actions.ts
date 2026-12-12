"use server";

import { redirect } from "next/navigation";

import {
  isCustomerPortalToken,
  lookupAttemptState,
  verifyAttemptState,
  type PortalLookupFormState,
} from "@/lib/selections/portal-access";
import { parsePortalLocale } from "@/lib/selections/portal-copy";
import { requestMeta } from "@/server/auth/session";
import { requestPortalAccess, verifyPortalAccessCode } from "@/server/portal/access";

export async function portalLookupAction(previous: PortalLookupFormState, formData: FormData): Promise<PortalLookupFormState> {
  const locale = parsePortalLocale(String(formData.get("lang") ?? previous.locale));
  const email = String(formData.get("email") ?? "").slice(0, 254);
  const quoteNumber = String(formData.get("quoteNumber") ?? "").slice(0, 40);
  const fields = { locale, email, quoteNumber };
  const { ip } = await requestMeta();

  if (String(formData.get("step") ?? "lookup") === "code") {
    const code = String(formData.get("code") ?? "").trim().slice(0, 12);
    const result = await verifyPortalAccessCode({ email, quoteNumber, code, locale }, { ip });
    if (result.status === "ok" && isCustomerPortalToken(result.token)) {
      redirect(`/portal/${result.token}?lang=${locale}`);
    }
    if (result.status === "ok") return verifyAttemptState({ status: "invalid" }, fields);
    return verifyAttemptState(result, fields);
  }

  const result = await requestPortalAccess({ email, quoteNumber, locale }, { ip });
  return lookupAttemptState(result, fields);
}
