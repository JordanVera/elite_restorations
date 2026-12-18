import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { portalCopyProblem } from "@/lib/copy-guards";
import { portalCopy } from "@/lib/selections/portal-copy";
import { portalAccessEmail } from "@/lib/selections/portal-mail";
import { site } from "@/lib/site";
import {
  PORTAL_CODE_MAX_ATTEMPTS,
  PORTAL_CODE_TTL_MS,
  PORTAL_CODES_PER_HOUR,
  PORTAL_LOOKUP_MAX_FAILURES,
  accessCodeMatches,
  accessCodePepper,
  attemptEmail,
  backoffRemainingMs,
  hashAccessCode,
  hashAccessLink,
  isAccessCode,
  isCustomerPortalToken,
  lookupAttemptState,
  matchingOpenPortals,
  newAccessCode,
  portalAccessRedirectTarget,
  portalBackoffMs,
  portalCodeKeys,
  portalLookupKeys,
  quoteFilter,
  verifyAttemptState,
  type PortalLookupCandidate,
} from "@/lib/selections/portal-access";

const banned =
  /\b(?:certified|authorized|preferred|partner|dealer|guarantee|guaranteed|endorsed|official|gratis)\b|\bfree estimate\b|\bfree consultation\b|\bmold\b|281[-.\s]?748[-.\s]?0227|\b77082\b|twilio|sendSms/i;

function candidate(overrides: Partial<PortalLookupCandidate> = {}): PortalLookupCandidate {
  return {
    id: "portal-a",
    status: "PUBLISHED",
    expiresAt: null,
    quoteNumber: "1042",
    clientEmail: "alex@example.com",
    ...overrides,
  };
}

const open = candidate();
const other = candidate({ id: "portal-b", quoteNumber: "1043", clientEmail: "sam@example.com" });

test("portal lookup codes last 10 to 15 minutes and are single-use sized", () => {
  assert.ok(PORTAL_CODE_TTL_MS >= 10 * 60 * 1000);
  assert.ok(PORTAL_CODE_TTL_MS <= 15 * 60 * 1000);
  assert.equal(PORTAL_CODE_TTL_MS, 12 * 60 * 1000);
  assert.equal(PORTAL_CODE_MAX_ATTEMPTS, 5);
  assert.equal(PORTAL_CODES_PER_HOUR, 5);
  assert.equal(PORTAL_LOOKUP_MAX_FAILURES, 5);
});

test("lookup lockout matches the staff login backoff and then releases", () => {
  assert.equal(portalBackoffMs(PORTAL_LOOKUP_MAX_FAILURES - 1), 0);
  assert.equal(portalBackoffMs(PORTAL_LOOKUP_MAX_FAILURES), 60_000);
  assert.equal(portalBackoffMs(PORTAL_LOOKUP_MAX_FAILURES + 1), 5 * 60_000);
  assert.equal(portalBackoffMs(PORTAL_LOOKUP_MAX_FAILURES + 20), 60 * 60_000);
  const latest = new Date("2026-06-01T12:00:00Z");
  assert.equal(backoffRemainingMs(5, latest, latest), 60_000);
  assert.equal(backoffRemainingMs(5, latest, new Date(latest.getTime() + 61_000)), 0);
  assert.equal(backoffRemainingMs(4, latest, latest), 0);
});

test("rate-limit keys bind IP to email and, when typed, the quote number", () => {
  const quote = quoteFilter(" Q-12 ");
  assert.deepEqual(portalLookupKeys("1.2.3.4", "alex@example.com", quote), [
    "portal:ip+email:1.2.3.4:alex@example.com",
    "portal:ip+quote:1.2.3.4:q-12",
  ]);
  assert.deepEqual(portalLookupKeys("9.9.9.9", "alex@example.com", quoteFilter("")), [
    "portal:ip+email:9.9.9.9:alex@example.com",
  ]);
  assert.notEqual(portalLookupKeys("1.2.3.4", "alex@example.com", quote)[0], portalCodeKeys("1.2.3.4", "alex@example.com", quote)[0]);
  assert.equal(attemptEmail("  Alex@Example.com "), "alex@example.com");
  assert.equal(attemptEmail(""), "blank");
  assert.equal(quoteFilter("   ").kind, "any");
  assert.equal(quoteFilter("x".repeat(41)).kind, "reject");
});

