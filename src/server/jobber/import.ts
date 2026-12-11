import "server-only";

import { logActivity } from "@/server/activity";
import { db } from "@/server/db/client";
import type { Prisma } from "@/server/db/generated/client";
import { parseSyncSkips, syncSkipSummary } from "@/lib/jobber/sync-skips";
import { mapClient, mapLineItems, mapQuote, type ClientRow, type QuoteNode } from "@/server/jobber/read-map";
import type { JobberReader } from "@/server/jobber/reader";
import { safeLog } from "@/server/safe-log";

type Source = "JOBBER" | "MOCK";
type Tx = Prisma.TransactionClient;

const WRITE_TX = { timeout: 20_000, maxWait: 5_000 } as const;
const CLAIM_STALE_MS = 3 * 60 * 1000;

async function inChunks<T>(items: T[], size: number, run: (item: T) => Promise<unknown>) {
  for (let index = 0; index < items.length; index += size) {
    await Promise.all(items.slice(index, index + size).map((item) => run(item)));
  }
}

async function upsertClient(tx: Tx, row: ClientRow, source: Source): Promise<string> {
  const data = { ...row, source, syncedAt: new Date(), deletedInJobberAt: null };
  const saved = await tx.jobberClient.upsert({
    where: { jobberId: row.jobberId },
    create: data,
    update: data,
    select: { id: true },
  });
  return saved.id;
}

/** Saves one quote with its client and every line item. Line items removed in Jobber are removed here. */
export async function saveQuoteNode(node: QuoteNode, reader: JobberReader): Promise<void> {
  const mapped = mapQuote(node);
  const lineItems = [...mapped.lineItems];
  let cursor = mapped.moreLineItems;
  while (cursor) {
    const next = await reader.quoteLineItemsPage(node.id, cursor);
    lineItems.push(...mapLineItems(next.nodes, lineItems.length));
    cursor = next.pageInfo.hasNextPage ? next.pageInfo.endCursor : null;
  }

  // Jobber reads stay outside the transaction so a slow client lookup cannot hit the 5s default.
  let clientRow: ClientRow | null = mapped.client;
  let existingClientId: string | undefined;
  if (!clientRow) {
    const existing = await db().jobberClient.findUnique({
      where: { jobberId: mapped.quote.clientJobberId },
      select: { id: true },
    });
    if (existing) existingClientId = existing.id;
    else {
      const client = await reader.client(mapped.quote.clientJobberId);
      if (!client) throw new Error(`Client for quote ${mapped.quote.quoteNumber} was not found.`);
      clientRow = mapClient(client);
    }
  }

  await db().$transaction(async (tx) => {
    const clientId = clientRow ? await upsertClient(tx, clientRow, reader.source) : existingClientId;
    if (!clientId) throw new Error(`Client for quote ${mapped.quote.quoteNumber} was not found.`);

    const q = mapped.quote;
    const quoteData = {
      jobberId: q.jobberId,
      quoteNumber: q.quoteNumber,
      title: q.title,
      status: q.status,
      quoteDate: q.quoteDate,
      total: q.total,
      propertyAddress: q.propertyAddress,
      jobberWebUri: q.jobberWebUri,
      clientId,
      source: reader.source,
      syncedAt: new Date(),
      deletedInJobberAt: null,
    };
    const quote = await tx.jobberQuote.upsert({
      where: { jobberId: mapped.quote.jobberId },
      create: quoteData,
      update: quoteData,
      select: { id: true },
    });

    await inChunks(lineItems, 15, (item) => {
      const data = { ...item, quoteId: quote.id };
      return tx.jobberQuoteLineItem.upsert({ where: { jobberId: item.jobberId }, create: data, update: data });
    });
    await tx.jobberQuoteLineItem.deleteMany({
      where: {
        quoteId: quote.id,
        ...(lineItems.length ? { jobberId: { notIn: lineItems.map((item) => item.jobberId) } } : {}),
      },
    });
  }, WRITE_TX);
}

export async function saveClientNode(node: Parameters<typeof mapClient>[0], reader: JobberReader): Promise<void> {
  await db().$transaction((tx) => upsertClient(tx, mapClient(node), reader.source), WRITE_TX);
}

