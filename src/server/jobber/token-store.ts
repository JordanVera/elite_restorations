import "server-only";

import { BlobNotFoundError, del, get } from "@vercel/blob";

import { databaseConfigured, db } from "@/server/db/client";
import type { Prisma } from "@/server/db/generated/client";
import { TOKEN_PATH } from "@/server/jobber/config";
import { decryptSecret, encryptionConfigured, encryptSecret } from "@/server/security/crypto";

export type StoredTokens = {
  accessToken: string;
  refreshToken: string;
  accessTokenExpiresAt: number;
};

export type TokenRecord = {
  tokens: StoredTokens;
  version: number;
  status: "CONNECTED" | "NEEDS_RECONNECT" | "DISCONNECTED";
  updatedAt?: Date;
  accountId?: string | null;
};

export type ConnectionMeta = {
  scopes?: string | null;
  accountId?: string | null;
  accountName?: string | null;
  /** Admin confirmed replacing the Jobber account already stored on this site. */
  confirmAccountChange?: boolean;
};

/** Writes that happen while the refresh lock is held, on the same transaction. */
export type RefreshLock = {
  update(tokens: StoredTokens, expectedVersion: number): Promise<number>;
  markNeedsReconnect(reason: string, expectedVersion: number, readAt?: Date): Promise<boolean>;
};

export interface TokenStore {
  read(): Promise<TokenRecord | null>;
  /** Writes only when the stored version still equals expectedVersion. Returns the new version. */
  update(tokens: StoredTokens, expectedVersion: number): Promise<number>;
  /** Unconditional write after a fresh OAuth approval. Refuses a different Jobber account unless confirmed. */
  replace(tokens: StoredTokens, meta?: ConnectionMeta): Promise<void>;
  /** No-ops when expectedVersion or readAt shows a newer refresh already landed. */
  markNeedsReconnect(reason: string, expectedVersion?: number, readAt?: Date): Promise<boolean>;
  /** Serializes refresh so two callers cannot rotate the same Jobber refresh token. */
  withRefreshLock<T>(fn: (current: TokenRecord | null, lock: RefreshLock) => Promise<T>): Promise<T>;
  clear(): Promise<void>;
}

export class JobberAccountMismatchError extends Error {
  readonly existingAccountId: string;
  readonly incomingAccountId: string;

  constructor(existingAccountId: string, incomingAccountId: string) {
    super("This Jobber account is different from the one already connected. Confirm the switch before connecting.");
    this.name = "JobberAccountMismatchError";
    this.existingAccountId = existingAccountId;
    this.incomingAccountId = incomingAccountId;
  }
}

/** A stale failure must not mark a connection that was refreshed after the failure started. */
export function reconnectAllowed(
  row: { version: number; updatedAt?: Date | null; status: string },
  expectedVersion?: number,
  readAt?: Date,
): boolean {
  if (row.status === "DISCONNECTED") return false;
  if (typeof expectedVersion === "number" && row.version !== expectedVersion) return false;
  if (readAt && row.updatedAt && row.updatedAt.getTime() > readAt.getTime()) return false;
  return true;
}

/** Refuses to mix two Jobber accounts' records unless an admin confirmed the switch. */
export function accountChangeAllowed(
  existing: { accountId?: string | null; status?: string | null } | null,
  incomingAccountId: string | null | undefined,
  confirm: boolean | undefined,
): boolean {
  if (!existing?.accountId || !incomingAccountId) return true;
  if (existing.accountId === incomingAccountId) return true;
  if (existing.status === "DISCONNECTED") return true;
  return confirm === true;
}

export class TokenVersionConflict extends Error {
  constructor() {
    super("Jobber tokens were updated by another request.");
    this.name = "TokenVersionConflict";
  }
}

/** Thrown when the database or encryption key is missing. Lead intake treats this as not configured. */
export const JOBBER_TOKEN_STORE_MISSING =
  "Jobber token store not configured (DATABASE_URL or APP_ENCRYPTION_KEY missing)";

const ROW_ID = "jobber";
const REFRESH_LOCK = "jobber-oauth-refresh";

