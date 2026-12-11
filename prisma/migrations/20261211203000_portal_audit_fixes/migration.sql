-- Additive portal audit fixes. Existing customer, quote, and portal rows are kept.

ALTER TABLE "JobberSyncRun" ADD COLUMN "skipped" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "JobberSyncRun" ADD COLUMN "skippedIds" JSONB;
ALTER TABLE "JobberSyncRun" ADD COLUMN "claimedAt" TIMESTAMP(3);
ALTER TABLE "JobberSyncRun" ADD COLUMN "updatedSince" TIMESTAMP(3);

ALTER TABLE "JobberClient" ADD COLUMN "deletedInJobberAt" TIMESTAMP(3);
ALTER TABLE "JobberQuote" ADD COLUMN "deletedInJobberAt" TIMESTAMP(3);

ALTER TABLE "CustomerPortal" ADD COLUMN "locale" TEXT NOT NULL DEFAULT 'en';

ALTER TABLE "SelectionRequirement" ADD COLUMN "archivedAt" TIMESTAMP(3);

CREATE TABLE "JobberWebhookEvent" (
    "id" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "payload" JSONB NOT NULL,
    "receivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),
    "lastError" TEXT,
    "attempts" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "JobberWebhookEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "JobberWebhookEvent_receivedAt_idx" ON "JobberWebhookEvent"("receivedAt");
CREATE INDEX "JobberWebhookEvent_processedAt_idx" ON "JobberWebhookEvent"("processedAt");
