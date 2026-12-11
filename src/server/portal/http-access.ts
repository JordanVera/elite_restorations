import { createHash } from "node:crypto";

import { portalAccess, type PortalAccess } from "@/lib/selections/access";
import type { PortalLocale } from "@/lib/selections/portal-copy";
import { parsePortalLocale } from "@/lib/selections/portal-copy";

export type PortalHttpAccess = {
  access: PortalAccess | "invalid";
  locale: PortalLocale;
};

/**
 * Looks up a portal token without the Prisma client so the request proxy can
 * answer 404/410 before the page renders. A database miss falls through.
 */
export async function lookupPortalAccess(token: string): Promise<PortalHttpAccess | null> {
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return { access: "invalid", locale: "en" };
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  const pg = await import("pg");
  const client = new pg.default.Client({ connectionString: url, connectionTimeoutMillis: 2500 });
  const hash = createHash("sha256").update(token).digest("hex");
  try {
    await client.connect();
    const result = await client.query<{ status: "DRAFT" | "PUBLISHED" | "REVOKED"; expiresAt: Date | null; locale: string | null }>(
      `SELECT status, "expiresAt", locale FROM "CustomerPortal" WHERE "tokenHash" = $1 LIMIT 1`,
      [hash],
    );
    const row = result.rows[0];
    if (!row) return { access: "invalid", locale: "en" };
    return {
      access: portalAccess({ status: row.status, expiresAt: row.expiresAt ? new Date(row.expiresAt) : null }),
      locale: parsePortalLocale(row.locale),
    };
  } finally {
    await client.end().catch(() => undefined);
  }
}