function toTokenRecord(row: {
  accessTokenEncrypted: string;
  refreshTokenEncrypted: string;
  accessTokenExpiresAt: Date;
  version: number;
  status: "CONNECTED" | "NEEDS_RECONNECT" | "DISCONNECTED";
  updatedAt: Date;
  accountId: string | null;
}): TokenRecord {
  return {
    tokens: {
      accessToken: decryptSecret(row.accessTokenEncrypted),
      refreshToken: decryptSecret(row.refreshTokenEncrypted),
      accessTokenExpiresAt: row.accessTokenExpiresAt.getTime(),
    },
    version: row.version,
    status: row.status,
    updatedAt: row.updatedAt,
    accountId: row.accountId,
  };
}

async function lockRefresh(tx: Prisma.TransactionClient) {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${REFRESH_LOCK}), 0)`;
  await tx.$queryRaw`SELECT id FROM "JobberConnection" WHERE id = ${ROW_ID} FOR UPDATE`;
}

function assertConfigured() {
  if (!databaseConfigured() || !encryptionConfigured()) throw new Error(JOBBER_TOKEN_STORE_MISSING);
}

function isMissingBlob(error: unknown): boolean {
  if (error instanceof BlobNotFoundError) return true;
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  return message.includes("not_found") || /\bnot found\b/.test(message);
}

export function parseLegacyTokens(text: string): StoredTokens | null {
  try {
    const parsed = JSON.parse(text) as Partial<StoredTokens>;
    if (
      typeof parsed.accessToken !== "string" ||
      typeof parsed.refreshToken !== "string" ||
      typeof parsed.accessTokenExpiresAt !== "number" ||
      !parsed.refreshToken
    ) {
      return null;
    }
    return {
      accessToken: parsed.accessToken,
      refreshToken: parsed.refreshToken,
      accessTokenExpiresAt: parsed.accessTokenExpiresAt,
    };
  } catch {
    return null;
  }
}

/**
 * Tokens used to live in the private Blob file jobber/oauth.json. The first
 * read after the move copies them into Postgres (encrypted) and deletes the
 * file, so an existing connection keeps working without a reconnect.
 */
async function readLegacyBlobTokens(): Promise<StoredTokens | null> {
  const token = process.env.JOBBER_BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) return null;
  try {
    const result = await get(TOKEN_PATH, { access: "private", token, useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    return parseLegacyTokens(await new Response(result.stream).text());
  } catch (error) {
    if (!isMissingBlob(error)) console.error("[jobber] legacy token import skipped", error instanceof Error ? error.name : "error");
    return null;
  }
}

async function deleteLegacyBlobTokens(): Promise<void> {
  const token = process.env.JOBBER_BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) return;
  await del(TOKEN_PATH, { token }).catch(() => undefined);
}

export const databaseTokenStore: TokenStore = {
  async read() {
    assertConfigured();
    const row = await db().jobberConnection.findUnique({ where: { id: ROW_ID } });
    if (row) {
      if (row.status === "DISCONNECTED") return null;
      return toTokenRecord(row);
    }

    const legacy = await readLegacyBlobTokens();
    if (!legacy) return null;
    try {
      await db().jobberConnection.create({
        data: {
          id: ROW_ID,
          accessTokenEncrypted: encryptSecret(legacy.accessToken),
          refreshTokenEncrypted: encryptSecret(legacy.refreshToken),
          accessTokenExpiresAt: new Date(legacy.accessTokenExpiresAt),
          status: "CONNECTED",
        },
      });
    } catch {
      // Another request imported it first. Read that row instead.
      const again = await db().jobberConnection.findUnique({ where: { id: ROW_ID } });
      if (!again) throw new Error("Stored Jobber tokens could not be imported.");
      return databaseTokenStore.read();
    }
    await deleteLegacyBlobTokens();
    console.info("[jobber] imported tokens from the private Blob store into the database");
    return { tokens: legacy, version: 0, status: "CONNECTED" };
  },

  async update(tokens, expectedVersion) {
    assertConfigured();
    const result = await db().jobberConnection.updateMany({
      where: { id: ROW_ID, version: expectedVersion },
      data: {
        accessTokenEncrypted: encryptSecret(tokens.accessToken),
        refreshTokenEncrypted: encryptSecret(tokens.refreshToken),
        accessTokenExpiresAt: new Date(tokens.accessTokenExpiresAt),
        status: "CONNECTED",
        lastError: null,
        version: { increment: 1 },
      },
    });
    if (result.count === 0) throw new TokenVersionConflict();
    return expectedVersion + 1;
  },

  async replace(tokens, meta) {
    assertConfigured();
    const existing = await db().jobberConnection.findUnique({
      where: { id: ROW_ID },
      select: { accountId: true, status: true },
    });
    if (!accountChangeAllowed(existing, meta?.accountId, meta?.confirmAccountChange)) {
      throw new JobberAccountMismatchError(existing?.accountId ?? "", meta?.accountId ?? "");
    }
    const data = {
      accessTokenEncrypted: encryptSecret(tokens.accessToken),
      refreshTokenEncrypted: encryptSecret(tokens.refreshToken),
      accessTokenExpiresAt: new Date(tokens.accessTokenExpiresAt),
      status: "CONNECTED" as const,
      lastError: null,
      connectedAt: new Date(),
      ...(meta?.scopes !== undefined ? { scopes: meta.scopes } : {}),
      ...(meta?.accountId !== undefined ? { accountId: meta.accountId } : {}),
      ...(meta?.accountName !== undefined ? { accountName: meta.accountName } : {}),
    };
    await db().jobberConnection.upsert({
      where: { id: ROW_ID },
      create: { id: ROW_ID, ...data },
      update: { ...data, version: { increment: 1 } },
    });
    await deleteLegacyBlobTokens();
  },

  async markNeedsReconnect(reason, expectedVersion, readAt) {
    assertConfigured();
    return db().$transaction(async (tx) => {
      await lockRefresh(tx);
      const row = await tx.jobberConnection.findUnique({
        where: { id: ROW_ID },
        select: { version: true, updatedAt: true, status: true },
      });
      if (!row || !reconnectAllowed(row, expectedVersion, readAt)) return false;
      const result = await tx.jobberConnection.updateMany({
        where: { id: ROW_ID, version: row.version },
        data: { status: "NEEDS_RECONNECT", lastError: reason.slice(0, 300) },
      });
      return result.count > 0;
    });
  },

  async withRefreshLock(fn) {
    assertConfigured();
    return db().$transaction(
      async (tx) => {
        await lockRefresh(tx);
        const row = await tx.jobberConnection.findUnique({ where: { id: ROW_ID } });
        const current = row ? toTokenRecord(row) : null;
        const lock: RefreshLock = {
          async update(tokens, expectedVersion) {
            const result = await tx.jobberConnection.updateMany({
              where: { id: ROW_ID, version: expectedVersion },
              data: {
                accessTokenEncrypted: encryptSecret(tokens.accessToken),
                refreshTokenEncrypted: encryptSecret(tokens.refreshToken),
                accessTokenExpiresAt: new Date(tokens.accessTokenExpiresAt),
                status: "CONNECTED",
                lastError: null,
                version: { increment: 1 },
              },
            });
            if (result.count === 0) throw new TokenVersionConflict();
            return expectedVersion + 1;
          },
          async markNeedsReconnect(reason, expectedVersion, readAt) {
            if (!current || !reconnectAllowed(current, expectedVersion, readAt ?? current.updatedAt)) return false;
            const result = await tx.jobberConnection.updateMany({
              where: { id: ROW_ID, version: expectedVersion },
              data: { status: "NEEDS_RECONNECT", lastError: reason.slice(0, 300) },
            });
            return result.count > 0;
          },
        };
        return fn(current, lock);
      },
      { timeout: 20_000, maxWait: 5_000 },
    );
  },

  async clear() {
    assertConfigured();
    await db().jobberConnection.deleteMany({ where: { id: ROW_ID } });
    await deleteLegacyBlobTokens();
  },
};

export async function updateConnectionMeta(meta: ConnectionMeta): Promise<void> {
  assertConfigured();
  await db().jobberConnection.updateMany({ where: { id: ROW_ID }, data: meta });
}

export async function readConnectionSummary() {
  if (!databaseConfigured()) return null;
  return db().jobberConnection.findUnique({
    where: { id: ROW_ID },
    select: {
      status: true,
      scopes: true,
      accountId: true,
      accountName: true,
      lastError: true,
      connectedAt: true,
      updatedAt: true,
      accessTokenExpiresAt: true,
    },
  });
}
