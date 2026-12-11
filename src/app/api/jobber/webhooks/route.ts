import { after, NextResponse, type NextRequest } from "next/server";

import { db } from "@/server/db/client";
import { jobberClientSecret, jobberWebhooksEnabled } from "@/server/jobber/config";
import { jobberMode } from "@/server/jobber/mode";
import { processWebhookRecord, retryUnprocessedWebhooks } from "@/server/jobber/webhook-handler";
import { createDeduper, parseWebhookEvent, verifyJobberWebhook } from "@/server/jobber/webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const isDuplicate = createDeduper();

/**
 * Jobber webhooks. Jobber expects a response within 1 second, so the
 * signature is checked and the event is stored before the 200. The re-fetch
 * runs after the response. A failed handler leaves processedAt empty.
 */
export async function POST(request: NextRequest) {
  const secret = jobberClientSecret();
  if (!secret) return NextResponse.json({ error: "not configured" }, { status: 503 });

  const raw = await request.text();
  if (raw.length > 64_000) return NextResponse.json({ error: "too large" }, { status: 413 });
  if (!verifyJobberWebhook(raw, request.headers.get("x-jobber-hmac-sha256"), secret)) {
    return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  }

  const event = parseWebhookEvent(raw);
  if (!event) return NextResponse.json({ error: "unrecognized payload" }, { status: 400 });

  let payload: unknown = {};
  try {
    payload = JSON.parse(raw) as unknown;
  } catch {
    payload = { raw: raw.slice(0, 2000) };
  }
  const stored = await db().jobberWebhookEvent.create({
    data: { topic: event.topic, payload: payload as object },
    select: { id: true },
  });

  const skip = !jobberWebhooksEnabled() || jobberMode() !== "live" || isDuplicate(event);
  if (skip) {
    await db().jobberWebhookEvent.update({
      where: { id: stored.id },
      data: { processedAt: new Date(), lastError: null },
    });
    return NextResponse.json({ ok: true });
  }

  after(async () => {
    await processWebhookRecord(stored.id);
    await retryUnprocessedWebhooks().catch((error) => {
      console.error("[jobber] webhook retry pass failed", error instanceof Error ? error.message : "error");
    });
  });

  return NextResponse.json({ ok: true });
}
