import { site } from "@/lib/site";
import { portalCopy, type PortalLocale } from "@/lib/selections/portal-copy";

/** Display name on portal notification mail. Never "Inc." */
export const PORTAL_MAIL_BRAND = "Elite Restorations";

export type PortalStaffMailbox = { to: string; cc?: string; bcc?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

function distinct(value: string | undefined, ...already: Array<string | undefined>): string | undefined {
  const next = value?.trim();
  if (!next || !EMAIL.test(next)) return undefined;
  if (already.some((item) => item && item.toLowerCase() === next.toLowerCase())) return undefined;
  return next;
}

/**
 * Staff inbox for portal alerts. Same addresses as the contact form:
 * INQUIRY_EMAIL_TO, or admin@eliterestorations.com when that is unset,
 * plus CC and BCC when those are set to a different mailbox.
 */
export function portalStaffMailbox(
  env: Record<string, string | undefined>,
  fallback = site.email,
): PortalStaffMailbox {
  const to = distinct(env.INQUIRY_EMAIL_TO) ?? fallback;
  const cc = distinct(env.INQUIRY_EMAIL_CC, to);
  const bcc = distinct(env.INQUIRY_EMAIL_BCC, to, cc);
  return { to, ...(cc ? { cc } : {}), ...(bcc ? { bcc } : {}) };
}

/** A single customer address from Jobber. Blank or malformed addresses are skipped. */
export function customerNotifyAddress(value: string | null | undefined): string | null {
  const email = value?.trim() ?? "";
  if (email.length > 254 || !EMAIL.test(email)) return null;
  return email;
}

/** Quote title when Jobber has one, otherwise the portal title, plus the quote number. */
export function portalJobLabel(quoteTitle: string | null | undefined, portalTitle: string, quoteNumber: string): string {
  const name = oneLine(quoteTitle?.trim() || portalTitle.trim() || "your project");
  const number = oneLine(quoteNumber);
  return number ? `${name} (Quote #${number})` : name;
}

export function portalFromHeader(smtpUser: string): string {
  const user = smtpUser.replace(/[\r\n"<>]/g, "").trim();
  return `"${PORTAL_MAIL_BRAND}" <${user}>`;
}

export type PortalMessage = { subject: string; text: string };

function subjectLine(text: string): string {
  const line = oneLine(text);
  return line.length > 180 ? `${line.slice(0, 177)}...` : line;
}

export function staffSubmissionEmail(input: {
  customerName: string;
  selectionTitle: string;
  job: string;
  adminUrl: string;
}): PortalMessage {
  const customer = oneLine(input.customerName) || "A customer";
  const selection = oneLine(input.selectionTitle) || "a material selection";
  const job = oneLine(input.job) || "a project";
  return {
    subject: subjectLine(`Material selection submitted — ${job}`),
    text: [
      PORTAL_MAIL_BRAND,
      "",
      `${customer} submitted "${selection}" for ${job}.`,
      "",
      "Review it:",
      input.adminUrl.trim(),
    ].join("\n"),
  };
}

export function customerChangesEmail(
  input: {
    customerName: string;
    selectionTitle: string;
    job: string;
    feedback: string;
    portalUrl: string;
  },
  locale: PortalLocale = "en",
): PortalMessage {
  const copy = portalCopy(locale).email;
  const customer = oneLine(input.customerName);
  const selection = oneLine(input.selectionTitle) || (locale === "es" ? "una selección de materiales" : "a material selection");
  const job = oneLine(input.job) || (locale === "es" ? "su proyecto" : "your project");
  const feedback = input.feedback.trim();
  return {
    subject: subjectLine(copy.subject(job)),
    text: [
      PORTAL_MAIL_BRAND,
      "",
      customer ? copy.greeting(customer) : copy.greetingPlain,
      "",
      copy.update(selection, job),
      "",
      feedback,
      "",
      copy.open,
      input.portalUrl.trim(),
    ].join("\n"),
  };
}

/** Code and one-time link for the lookup page. The long-lived portal token stays out of this email. */
export function portalAccessEmail(
  input: { code: string; linkUrl: string; quoteNumber: string },
  locale: PortalLocale = "en",
): PortalMessage {
  const copy = portalCopy(locale).lookupEmail;
  const quote = oneLine(input.quoteNumber) || (locale === "es" ? "su proyecto" : "your project");
  const code = oneLine(input.code);
  const link = input.linkUrl.trim();
  return {
    subject: subjectLine(copy.subject(quote)),
    text: [
      PORTAL_MAIL_BRAND,
      "",
      copy.intro(quote),
      "",
      copy.codeLine(code),
      "",
      copy.linkIntro,
      link,
      "",
      copy.ignore,
      "",
      site.phone.display,
    ].join("\n"),
  };
}

/** Mail failures are logged and swallowed so a submit or review still succeeds. */
export async function guardPortalNotify(task: () => Promise<void>, log: (message: string) => void = console.error): Promise<void> {
  try {
    await task();
  } catch (error) {
    const detail = error instanceof Error ? error.message : "unknown";
    log(`[portal-mail] notification failed: ${detail}`);
  }
}
