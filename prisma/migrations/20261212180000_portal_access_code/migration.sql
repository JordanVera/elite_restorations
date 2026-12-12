-- Customer portal lookup codes and lockout rows. Existing portal rows are kept.

CREATE TABLE "PortalAccessCode" (
    "id" TEXT NOT NULL,
    "portalId" TEXT NOT NULL,
    "codeHash" TEXT NOT NULL,
    "linkTokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "usedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PortalAccessCode_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PortalAccessCode_linkTokenHash_key" ON "PortalAccessCode"("linkTokenHash");
CREATE INDEX "PortalAccessCode_portalId_createdAt_idx" ON "PortalAccessCode"("portalId", "createdAt");
CREATE INDEX "PortalAccessCode_expiresAt_idx" ON "PortalAccessCode"("expiresAt");
CREATE INDEX "PortalAccessCode_createdAt_idx" ON "PortalAccessCode"("createdAt");

ALTER TABLE "PortalAccessCode" ADD CONSTRAINT "PortalAccessCode_attempts_check" CHECK ("attempts" >= 0);
ALTER TABLE "PortalAccessCode" ADD CONSTRAINT "PortalAccessCode_portalId_fkey" FOREIGN KEY ("portalId") REFERENCES "CustomerPortal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

CREATE TABLE "PortalLookupAttempt" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "success" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PortalLookupAttempt_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "PortalLookupAttempt_key_createdAt_idx" ON "PortalLookupAttempt"("key", "createdAt");
