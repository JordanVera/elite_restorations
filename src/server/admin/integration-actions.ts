"use server";

import { revalidatePath } from "next/cache";

import { logActivity } from "@/server/activity";
import { assertAdmin } from "@/server/auth/session";
import { db } from "@/server/db/client";
import { jobberGraphql } from "@/server/jobber/graphql";
import { purgeMockData, runJobberSync } from "@/server/jobber/import";
import { jobberMode } from "@/server/jobber/mode";
import { missingSchemaFields, SCHEMA_CHECK_QUERY } from "@/server/jobber/queries";
import { liveReader, mockReader } from "@/server/jobber/reader";
import { disconnectJobber } from "@/server/jobber/tokens";
import { retryUnprocessedWebhooks } from "@/server/jobber/webhook-handler";
import { deleteFiles } from "@/server/portal/storage";
import { safeLog } from "@/server/safe-log";

export type ActionResult = { ok: boolean; message: string };

function refresh() {
  revalidatePath("/admin", "layout");
}

export async function syncJobberAction(): Promise<ActionResult> {
  const admin = await assertAdmin("manage_integrations");
  const reader = jobberMode() === "mock" ? mockReader() : liveReader();
  await retryUnprocessedWebhooks().catch(() => undefined);
  const result = await runJobberSync({ reader, startedById: admin.id });
  refresh();
  if (result.status === "BUSY") {
    return { ok: false, message: "A sync is already running. Wait for it to finish before starting another." };
  }
  if (result.status === "FAILED") return { ok: false, message: `Sync failed: ${result.error ?? "unknown error"}` };
  const counts = `${result.clientsSynced} customers and ${result.quotesSynced} quotes`;
  const skipped = result.skipped ? ` ${result.skipped} quote${result.skipped === 1 ? "" : "s"} skipped.` : "";
  if (result.status === "PARTIAL" && result.resumable) {
    return { ok: true, message: `Synced ${counts} so far.${skipped} Click Sync again to continue.` };
  }
  if (result.status === "PARTIAL") {
    return { ok: true, message: `Sync finished with skips: ${counts}.${skipped} ${result.error ?? ""}`.trim() };
  }
  return {
    ok: true,
    message: reader.source === "MOCK" ? `Loaded demo data: ${counts}.` : `Sync finished: ${counts}.`,
  };
}

/** Starts the quotes step over on the latest failed or partial run. */
export async function retryQuotesSyncAction(): Promise<ActionResult> {
  await assertAdmin("manage_integrations");
  const source = jobberMode() === "mock" ? "MOCK" : "JOBBER";
  const latest = await db().jobberSyncRun.findFirst({ where: { source }, orderBy: { startedAt: "desc" } });
  if (!latest || (latest.status !== "FAILED" && latest.status !== "PARTIAL")) {
    return { ok: false, message: "There is no failed sync to retry from quotes." };
  }
  await db().jobberSyncRun.update({
    where: { id: latest.id },
    data: { phase: "quotes", cursor: null, status: "FAILED", error: null, finishedAt: new Date(), claimedAt: null },
  });
  return syncJobberAction();
}

export async function disconnectJobberAction(): Promise<ActionResult> {
  const admin = await assertAdmin("manage_integrations");
  await disconnectJobber();
  await logActivity({
    actorType: "ADMIN",
    actorId: admin.id,
    actorName: admin.name,
    action: "jobber.disconnected",
    entityType: "JobberConnection",
    entityId: "jobber",
  });
  refresh();
  return { ok: true, message: "Stored Jobber tokens were removed from this site." };
}

export async function checkJobberSchemaAction(): Promise<ActionResult> {
  await assertAdmin("manage_integrations");
  if (jobberMode() === "mock") return { ok: false, message: "Schema check needs a live Jobber connection." };
  try {
    const result = await jobberGraphql<Parameters<typeof missingSchemaFields>[0]>(SCHEMA_CHECK_QUERY, {}, { retries: 1 });
    const missing = missingSchemaFields(result);
    return missing.length
      ? { ok: false, message: `Jobber's schema is missing fields this site reads: ${missing.join(", ")}` }
      : { ok: true, message: "Every field this site reads exists in the live Jobber schema." };
  } catch (error) {
    return { ok: false, message: `Schema check failed: ${safeLog(error)}` };
  }
}

export async function purgeMockDataAction(): Promise<ActionResult> {
  await assertAdmin("manage_integrations");
  const removed = await purgeMockData();
  await deleteFiles(removed.files);
  refresh();
  return {
    ok: true,
    message: `Removed ${removed.clients} demo customers, ${removed.quotes} demo quotes, and ${removed.portals} demo portals.`,
  };
}
