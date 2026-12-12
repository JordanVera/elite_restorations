import "server-only";

import { portalAccess } from "@/lib/selections/access";
import { portalExpiryStoredLowerBound } from "@/lib/selections/expiry";
import {
  PORTAL_CODE_HOUR_MS,
  PORTAL_CODE_MAX_ATTEMPTS,
  PORTAL_CODE_TTL_MS,
  PORTAL_CODES_PER_HOUR,
  PORTAL_LOOKUP_WINDOW_MS,
  accessCodeMatches,
  accessCodePepper,
  attemptEmail,
  backoffRemainingMs,
  hashAccessCode,
  hashAccessLink,
  isAccessCode,
  isCustomerPortalToken,
  matchingOpenPortals,
  newAccessCode,
  normalizeLookupEmail,
  portalBackoffMs,
  portalCodeKeys,
  portalLinkKeys,
  portalLookupKeys,
  quoteFilter,
  type PortalLookupCandidate,
  type PortalLookupResult,
  type PortalVerifyResult,
  type QuoteFilter,
} from "@/lib/selections/portal-access";
import { portalAccessEmail } from "@/lib/selections/portal-mail";
import { parsePortalLocale } from "@/lib/selections/portal-copy";
import { logActivity } from "@/server/activity";
import { databaseConfigured, db } from "@/server/db/client";
import { schedulePortalAccessEmail } from "@/server/portal/notify";
import { randomToken } from "@/server/security/crypto";
import { portalBaseUrl, revealPortalToken } from "@/server/portal/tokens";

type Tx = Parameters<Parameters<ReturnType<typeof db>["$transaction"]>[0]>[0];

type LoadedPortal = PortalLookupCandidate & {
  locale: string;
  clientName: string;
  tokenEncrypted?: string;
};

export type PortalAccessDeps = {
  now?: Date;
  ip?: string;
  pepper?: string;
  baseUrl?: string;
  /** Tests pass this so no mail transport runs. Production leaves it unset. */
  send?: (message: { to: string; subject: string; text: string }) => Promise<void>;
};

type IssuedMail = {
  to: string;
  subject: string;
  text: string;
  portalId: string;
  clientName: string;
  quoteNumber: string;
};

function clientIp(ip: string | undefined): string {
  const value = (ip ?? "unknown").replace(/[\u0000-\u001f]/g, "").trim().slice(0, 64);
  return value || "unknown";
}

