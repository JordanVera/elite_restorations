import { createHash, createHmac, randomInt, timingSafeEqual } from "node:crypto";

import { portalAccess } from "@/lib/selections/access";
import { customerNotifyAddress } from "@/lib/selections/portal-mail";
import { portalCopy, type PortalLocale } from "@/lib/selections/portal-copy";

/** Inside the 10–15 minute window the customer is told about in the email. */
export const PORTAL_CODE_TTL_MS = 12 * 60 * 1000;
export const PORTAL_LOOKUP_WINDOW_MS = 15 * 60 * 1000;
export const PORTAL_LOOKUP_MAX_FAILURES = 5;
/** Wrong 6-digit entries before that code is burned. */
export const PORTAL_CODE_MAX_ATTEMPTS = 5;
/** Caps how many codes one inbox can be sent per hour. */
export const PORTAL_CODES_PER_HOUR = 5;
export const PORTAL_CODE_HOUR_MS = 60 * 60 * 1000;

const BACKOFF_MS = [60_000, 5 * 60_000, 15 * 60_000, 30 * 60_000, 60 * 60_000] as const;
const PORTAL_TOKEN = /^[A-Za-z0-9_-]{43}$/;

export type PortalLookupStatus = "DRAFT" | "PUBLISHED" | "REVOKED";

export type PortalLookupCandidate = {
  id: string;
  status: PortalLookupStatus;
  expiresAt: Date | null;
  quoteNumber: string;
  clientEmail: string | null;
};

export type QuoteFilter = { kind: "any" } | { kind: "exact"; quote: string } | { kind: "reject" };

export type PortalLookupResult =
  | { status: "neutral" }
  | { status: "limited"; waitMs: number }
  | { status: "invalid-input" }
  | { status: "unavailable" };

export type PortalVerifyResult =
  | { status: "ok"; token: string; locale: PortalLocale }
  | { status: "invalid" }
  | { status: "limited"; waitMs: number }
  | { status: "unavailable" };

export type PortalLookupFormState = {
  phase: "form" | "code";
  locale: PortalLocale;
  email: string;
  quoteNumber: string;
  message: string;
  error: string;
};

/** Same schedule as staff login lockout: 1, 5, 15, 30, then 60 minutes. */
export function portalBackoffMs(recentFailures: number, max = PORTAL_LOOKUP_MAX_FAILURES): number {
  if (recentFailures < max) return 0;
  const index = Math.min(recentFailures - max, BACKOFF_MS.length - 1);
  return BACKOFF_MS[index];
}

/** Remaining wait from the latest failure. Zero means the next attempt is allowed. */
export function backoffRemainingMs(recentFailures: number, latestFailureAt: Date | null, now: Date): number {
  const backoff = portalBackoffMs(recentFailures);
  if (backoff <= 0 || !latestFailureAt) return 0;
  return Math.max(0, backoff - (now.getTime() - latestFailureAt.getTime()));
}

export function normalizeLookupEmail(value: string | null | undefined): string | null {
  const email = customerNotifyAddress(value);
  if (!email) return null;
  return email.toLowerCase();
}

