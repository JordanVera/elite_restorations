import "server-only";

import { logActivity } from "@/server/activity";
import { db } from "@/server/db/client";
import { refreshFromJobber } from "@/server/jobber/import";
import { liveReader } from "@/server/jobber/reader";
import { parseWebhookEvent, webhookAction, type WebhookEvent } from "@/server/jobber/webhook";
import { safeLog } from "@/server/safe-log";

async function applyEvent(event: WebhookEvent): Promise<void> {
  const action = webhookAction(event);
  if (action.type === "ignore") return;

  const connection = await db().jobberConnection.findUnique({ where: { id: "jobber" }, select: { accountId: true } });
  if (connection?.accountId && connection.accountId !== event.accountId) return;

  if (action.type === "refresh-quote") await refreshFromJobber("quote", action.id, liveReader());
  else if (action.type === "refresh-client") await refreshFromJobber("client", action.id, liveReader());
  else if (action.type === "remove-quote") {
    await db().jobberQuote.updateMany({ where: { jobberId: action.id }, data: { deletedInJobberAt: new Date() } });
  } else if (action.type === "remove-client") {
    await db().jobberClient.updateMany({ where: { jobberId: action.id }, data: { deletedInJobberAt: new Date() } });
  } else if (action.type === "disconnect") {
    await db().jobberConnection.updateMany({
      where: { id: "jobber" },
      data: { status: "DISCONNECTED", lastError: "The app was disconnected in Jobber." },
    });
  }
  await logActivity({
    actorType: "SYSTEM",
    action: "jobber.webhook",
    entityType: "JobberWebhook",
    entityId: event.itemId,
    metadata: { topic: event.topic },
  });
}

/** Applies one stored event and records success or the error so it can be retried. */
export async function processWebhookRecord(id: string): Promise<void> {
  const row = await db().jobberWebhookEvent.findUnique({ where: { id } });
  if (!row || row.processedAt) return;
  await db().jobberWebhookEvent.update({ where: { id }, data: { attempts: { increment: 1 } } });
  try {
    const event = parseWebhookEvent(JSON.stringify(row.payload));
    if (!event) throw new Error("Stored webhook payload could not be read.");
    await applyEvent(event);
    await db().jobberWebhookEvent.update({ where: { id }, data: { processedAt: new Date(), lastError: null } });
  } catch (error) {
    const message = safeLog(error).slice(0, 500);
    await db().jobberWebhookEvent.update({ where: { id }, data: { lastError: message } }).catch(() => undefined);
    console.error("[jobber] webhook processing failed", row.topic, message);
  }
}

/** Replays verified events that never finished. Called after a new webhook and before a sync. */
export async function retryUnprocessedWebhooks(limit = 10): Promise<number> {
  const rows = await db().jobberWebhookEvent.findMany({
    where: { processedAt: null, attempts: { lt: 5 } },
    orderBy: { receivedAt: "asc" },
    take: limit,
    select: { id: true },
  });
  for (const row of rows) await processWebhookRecord(row.id);
  return rows.length;
}