async function lockAll(tx: Tx, ids: string[]): Promise<void> {
  for (const id of [...ids].sort()) {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${id}), 0)`;
  }
}

async function lockoutRemaining(tx: Tx, keys: string[], now: Date): Promise<number> {
  const since = new Date(now.getTime() - PORTAL_LOOKUP_WINDOW_MS);
  let wait = 0;
  for (const key of keys) {
    const where = { key, success: false as const, createdAt: { gte: since } };
    const failures = await tx.portalLookupAttempt.count({ where });
    if (portalBackoffMs(failures) <= 0) continue;
    const latest = await tx.portalLookupAttempt.findFirst({
      where,
      orderBy: { createdAt: "desc" },
      select: { createdAt: true },
    });
    wait = Math.max(wait, backoffRemainingMs(failures, latest?.createdAt ?? null, now));
  }
  return wait;
}

async function recordAttempts(tx: Tx, keys: string[], success: boolean, now: Date): Promise<void> {
  if (keys.length === 0) return;
  await tx.portalLookupAttempt.createMany({
    data: keys.map((key) => ({ key, success, createdAt: now })),
  });
}

async function loadOpenCandidates(
  tx: Tx,
  email: string,
  quote: QuoteFilter,
  now: Date,
): Promise<LoadedPortal[]> {
  if (quote.kind === "reject") return [];
  const lower = portalExpiryStoredLowerBound(now);
  const rows = await tx.customerPortal.findMany({
    where: {
      status: "PUBLISHED",
      OR: [{ expiresAt: null }, { expiresAt: { gte: lower } }],
      quote: {
        client: { email: { equals: email, mode: "insensitive" } },
        ...(quote.kind === "exact" ? { quoteNumber: { equals: quote.quote, mode: "insensitive" } } : {}),
      },
    },
    orderBy: [{ publishedAt: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
    take: 50,
    select: {
      id: true,
      status: true,
      expiresAt: true,
      locale: true,
      tokenEncrypted: true,
      quote: { select: { quoteNumber: true, client: { select: { name: true, email: true } } } },
    },
  });
  const loaded: LoadedPortal[] = rows.map((row) => ({
    id: row.id,
    status: row.status,
    expiresAt: row.expiresAt,
    quoteNumber: row.quote.quoteNumber,
    clientEmail: row.quote.client.email,
    locale: row.locale,
    clientName: row.quote.client.name,
    tokenEncrypted: row.tokenEncrypted,
  }));
  const allowed = new Set(
    matchingOpenPortals(loaded, { email, quoteNumber: quote.kind === "exact" ? quote.quote : "" }, now).map((item) => item.id),
  );
  return loaded.filter((item) => allowed.has(item.id));
}

async function handoff(mail: IssuedMail, deps: PortalAccessDeps): Promise<void> {
  const message = { to: mail.to, subject: mail.subject, text: mail.text };
  try {
    if (deps.send) await deps.send(message);
    else schedulePortalAccessEmail(message);
  } catch (error) {
    console.error("[portal-access] mail failed", error instanceof Error ? error.name : "error");
  }
  await logActivity({
    actorType: "CUSTOMER",
    actorName: mail.clientName.slice(0, 120),
    action: "portal.access_code_issued",
    entityType: "CustomerPortal",
    entityId: mail.portalId,
    portalId: mail.portalId,
    metadata: { quoteNumber: mail.quoteNumber },
  }).catch(() => undefined);
}

/**
 * Quote number plus email, or email alone. The return value does not say
 * whether anything matched. A code is emailed only to the Jobber address.
 */
export async function requestPortalAccess(
  input: { email: string; quoteNumber?: string | null; locale?: string | null },
  deps: PortalAccessDeps = {},
): Promise<PortalLookupResult> {
  if (!databaseConfigured()) return { status: "unavailable" };
  const now = deps.now ?? new Date();
  const ip = clientIp(deps.ip);
  const locale = parsePortalLocale(input.locale);
  const emailRaw = input.email ?? "";
  const quote = quoteFilter(input.quoteNumber);
  const bucket = attemptEmail(emailRaw);
  const keys = portalLookupKeys(ip, bucket, quote);
  const normalized = normalizeLookupEmail(emailRaw);

  try {
    const outcome = await db().$transaction(
      async (tx) => {
        await lockAll(tx, [`portal-email:${bucket}`, ...keys.map((key) => `lock:${key}`)]);
        const waitMs = await lockoutRemaining(tx, keys, now);
        if (waitMs > 0) return { result: { status: "limited" as const, waitMs }, mail: null };

        if (!normalized) {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid-input" as const }, mail: null };
        }

        const matches = await loadOpenCandidates(tx, normalized, quote, now);
        const chosen = matches[0];
        if (!chosen) {
          hashAccessCode(newAccessCode(), deps.pepper ?? accessCodePepper());
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "neutral" as const }, mail: null };
        }

        const sinceHour = new Date(now.getTime() - PORTAL_CODE_HOUR_MS);
        const recentCodes = await tx.portalAccessCode.count({
          where: {
            createdAt: { gte: sinceHour },
            portal: { quote: { client: { email: { equals: normalized, mode: "insensitive" } } } },
          },
        });
        if (recentCodes >= PORTAL_CODES_PER_HOUR) {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "neutral" as const }, mail: null };
        }

        await tx.portalAccessCode.updateMany({
          where: { portalId: chosen.id, usedAt: null },
          data: { usedAt: now },
        });
        const code = newAccessCode();
        const linkToken = randomToken(32);
        const pepper = deps.pepper ?? accessCodePepper();
        await tx.portalAccessCode.create({
          data: {
            portalId: chosen.id,
            codeHash: hashAccessCode(code, pepper),
            linkTokenHash: hashAccessLink(linkToken),
            expiresAt: new Date(now.getTime() + PORTAL_CODE_TTL_MS),
            attempts: 0,
            createdAt: now,
          },
        });
        await recordAttempts(tx, keys, true, now);
        const base = (deps.baseUrl ?? (await portalBaseUrl())).replace(/\/+$/, "");
        const message = portalAccessEmail(
          {
            code,
            linkUrl: `${base}/portal/access/${linkToken}?lang=${locale}`,
            quoteNumber: chosen.quoteNumber,
          },
          locale,
        );
        return {
          result: { status: "neutral" as const },
          mail: {
            to: normalized,
            subject: message.subject,
            text: message.text,
            portalId: chosen.id,
            clientName: chosen.clientName,
            quoteNumber: chosen.quoteNumber,
          },
        };
      },
      { timeout: 15_000, maxWait: 5_000 },
    );
    if (outcome.mail) await handoff(outcome.mail, deps);
    return outcome.result;
  } catch (error) {
    console.error("[portal-access] lookup failed", error instanceof Error ? error.name : "error");
    return { status: "unavailable" };
  }
}

/** Check a 6-digit code for the same email (and quote, when one was typed). */
export async function verifyPortalAccessCode(
  input: { email: string; quoteNumber?: string | null; code: string; locale?: string | null },
  deps: PortalAccessDeps = {},
): Promise<PortalVerifyResult> {
  if (!databaseConfigured()) return { status: "unavailable" };
  const now = deps.now ?? new Date();
  const ip = clientIp(deps.ip);
  const quote = quoteFilter(input.quoteNumber);
  const bucket = attemptEmail(input.email ?? "");
  const keys = portalCodeKeys(ip, bucket, quote);
  const normalized = normalizeLookupEmail(input.email);
  const code = (input.code ?? "").trim();
  const pepper = deps.pepper ?? accessCodePepper();

  try {
    const outcome = await db().$transaction(
      async (tx) => {
        await lockAll(tx, [`portal-email:${bucket}`, ...keys.map((key) => `lock:${key}`)]);
        const waitMs = await lockoutRemaining(tx, keys, now);
        if (waitMs > 0) return { result: { status: "limited" as const, waitMs } };

        const matches = normalized ? await loadOpenCandidates(tx, normalized, quote, now) : [];
        const active = matches.length
          ? await tx.portalAccessCode.findFirst({
              where: {
                portalId: { in: matches.map((item) => item.id) },
                usedAt: null,
                expiresAt: { gt: now },
                attempts: { lt: PORTAL_CODE_MAX_ATTEMPTS },
              },
              orderBy: { createdAt: "desc" },
            })
          : null;

        const matched = Boolean(active && isAccessCode(code) && accessCodeMatches(code, active.codeHash, pepper));
        if (!active || !matched) {
          if (active && isAccessCode(code)) {
            const nextAttempts = active.attempts + 1;
            await tx.portalAccessCode.update({
              where: { id: active.id },
              data: {
                attempts: nextAttempts,
                ...(nextAttempts >= PORTAL_CODE_MAX_ATTEMPTS ? { usedAt: now } : {}),
              },
            });
          } else {
            hashAccessCode(isAccessCode(code) ? code : newAccessCode(), pepper);
          }
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid" as const } };
        }

        const portal = matches.find((item) => item.id === active.portalId);
        const token = portal?.tokenEncrypted ? revealPortalToken(portal.tokenEncrypted) : null;
        if (!portal || !token || !isCustomerPortalToken(token) || portalAccess(portal, now) !== "open") {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid" as const } };
        }

        const burned = await tx.portalAccessCode.updateMany({
          where: { id: active.id, usedAt: null, attempts: { lt: PORTAL_CODE_MAX_ATTEMPTS } },
          data: { usedAt: now },
        });
        if (burned.count !== 1) {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid" as const } };
        }
        await recordAttempts(tx, keys, true, now);
        return {
          result: { status: "ok" as const, token, locale: parsePortalLocale(portal.locale) },
          portalId: portal.id,
          clientName: portal.clientName,
          quoteNumber: portal.quoteNumber,
        };
      },
      { timeout: 15_000, maxWait: 5_000 },
    );

    if (outcome.result.status === "ok" && outcome.clientName && outcome.portalId && outcome.quoteNumber) {
      const { portalId, clientName, quoteNumber } = outcome;
      await logActivity({
        actorType: "CUSTOMER",
        actorName: clientName.slice(0, 120),
        action: "portal.access_verified",
        entityType: "CustomerPortal",
        entityId: portalId,
        portalId,
        metadata: { quoteNumber },
      }).catch(() => undefined);
      if (!deps.now) {
        const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
        await db().portalLookupAttempt.deleteMany({ where: { createdAt: { lt: cutoff } } }).catch(() => undefined);
        await db().portalAccessCode.deleteMany({ where: { expiresAt: { lt: cutoff } } }).catch(() => undefined);
      }
    }
    return outcome.result;
  } catch (error) {
    console.error("[portal-access] verify failed", error instanceof Error ? error.name : "error");
    return { status: "unavailable" };
  }
}

/** One-time link from the email. Invalid, expired, and locked-out links look the same to the route. */
export async function consumePortalAccessLink(token: string, deps: PortalAccessDeps = {}): Promise<PortalVerifyResult> {
  if (!databaseConfigured()) return { status: "unavailable" };
  const now = deps.now ?? new Date();
  const ip = clientIp(deps.ip);
  const keys = portalLinkKeys(ip);

  try {
    const outcome = await db().$transaction(
      async (tx) => {
        await lockAll(tx, keys.map((key) => `lock:${key}`));
        const waitMs = await lockoutRemaining(tx, keys, now);
        if (waitMs > 0) return { result: { status: "limited" as const, waitMs } };

        if (!isCustomerPortalToken(token)) {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid" as const } };
        }

        const row = await tx.portalAccessCode.findUnique({
          where: { linkTokenHash: hashAccessLink(token) },
          include: {
            portal: {
              select: {
                id: true,
                status: true,
                expiresAt: true,
                locale: true,
                tokenEncrypted: true,
                quote: { select: { quoteNumber: true, client: { select: { name: true } } } },
              },
            },
          },
        });
        const portal = row?.portal;
        const open = Boolean(
          row &&
            portal &&
            row.usedAt === null &&
            row.expiresAt.getTime() > now.getTime() &&
            row.attempts < PORTAL_CODE_MAX_ATTEMPTS &&
            portalAccess(portal, now) === "open",
        );
        const revealed = open && portal ? revealPortalToken(portal.tokenEncrypted) : null;
        if (!row || !portal || !open || !revealed || !isCustomerPortalToken(revealed)) {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid" as const } };
        }
        const burned = await tx.portalAccessCode.updateMany({
          where: { id: row.id, usedAt: null },
          data: { usedAt: now },
        });
        if (burned.count !== 1) {
          await recordAttempts(tx, keys, false, now);
          return { result: { status: "invalid" as const } };
        }
        await recordAttempts(tx, keys, true, now);
        return {
          result: { status: "ok" as const, token: revealed, locale: parsePortalLocale(portal.locale) },
          portalId: portal.id,
          clientName: portal.quote.client.name,
          quoteNumber: portal.quote.quoteNumber,
        };
      },
      { timeout: 15_000, maxWait: 5_000 },
    );

    if (outcome.result.status === "ok" && outcome.clientName && outcome.portalId && outcome.quoteNumber) {
      const { portalId, clientName, quoteNumber } = outcome;
      await logActivity({
        actorType: "CUSTOMER",
        actorName: clientName.slice(0, 120),
        action: "portal.access_verified",
        entityType: "CustomerPortal",
        entityId: portalId,
        portalId,
        metadata: { quoteNumber },
      }).catch(() => undefined);
    }
    return outcome.result;
  } catch (error) {
    console.error("[portal-access] link failed", error instanceof Error ? error.name : "error");
    return { status: "unavailable" };
  }
}