test("quote number alone never selects a portal, and a bad quote does not fall through to email-only", () => {
  const now = new Date("2026-06-01T15:00:00Z");
  assert.deepEqual(matchingOpenPortals([open, other], { email: "", quoteNumber: "1042" }, now), []);
  assert.deepEqual(matchingOpenPortals([open], { email: "   ", quoteNumber: "1042" }, now), []);
  assert.deepEqual(matchingOpenPortals([open], { email: "not-an-email", quoteNumber: "1042" }, now), []);
  assert.deepEqual(matchingOpenPortals([open], { email: "alex@example.com", quoteNumber: "x".repeat(41) }, now), []);
});

test("sequential quote guesses and cross-customer pairs do not match an open portal", () => {
  const now = new Date("2026-06-01T15:00:00Z");
  const rows = [open, other];
  for (let n = 1000; n <= 1041; n += 1) {
    assert.deepEqual(matchingOpenPortals(rows, { email: "alex@example.com", quoteNumber: String(n) }, now), []);
  }
  assert.deepEqual(matchingOpenPortals(rows, { email: "alex@example.com", quoteNumber: "1043" }, now), []);
  assert.deepEqual(matchingOpenPortals(rows, { email: "sam@example.com", quoteNumber: "1042" }, now), []);
  assert.deepEqual(matchingOpenPortals(rows, { email: "stranger@example.com", quoteNumber: "1042" }, now), []);
  assert.deepEqual(
    matchingOpenPortals([candidate({ clientEmail: null })], { email: "alex@example.com" }, now),
    [],
  );
});

test("only a published, unexpired portal for that email is selectable", () => {
  const now = new Date("2026-06-01T15:00:00Z");
  const expired = candidate({ id: "old", expiresAt: new Date("2020-01-15T12:00:00.000Z") });
  const draft = candidate({ id: "draft", status: "DRAFT", quoteNumber: "2000" });
  const revoked = candidate({ id: "revoked", status: "REVOKED", quoteNumber: "2001" });
  const second = candidate({ id: "newer", quoteNumber: "1044" });
  assert.deepEqual(
    matchingOpenPortals([expired, draft, revoked, open], { email: "Alex@Example.com", quoteNumber: "1042" }, now).map((row) => row.id),
    ["portal-a"],
  );
  assert.deepEqual(
    matchingOpenPortals([open, second, other], { email: "alex@example.com" }, now).map((row) => row.id),
    ["portal-a", "newer"],
  );
  assert.deepEqual(matchingOpenPortals([expired, draft, revoked], { email: "alex@example.com" }, now), []);
});

test("a hit and a miss share one confirmation, and a bad code shares one error", () => {
  const fields = { locale: "en" as const, email: "alex@example.com", quoteNumber: "1042" };
  const hit = lookupAttemptState({ status: "neutral" }, fields);
  const miss = lookupAttemptState({ status: "neutral" }, { ...fields, email: "sam@example.com", quoteNumber: "9999" });
  assert.equal(hit.message, miss.message);
  assert.equal(hit.phase, "code");
  assert.equal(hit.error, "");
  assert.match(hit.message, /check your email/i);
  assert.doesNotMatch(hit.message, /not found|no portal|unknown|invalid quote/i);
  assert.equal(JSON.stringify(hit).includes("token"), false);
  const wrong = verifyAttemptState({ status: "invalid" }, fields);
  const missing = verifyAttemptState({ status: "invalid" }, fields);
  assert.deepEqual(wrong, missing);
  assert.equal(wrong.message, hit.message);
  assert.equal("token" in wrong, false);
  const spanish = lookupAttemptState({ status: "neutral" }, { ...fields, locale: "es" });
  assert.notEqual(spanish.message, hit.message);
  assert.match(spanish.message, /correo/);
});

test("limited, invalid, and unknown links redirect to the same lookup page", () => {
  const base = "https://eliterestorations.com";
  const token = "A".repeat(43);
  const invalid = portalAccessRedirectTarget(base, { status: "invalid" }, "en");
  assert.equal(portalAccessRedirectTarget(base, { status: "limited" }, "en"), invalid);
  assert.equal(portalAccessRedirectTarget(base, { status: "unavailable" }, "en"), invalid);
  assert.equal(portalAccessRedirectTarget(`${base}/`, { status: "ok", token: "javascript:alert(1)", locale: "en" }, "en"), invalid);
  assert.equal(portalAccessRedirectTarget(base, { status: "ok", token, locale: "es" }, "en"), `${base}/portal/${token}?lang=es`);
  assert.equal(invalid.includes(token), false);
});