export type SyncOutcome = {
  runId: string;
  status: "SUCCEEDED" | "PARTIAL" | "FAILED" | "BUSY";
  clientsSynced: number;
  quotesSynced: number;
  skipped: number;
  /** True when the time budget stopped the run and another click should continue it. */
  resumable?: boolean;
  error?: string;
};

const RESUME_WINDOW_MS = 6 * 60 * 60 * 1000;

/**
 * Full read sync: clients, then quotes with line items. Runs until the time
 * budget is used, then saves the cursor and returns PARTIAL. Calling again
 * resumes from the saved cursor.
 */
export async function runJobberSync(options: {
  reader: JobberReader;
  startedById?: string | null;
  budgetMs?: number;
  now?: () => number;
  /** Start the quotes phase over on the resumable run. */
  resumeFromQuotes?: boolean;
}): Promise<SyncOutcome> {
  const { reader } = options;
  const now = options.now ?? Date.now;
  const deadline = now() + (options.budgetMs ?? 40_000);
  const prisma = db();
  const startedAt = now();

  const claim = await prisma.$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext('jobber-sync-claim'), 0)`;
    const existing = await tx.jobberSyncRun.findFirst({
      where: {
        source: reader.source,
        startedAt: { gt: new Date(startedAt - RESUME_WINDOW_MS) },
        OR: [{ status: "RUNNING" }, { status: "PARTIAL", finishedAt: null }, { status: "FAILED" }],
      },
      orderBy: { startedAt: "desc" },
    });
    const freshClaim = Boolean(existing?.claimedAt && startedAt - existing.claimedAt.getTime() < CLAIM_STALE_MS);
    if (existing?.status === "RUNNING" && freshClaim) return { busy: true as const, run: existing };
    if (existing) {
      const run = await tx.jobberSyncRun.update({
        where: { id: existing.id },
        data: {
          status: "RUNNING",
          error: null,
          finishedAt: null,
          claimedAt: new Date(startedAt),
          ...(options.resumeFromQuotes ? { phase: "quotes", cursor: null } : {}),
        },
      });
      return { busy: false as const, run, created: false };
    }
    const lastSuccess = await tx.jobberSyncRun.findFirst({
      where: { source: reader.source, status: "SUCCEEDED" },
      orderBy: { finishedAt: "desc" },
      select: { finishedAt: true },
    });
    const run = await tx.jobberSyncRun.create({
      data: {
        kind: lastSuccess?.finishedAt ? "incremental" : "full",
        source: reader.source,
        phase: "clients",
        startedById: options.startedById ?? null,
        claimedAt: new Date(startedAt),
        updatedSince: lastSuccess?.finishedAt ?? null,
      },
    });
    return { busy: false as const, run, created: true };
  });

  if (claim.busy) {
    return {
      runId: claim.run.id,
      status: "BUSY",
      clientsSynced: claim.run.clientsSynced,
      quotesSynced: claim.run.quotesSynced,
      skipped: claim.run.skipped,
    };
  }

  const run = claim.run;
  if (claim.created) {
    await logActivity({
      actorType: options.startedById ? "ADMIN" : "SYSTEM",
      actorId: options.startedById ?? null,
      action: "jobber.sync_started",
      entityType: "JobberSyncRun",
      entityId: run.id,
      metadata: { source: reader.source, updatedSince: run.updatedSince?.toISOString() ?? null },
    });
  }

  let phase = run.phase ?? "clients";
  let cursor = run.cursor;
  let clientsSynced = run.clientsSynced;
  let quotesSynced = run.quotesSynced;
  let skipped = run.skipped;
  const skippedIds = parseSyncSkips(run.skippedIds);
  const updatedAfter = run.updatedSince ? run.updatedSince.toISOString() : null;

  const checkpoint = (status: "RUNNING" | "PARTIAL" | "SUCCEEDED" | "FAILED", error?: string, finished = false) =>
    prisma.jobberSyncRun.update({
      where: { id: run.id },
      data: {
        phase,
        cursor,
        clientsSynced,
        quotesSynced,
        skipped,
        skippedIds: skippedIds.slice(0, 100),
        status,
        error: error ?? null,
        claimedAt: new Date(),
        finishedAt: finished || status === "SUCCEEDED" || status === "FAILED" ? new Date() : null,
      },
    });

  try {
    while (phase !== "done") {
      if (now() >= deadline) {
        await checkpoint("PARTIAL");
        return { runId: run.id, status: "PARTIAL", clientsSynced, quotesSynced, skipped, resumable: true };
      }
      if (phase === "clients") {
        const page = await reader.clientsPage(cursor, { updatedAfter });
        await prisma.$transaction(async (tx) => {
          await inChunks(page.nodes, 15, (node) => upsertClient(tx, mapClient(node), reader.source));
        }, WRITE_TX);
        clientsSynced += page.nodes.length;
        cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
        if (!cursor) phase = "quotes";
      } else {
        const page = await reader.quotesPage(cursor, { updatedAfter });
        if (page.hidden > 0) {
          skipped += page.hidden;
          skippedIds.push({
            id: "permission",
            reason: (page.notices.join("; ") || `${page.hidden} quote(s) were hidden due to permissions.`).slice(0, 300),
          });
        }
        for (const node of page.nodes) {
          try {
            await saveQuoteNode(node, reader);
            quotesSynced += 1;
          } catch (error) {
            skipped += 1;
            skippedIds.push({ id: node.id, reason: safeLog(error).slice(0, 300) });
          }
        }
        cursor = page.pageInfo.hasNextPage ? page.pageInfo.endCursor : null;
        if (!cursor) phase = "done";
      }
      await checkpoint("RUNNING");
    }
    if (skipped > 0) {
      const summary = syncSkipSummary(skipped, skippedIds);
      await checkpoint("PARTIAL", summary, true);
      await logActivity({
        actorType: "SYSTEM",
        action: "jobber.sync_partial",
        entityType: "JobberSyncRun",
        entityId: run.id,
        metadata: { clientsSynced, quotesSynced, skipped, source: reader.source },
      });
      return { runId: run.id, status: "PARTIAL", clientsSynced, quotesSynced, skipped, resumable: false, error: summary };
    }
    await checkpoint("SUCCEEDED");
    await logActivity({
      actorType: options.startedById ? "ADMIN" : "SYSTEM",
      actorId: options.startedById ?? null,
      action: "jobber.sync_finished",
      entityType: "JobberSyncRun",
      entityId: run.id,
      metadata: { clientsSynced, quotesSynced, source: reader.source },
    });
    return { runId: run.id, status: "SUCCEEDED", clientsSynced, quotesSynced, skipped };
  } catch (error) {
    const message = safeLog(error);
    console.error("[jobber] read sync failed", message);
    await checkpoint("FAILED", message);
    await logActivity({
      actorType: "SYSTEM",
      action: "jobber.sync_failed",
      entityType: "JobberSyncRun",
      entityId: run.id,
      metadata: { error: message, phase, skipped },
    });
    return { runId: run.id, status: "FAILED", clientsSynced, quotesSynced, skipped, error: message };
  }
}

/** Re-fetches one quote or client after a webhook. */
export async function refreshFromJobber(kind: "quote" | "client", id: string, reader: JobberReader): Promise<"saved" | "missing"> {
  if (kind === "quote") {
    const node = await reader.quote(id);
    if (!node) return "missing";
    await saveQuoteNode(node, reader);
    return "saved";
  }
  const node = await reader.client(id);
  if (!node) return "missing";
  await saveClientNode(node, reader);
  return "saved";
}

/** Removes mock customers and quotes, and any portal built on them. Real Jobber records are untouched. */
/** Returns the stored upload paths so the caller can delete the files after the rows are gone. */
export async function purgeMockData(): Promise<{ clients: number; quotes: number; portals: number; files: string[] }> {
  return db().$transaction(async (tx) => {
    const quotes = await tx.jobberQuote.findMany({ where: { source: "MOCK" }, select: { id: true } });
    const quoteIds = quotes.map((q) => q.id);
    const attachments = await tx.attachment.findMany({
      where: { selection: { requirement: { portal: { quoteId: { in: quoteIds } } } } },
      select: { blobPathname: true },
    });
    const portals = await tx.customerPortal.deleteMany({ where: { quoteId: { in: quoteIds } } });
    await tx.jobberQuote.deleteMany({ where: { id: { in: quoteIds } } });
    const clients = await tx.jobberClient.deleteMany({ where: { source: "MOCK", quotes: { none: {} } } });
    await tx.jobberSyncRun.deleteMany({ where: { source: "MOCK" } });
    return { clients: clients.count, quotes: quoteIds.length, portals: portals.count, files: attachments.map((a) => a.blobPathname) };
  });
}
