/**
 * Database tests for customer portal lookup. They need a disposable Postgres
 * with migrations applied:
 *
 *   TEST_DATABASE_URL=postgres://... npm test
 *
 * Skipped when TEST_DATABASE_URL is unset. Mail is captured in memory.
 * No SMS is sent. All records are fictitious and removed afterwards.
 */
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, beforeEach, describe, it } from "node:test";

import { hashAccessCode, hashAccessLink } from "@/lib/selections/portal-access";

const url = process.env.TEST_DATABASE_URL;

describe("customer portal lookup (database)", { skip: url ? false : "TEST_DATABASE_URL not set" }, () => {
  process.env.APP_ENCRYPTION_KEY ??= randomBytes(32).toString("base64");

  const run = randomBytes(4).toString("hex");
  const now = new Date("2026-06-01T15:00:00.000Z");
  const emailA = `alex-${run}@example.com`;
  const emailB = `sam-${run}@example.com`;
  const pepper = process.env.APP_ENCRYPTION_KEY ?? "";

  type Mods = {
    db: typeof import("../db/client").db;
    access: typeof import("./access");
    tokens: typeof import("./tokens");
  };
  let m: Mods;
  const ids = { clients: [] as string[], quotes: [] as string[], portals: [] as string[] };
  const sent: { to: string; subject: string; text: string }[] = [];
  const send = async (message: { to: string; subject: string; text: string }) => {
    sent.push(message);
  };

  const portalA = { id: "", token: "", quoteNumber: `QA-${run}` };
  const portalA2 = { id: "", token: "", quoteNumber: `QA2-${run}` };
  const portalB = { id: "", token: "", quoteNumber: `QB-${run}` };

  function deps(ip: string, at = now) {
    return { ip, now: at, send, baseUrl: "https://portal.example", pepper };
  }

  function codeFrom(text: string): string {
    const match = text.match(/^Code: (\d{6})$/m);
    assert.ok(match, text);
    return match[1] ?? "";
  }

  function linkFrom(text: string): string {
    const match = text.match(/https:\/\/portal\.example\/portal\/access\/([A-Za-z0-9_-]{43})/);
    assert.ok(match, text);
    return match[1] ?? "";
  }

  async function makeClient(name: string, email: string) {
    const client = await m.db().jobberClient.create({
      data: { jobberId: `access-client-${run}-${ids.clients.length}`, name, email, source: "MOCK" },
    });
    ids.clients.push(client.id);
    return client.id;
  }

  async function makePortal(
    clientId: string,
    quoteNumber: string,
    status: "DRAFT" | "PUBLISHED" | "REVOKED",
    options: { expiresAt?: Date | null; publishedAt?: Date | null } = {},
  ) {
    const issued = m.tokens.issuePortalToken();
    const quote = await m.db().jobberQuote.create({
      data: {
        jobberId: `access-quote-${run}-${ids.quotes.length}`,
        clientId,
        quoteNumber,
        status: "awaiting_response",
        source: "MOCK",
      },
    });
    ids.quotes.push(quote.id);
    const portal = await m.db().customerPortal.create({
      data: {
        quoteId: quote.id,
        tokenHash: issued.tokenHash,
        tokenEncrypted: issued.tokenEncrypted,
        status,
        title: `Access test ${run}`,
        welcomeMessage: "Test",
        expiresAt: options.expiresAt ?? null,
        publishedAt: options.publishedAt === undefined ? (status === "PUBLISHED" ? now : null) : options.publishedAt,
        revokedAt: status === "REVOKED" ? now : null,
      },
    });
    ids.portals.push(portal.id);
    return { id: portal.id, token: issued.token, quoteNumber };
  }

  before(async () => {
    process.env.DATABASE_URL = url;
    process.env.SMTP_USER = "";
    process.env.SMTP_PASS = "";
    process.env.EMAIL_GATEWAY = "";
    m = {
      db: (await import("../db/client")).db,
      access: await import("./access"),
      tokens: await import("./tokens"),
    };
    const clientA = await makeClient("Alex Rivera", emailA);
    const clientB = await makeClient("Sam Ortiz", emailB);
    Object.assign(portalA, await makePortal(clientA, portalA.quoteNumber, "PUBLISHED", { publishedAt: new Date("2026-05-01T00:00:00Z") }));
    Object.assign(
      portalA2,
      await makePortal(clientA, portalA2.quoteNumber, "PUBLISHED", { publishedAt: new Date("2026-06-01T00:00:00Z") }),
    );
    Object.assign(portalB, await makePortal(clientB, portalB.quoteNumber, "PUBLISHED"));
    await makePortal(clientA, `QD-${run}`, "DRAFT");
    await makePortal(clientA, `QR-${run}`, "REVOKED");
    await makePortal(clientA, `QE-${run}`, "PUBLISHED", { expiresAt: new Date("2020-01-15T12:00:00.000Z"), publishedAt: now });
  });

  beforeEach(async () => {
    sent.length = 0;
    await m.db().portalAccessCode.deleteMany({ where: { portalId: { in: ids.portals } } });
    await m.db().portalLookupAttempt.deleteMany({ where: { key: { contains: run } } });
  });

  after(async () => {
    if (!m) return;
    await m.db().activityLog.deleteMany({ where: { portalId: { in: ids.portals } } });
    await m.db().portalAccessCode.deleteMany({ where: { portalId: { in: ids.portals } } });
    await m.db().portalLookupAttempt.deleteMany({ where: { key: { contains: run } } });
    await m.db().customerPortal.deleteMany({ where: { id: { in: ids.portals } } });
    await m.db().jobberQuote.deleteMany({ where: { id: { in: ids.quotes } } });
    await m.db().jobberClient.deleteMany({ where: { id: { in: ids.clients } } });
    await m.db().$disconnect();
  });

  it("returns the same neutral result for a hit and a miss, and never emails the long-lived token", async () => {
    const ip = `198.51.100.10-${run}`;
    const miss = await m.access.requestPortalAccess({ email: emailB, quoteNumber: portalA.quoteNumber }, deps(ip));
    const hit = await m.access.requestPortalAccess({ email: `Alex-${run}@Example.com`, quoteNumber: portalA.quoteNumber }, deps(ip));
    assert.deepEqual(miss, { status: "neutral" });
    assert.deepEqual(hit, miss);
    assert.equal(JSON.stringify(hit).includes(portalA.token), false);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].to, emailA);
    assert.equal(sent[0].text.includes(portalA.token), false);
    assert.equal(sent[0].text.includes(portalB.token), false);
    assert.match(sent[0].text, /\/portal\/access\//);
    assert.equal(sent[0].text.includes("77082"), false);
    const code = codeFrom(sent[0].text);
    const row = await m.db().portalAccessCode.findFirstOrThrow({ where: { portalId: portalA.id, usedAt: null } });
    assert.equal(row.codeHash, hashAccessCode(code, pepper));
    assert.notEqual(row.codeHash, code);
    assert.equal(row.linkTokenHash, hashAccessLink(linkFrom(sent[0].text)));
    assert.equal(row.attempts, 0);
    assert.ok(row.expiresAt.getTime() - now.getTime() <= 15 * 60 * 1000);
    assert.ok(row.expiresAt.getTime() - now.getTime() >= 10 * 60 * 1000);
  });

  it("does not open a portal from a quote number alone, a wrong email, or a sequential guess", async () => {
    const ip = `198.51.100.11-${run}`;
    const alone = await m.access.requestPortalAccess({ email: "", quoteNumber: portalA.quoteNumber }, deps(ip));
    assert.equal(alone.status, "invalid-input");
    const wrongEmail = await m.access.requestPortalAccess({ email: `guess-${run}@example.com`, quoteNumber: portalA.quoteNumber }, deps(`198.51.100.12-${run}`));
    assert.deepEqual(wrongEmail, { status: "neutral" });
    for (let n = 0; n < 12; n += 1) {
      const guessed = await m.access.requestPortalAccess(
        { email: `guess-${run}@example.com`, quoteNumber: String(1000 + n) },
        deps(`203.0.113.${n}-${run}`),
      );
      assert.deepEqual(guessed, { status: "neutral" });
    }
    const longQuote = await m.access.requestPortalAccess({ email: emailA, quoteNumber: "Q".repeat(41) }, deps(`198.51.100.13-${run}`));
    assert.deepEqual(longQuote, { status: "neutral" });
    assert.equal(sent.length, 0);
    assert.equal(await m.db().portalAccessCode.count({ where: { portalId: { in: ids.portals } } }), 0);
  });

  it("never returns another customer's portal", async () => {
    const ip = `198.51.100.14-${run}`;
    const crossed = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalB.quoteNumber }, deps(ip));
    const flipped = await m.access.requestPortalAccess({ email: emailB, quoteNumber: portalA.quoteNumber }, deps(`198.51.100.15-${run}`));
    assert.deepEqual(crossed, { status: "neutral" });
    assert.deepEqual(flipped, crossed);
    assert.equal(sent.length, 0);

    await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip));
    const code = codeFrom(sent[0].text);
    const stolen = await m.access.verifyPortalAccessCode(
      { email: emailB, quoteNumber: portalB.quoteNumber, code },
      deps(`198.51.100.16-${run}`),
    );
    assert.equal(stolen.status, "invalid");
    assert.equal("token" in stolen, false);
    assert.equal(JSON.stringify(stolen).includes(portalA.token), false);
    const row = await m.db().portalAccessCode.findFirstOrThrow({ where: { portalId: portalA.id, usedAt: null } });
    assert.equal(row.attempts, 0, "a different customer's guess does not burn the code");

    const opened = await m.access.verifyPortalAccessCode({ email: emailA, quoteNumber: portalA.quoteNumber, code }, deps(`198.51.100.17-${run}`));
    assert.equal(opened.status, "ok");
    if (opened.status !== "ok") return;
    assert.equal(opened.token, portalA.token);
    assert.notEqual(opened.token, portalB.token);
    const again = await m.access.verifyPortalAccessCode({ email: emailA, quoteNumber: portalA.quoteNumber, code }, deps(`198.51.100.18-${run}`));
    assert.equal(again.status, "invalid");
    const used = await m.db().portalAccessCode.findFirstOrThrow({ where: { portalId: portalA.id } });
    assert.ok(used.usedAt);
  });

  it("skips draft, revoked, and expired portals", async () => {
    const ip = `198.51.100.19-${run}`;
    for (const quoteNumber of [`QD-${run}`, `QR-${run}`, `QE-${run}`]) {
      const result = await m.access.requestPortalAccess({ email: emailA, quoteNumber }, deps(ip));
      assert.deepEqual(result, { status: "neutral" });
    }
    assert.equal(sent.length, 0);
    assert.equal(await m.db().portalAccessCode.count({ where: { portalId: { in: ids.portals } } }), 0);
  });

  it("email-only lookup sends one code for the newest open portal", async () => {
    const result = await m.access.requestPortalAccess({ email: emailA }, deps(`198.51.100.20-${run}`));
    assert.deepEqual(result, { status: "neutral" });
    assert.equal(sent.length, 1);
    assert.match(sent[0].text, new RegExp(portalA2.quoteNumber));
    assert.equal(sent[0].text.includes(portalA.quoteNumber), false);
    assert.equal(sent[0].text.includes(portalA.token), false);
    assert.equal(sent[0].text.includes(portalA2.token), false);
    const code = codeFrom(sent[0].text);
    const opened = await m.access.verifyPortalAccessCode({ email: emailA, code }, deps(`198.51.100.21-${run}`));
    assert.equal(opened.status, "ok");
    if (opened.status === "ok") assert.equal(opened.token, portalA2.token);
  });

  it("expires the code, burns it after five wrong entries, and locks the network without a different message for a real portal", async () => {
    const ip = `198.51.100.22-${run}`;
    await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip));
    const code = codeFrom(sent[0].text);
    const link = linkFrom(sent[0].text);
    await m.db().portalAccessCode.updateMany({ where: { portalId: portalA.id }, data: { expiresAt: new Date(now.getTime() - 1000) } });
    const expired = await m.access.verifyPortalAccessCode({ email: emailA, quoteNumber: portalA.quoteNumber, code }, deps(`198.51.100.23-${run}`));
    assert.equal(expired.status, "invalid");
    const expiredLink = await m.access.consumePortalAccessLink(link, deps(`198.51.100.24-${run}`));
    assert.equal(expiredLink.status, "invalid");

    await m.db().portalAccessCode.updateMany({
      where: { portalId: portalA.id },
      data: { expiresAt: new Date(now.getTime() + 12 * 60 * 1000), usedAt: null, attempts: 0 },
    });
    const wrongs = ["111111", "222222", "333333", "444444", "555555", "666666"].filter((item) => item !== code).slice(0, 5);
    for (let n = 0; n < wrongs.length; n += 1) {
      const wrong = await m.access.verifyPortalAccessCode(
        { email: emailA, quoteNumber: portalA.quoteNumber, code: wrongs[n] ?? "111111" },
        deps(`198.51.100.3${n}-${run}`),
      );
      assert.equal(wrong.status, "invalid");
    }
    const burned = await m.db().portalAccessCode.findFirstOrThrow({ where: { portalId: portalA.id } });
    assert.equal(burned.attempts, 5);
    assert.ok(burned.usedAt);
    const afterCap = await m.access.verifyPortalAccessCode(
      { email: emailA, quoteNumber: portalA.quoteNumber, code },
      deps(`198.51.100.40-${run}`),
    );
    assert.equal(afterCap.status, "invalid");
    assert.equal(JSON.stringify(afterCap).includes(portalA.token), false);

    sent.length = 0;
    await m.db().portalAccessCode.deleteMany({ where: { portalId: portalA.id } });
    await m.db().portalLookupAttempt.deleteMany({ where: { key: { contains: run } } });
    const fresh = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip));
    assert.equal(fresh.status, "neutral");
    const live = codeFrom(sent[0].text);
    for (let n = 0; n < 5; n += 1) {
      const junk = await m.access.verifyPortalAccessCode(
        { email: emailA, quoteNumber: portalA.quoteNumber, code: "nope" },
        deps(ip),
      );
      assert.equal(junk.status, "invalid");
    }
    const locked = await m.access.verifyPortalAccessCode({ email: emailA, quoteNumber: portalA.quoteNumber, code: live }, deps(ip));
    const lockedMiss = await m.access.verifyPortalAccessCode(
      { email: `nobody-${run}@example.com`, quoteNumber: portalA.quoteNumber, code: live },
      deps(ip),
    );
    assert.equal(locked.status, "limited");
    assert.equal(lockedMiss.status, "limited");
    if (locked.status === "limited" && lockedMiss.status === "limited") assert.equal(locked.waitMs, lockedMiss.waitMs);
    const otherIp = await m.access.verifyPortalAccessCode({ email: emailA, quoteNumber: portalA.quoteNumber, code: live }, deps(`198.51.100.41-${run}`));
    assert.equal(otherIp.status, "ok");
    if (otherIp.status === "ok") assert.equal(otherIp.token, portalA.token);
  });

  it("rate-limits lookup by IP plus email with progressive backoff, and a locked guess matches a locked hit", async () => {
    const ip = `198.51.100.50-${run}`;
    const start = new Date("2026-07-01T12:00:00.000Z");
    for (let n = 0; n < 5; n += 1) {
      const miss = await m.access.requestPortalAccess({ email: emailA, quoteNumber: `nope-${n}` }, deps(ip, start));
      assert.deepEqual(miss, { status: "neutral" });
    }
    const blockedHit = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip, start));
    const blockedMiss = await m.access.requestPortalAccess({ email: emailA, quoteNumber: "99999" }, deps(ip, start));
    assert.equal(blockedHit.status, "limited");
    assert.equal(blockedMiss.status, "limited");
    if (blockedHit.status === "limited" && blockedMiss.status === "limited") {
      assert.equal(blockedHit.waitMs, 60_000);
      assert.equal(blockedMiss.waitMs, blockedHit.waitMs);
    }
    assert.equal(sent.length, 0);
    const failures = await m.db().portalLookupAttempt.count({
      where: { key: `portal:ip+email:${ip}:${emailA}`, success: false },
    });
    assert.equal(failures, 5);
    const later = await m.access.requestPortalAccess(
      { email: emailA, quoteNumber: portalA.quoteNumber },
      deps(ip, new Date(start.getTime() + 61_000)),
    );
    assert.deepEqual(later, { status: "neutral" });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].to, emailA);
  });

  it("stops a quote-number spray from the same network even when the email changes", async () => {
    const ip = `198.51.100.60-${run}`;
    for (let n = 0; n < 5; n += 1) {
      const miss = await m.access.requestPortalAccess({ email: `spray-${n}-${run}@example.com`, quoteNumber: portalA.quoteNumber }, deps(ip));
      assert.deepEqual(miss, { status: "neutral" });
    }
    const blocked = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip));
    assert.equal(blocked.status, "limited");
    assert.equal(sent.length, 0);
    const otherNetwork = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(`198.51.100.61-${run}`));
    assert.deepEqual(otherNetwork, { status: "neutral" });
    assert.equal(sent.length, 1);
  });

  it("uses a one-time link once, then rejects the code and the link", async () => {
    await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(`198.51.100.70-${run}`));
    const code = codeFrom(sent[0].text);
    const link = linkFrom(sent[0].text);
    assert.equal(sent[0].text.includes(portalA.token), false);
    const opened = await m.access.consumePortalAccessLink(link, deps(`198.51.100.71-${run}`));
    assert.equal(opened.status, "ok");
    if (opened.status === "ok") {
      assert.equal(opened.token, portalA.token);
      assert.notEqual(opened.token, portalB.token);
    }
    const again = await m.access.consumePortalAccessLink(link, deps(`198.51.100.72-${run}`));
    assert.equal(again.status, "invalid");
    const codeAfter = await m.access.verifyPortalAccessCode(
      { email: emailA, quoteNumber: portalA.quoteNumber, code },
      deps(`198.51.100.73-${run}`),
    );
    assert.equal(codeAfter.status, "invalid");
    assert.equal(await m.db().portalAccessCode.count({ where: { portalId: portalB.id } }), 0);
  });

  it("caps how many codes one inbox receives in an hour", async () => {
    const ip = `198.51.100.80-${run}`;
    let latest = "";
    for (let n = 0; n < 5; n += 1) {
      sent.length = 0;
      const result = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip));
      assert.deepEqual(result, { status: "neutral" });
      assert.equal(sent.length, 1);
      latest = codeFrom(sent[0].text);
    }
    sent.length = 0;
    const sixth = await m.access.requestPortalAccess({ email: emailA, quoteNumber: portalA.quoteNumber }, deps(ip));
    assert.deepEqual(sixth, { status: "neutral" });
    assert.equal(sent.length, 0);
    const opened = await m.access.verifyPortalAccessCode(
      { email: emailA, quoteNumber: portalA.quoteNumber, code: latest },
      deps(`198.51.100.81-${run}`),
    );
    assert.equal(opened.status, "ok");
    if (opened.status === "ok") assert.equal(opened.token, portalA.token);
  });
});