test("access codes are hashed, compared in constant form, and not stored as the digits", () => {
  const pepper = "test-pepper";
  const code = "012345";
  const hash = hashAccessCode(code, pepper);
  assert.equal(hash.includes(code), false);
  assert.notEqual(hash, hashAccessCode(code, "other-pepper"));
  assert.equal(accessCodeMatches(code, hash, pepper), true);
  assert.equal(accessCodeMatches("012346", hash, pepper), false);
  assert.equal(accessCodeMatches(code, "not-hex", pepper), false);
  assert.equal(isAccessCode(code), true);
  assert.equal(isAccessCode("12345"), false);
  assert.equal(isAccessCode("1234567"), false);
  const link = "b".repeat(43);
  assert.equal(isCustomerPortalToken(link), true);
  assert.notEqual(hashAccessLink(link), link);
  const generated = newAccessCode();
  assert.match(generated, /^\d{6}$/);
  assert.equal(accessCodePepper({ NODE_ENV: "test" }).length > 0, true);
});

test("the access email is English or Spanish, goes to Elite Restorations, and omits the long-lived portal token", () => {
  const portalToken = "c".repeat(43);
  const linkToken = "d".repeat(43);
  for (const locale of ["en", "es"] as const) {
    const message = portalAccessEmail(
      { code: "012345", linkUrl: `https://eliterestorations.com/portal/access/${linkToken}?lang=${locale}`, quoteNumber: "1042" },
      locale,
    );
    assert.equal(message.text.startsWith("Elite Restorations"), true);
    assert.equal(message.text.includes("Inc."), false);
    assert.equal(message.subject.includes("Inc."), false);
    assert.equal(message.text.includes(site.phone.display), true);
    assert.equal(message.text.includes("012345"), true);
    assert.equal(message.text.includes(`/portal/access/${linkToken}`), true);
    assert.equal(message.text.includes(`/portal/${portalToken}`), false);
    assert.equal(message.text.includes("77082"), false);
    assert.equal(banned.test(message.text), false, message.text);
    assert.equal(banned.test(message.subject), false, message.subject);
    assert.equal(portalCopyProblem(`${locale} portal`, message.text), null);
    assert.match(message.text, /12 minutes|12 minutos/);
    assert.doesNotMatch(message.text, /\bsms\b|twilio/i);
  }
  assert.match(portalCopy("en").lookupEmail.intro("1042"), /12 minutes/);
  assert.match(portalCopy("es").lookup.sent, /correo/);
});

test("the marketing footer links to /portal in English and Spanish, and the entry stays on the slim chrome", () => {
  const footer = readFileSync("src/components/site-footer.tsx", "utf8");
  assert.match(footer, /Material selections portal/);
  assert.match(footer, /Portal de selección de materiales/);
  assert.match(footer, /\/portal\?lang=es/);
  assert.match(footer, /'\/portal'/);
  assert.equal(footer.includes("77082"), false);
  const chrome = readFileSync("src/components/site-chrome.tsx", "utf8");
  assert.ok(chrome.includes("/^\\/(admin|portal|sign)(\\/|$)/"));
  const appPath = /^\/(admin|portal|sign)(\/|$)/;
  assert.equal(appPath.test("/portal"), true);
  assert.equal(appPath.test("/portal/access/token"), true);
  assert.equal(appPath.test("/contact"), false);
});

test("portal responses stay noindex, no-store, and framed by the existing security headers", () => {
  const config = readFileSync("next.config.ts", "utf8");
  const proxy = readFileSync("src/proxy.ts", "utf8");
  const robots = readFileSync("src/app/robots.ts", "utf8");
  const page = readFileSync("src/app/portal/page.tsx", "utf8");
  assert.match(config, /source: '\/portal'/);
  assert.match(config, /frame-ancestors 'none'/);
  assert.match(config, /Strict-Transport-Security/);
  assert.match(config, /Content-Security-Policy/);
  assert.match(proxy, /isUnder\(pathname, '\/portal'\)/);
  assert.match(proxy, /private, no-store/);
  assert.match(proxy, /noindex, nofollow/);
  assert.match(robots, /'\/portal'/);
  assert.match(page, /index: false/);
  assert.match(readFileSync("src/app/portal/layout.tsx", "utf8"), /index: false/);
  assert.equal(page.includes("77082"), false);
  assert.equal(page.includes("Inc."), false);
  const notify = readFileSync("src/server/portal/notify.ts", "utf8");
  const access = readFileSync("src/server/portal/access.ts", "utf8");
  assert.match(notify, /function schedulePortalAccessEmail[\s\S]*deliverPortalEmail/);
  assert.doesNotMatch(`${notify}\n${access}`, /twilio|sendSms|sns\.publish/i);
});