/** Empty means "no quote typed". Too long or full of control characters is rejected. */
export function normalizeQuoteNumber(value: string | null | undefined): string | null {
  const quote = (value ?? "").replace(/[\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim();
  if (!quote || quote.length > 40) return null;
  return quote;
}

export function quoteFilter(value: string | null | undefined): QuoteFilter {
  if (value == null || value.trim() === "") return { kind: "any" };
  const quote = normalizeQuoteNumber(value);
  if (!quote) return { kind: "reject" };
  return { kind: "exact", quote };
}

/** Bucket key for a typed email, including garbage, so junk still shares a lockout. */
export function attemptEmail(value: string): string {
  const normalized = normalizeLookupEmail(value);
  if (normalized) return normalized;
  const raw = value.trim().toLowerCase().replace(/[\u0000-\u001f]/g, "").slice(0, 254);
  return raw || "blank";
}

export function portalLookupKeys(ip: string, email: string, quote: QuoteFilter): string[] {
  const keys = [`portal:ip+email:${ip}:${email}`];
  if (quote.kind === "exact") keys.push(`portal:ip+quote:${ip}:${quote.quote.toLowerCase()}`);
  return keys;
}

export function portalCodeKeys(ip: string, email: string, quote: QuoteFilter): string[] {
  const keys = [`portal-code:ip+email:${ip}:${email}`];
  if (quote.kind === "exact") keys.push(`portal-code:ip+quote:${ip}:${quote.quote.toLowerCase()}`);
  return keys;
}

export function portalLinkKeys(ip: string): string[] {
  return [`portal-link:ip:${ip}`];
}

export function newAccessCode(): string {
  return randomInt(0, 1_000_000).toString().padStart(6, "0");
}

export function isAccessCode(value: string): boolean {
  return /^\d{6}$/.test(value);
}

export function isCustomerPortalToken(token: string): boolean {
  return PORTAL_TOKEN.test(token);
}

export function accessCodePepper(env: Record<string, string | undefined> = process.env): string {
  const key = env.APP_ENCRYPTION_KEY?.trim();
  if (key) return key;
  if (env.NODE_ENV === "production") throw new Error("APP_ENCRYPTION_KEY missing");
  return "portal-access-dev";
}

/** HMAC so a dump of the table is not a rainbow table of 000000–999999. */
export function hashAccessCode(code: string, pepper: string): string {
  return createHmac("sha256", pepper).update(code.normalize("NFKC")).digest("hex");
}

export function hashAccessLink(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function accessCodeMatches(code: string, codeHash: string, pepper: string): boolean {
  const actual = Buffer.from(hashAccessCode(code, pepper), "hex");
  const expected = Buffer.from(codeHash, "hex");
  if (actual.length === 0 || actual.length !== expected.length) return false;
  return timingSafeEqual(actual, expected);
}

/**
 * Published, unexpired, non-revoked portals whose Jobber client email matches.
 * Quote number alone never matches: an empty email returns nothing.
 * A quote that was typed but cannot be normalized matches nothing, so it does
 * not fall through to every portal on that email.
 */
export function matchingOpenPortals(
  candidates: PortalLookupCandidate[],
  input: { email: string; quoteNumber?: string | null },
  now = new Date(),
): PortalLookupCandidate[] {
  const email = normalizeLookupEmail(input.email);
  if (!email) return [];
  const quote = quoteFilter(input.quoteNumber);
  if (quote.kind === "reject") return [];
  return candidates.filter((candidate) => {
    if (portalAccess(candidate, now) !== "open") return false;
    const onFile = normalizeLookupEmail(candidate.clientEmail);
    if (!onFile || onFile !== email) return false;
    if (quote.kind === "exact") {
      const candidateQuote = normalizeQuoteNumber(candidate.quoteNumber);
      if (!candidateQuote || candidateQuote.toLowerCase() !== quote.quote.toLowerCase()) return false;
    }
    return true;
  });
}

export function lookupAttemptState(
  result: PortalLookupResult,
  fields: { locale: PortalLocale; email: string; quoteNumber: string },
): PortalLookupFormState {
  const copy = portalCopy(fields.locale).lookup;
  if (result.status === "neutral") {
    return { phase: "code", locale: fields.locale, email: fields.email, quoteNumber: fields.quoteNumber, message: copy.sent, error: "" };
  }
  if (result.status === "limited") {
    const minutes = Math.max(1, Math.ceil(result.waitMs / 60_000));
    return { phase: "form", locale: fields.locale, email: fields.email, quoteNumber: fields.quoteNumber, message: "", error: copy.wait(minutes) };
  }
  if (result.status === "invalid-input") {
    return { phase: "form", locale: fields.locale, email: fields.email, quoteNumber: fields.quoteNumber, message: "", error: copy.emailInvalid };
  }
  return { phase: "form", locale: fields.locale, email: fields.email, quoteNumber: fields.quoteNumber, message: "", error: copy.unavailable };
}

export function verifyAttemptState(
  result: Exclude<PortalVerifyResult, { status: "ok" }>,
  fields: { locale: PortalLocale; email: string; quoteNumber: string },
): PortalLookupFormState {
  const copy = portalCopy(fields.locale).lookup;
  const error =
    result.status === "limited"
      ? copy.wait(Math.max(1, Math.ceil(result.waitMs / 60_000)))
      : result.status === "unavailable"
        ? copy.unavailable
        : copy.codeInvalid;
  return {
    phase: "code",
    locale: fields.locale,
    email: fields.email,
    quoteNumber: fields.quoteNumber,
    message: copy.sent,
    error,
  };
}

/** Only a real portal token becomes a portal URL. Every other result shares one page. */
export function portalAccessRedirectTarget(
  baseUrl: string,
  result: { status: "ok"; token: string; locale: PortalLocale } | { status: string },
  fallbackLocale: PortalLocale,
): string {
  const base = baseUrl.replace(/\/+$/, "");
  if (result.status === "ok" && "token" in result && isCustomerPortalToken(result.token)) {
    const locale = result.locale === "es" ? "es" : "en";
    return `${base}/portal/${result.token}?lang=${locale}`;
  }
  const locale = fallbackLocale === "es" ? "es" : "en";
  return `${base}/portal?lang=${locale}&link=invalid`;
}
