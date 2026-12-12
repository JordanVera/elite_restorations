-- Portal documents: private files for a customer portal, plus Google Drive backup status.
-- Idempotent so a retry or a partially applied migration does not fail.

ALTER TABLE "CustomerPortal" ADD COLUMN IF NOT EXISTS "googleDriveFolderId" TEXT;

DO $$ BEGIN
  CREATE TYPE "PortalDocumentCategory" AS ENUM (
    'CONTRACT',
    'WARRANTY',
    'COMPLETION_CERTIFICATE',
    'PERMIT',
    'SIGNED_AGREEMENT',
    'OTHER'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE "PortalDriveSyncStatus" AS ENUM (
    'NOT_CONFIGURED',
    'PENDING',
    'SYNCED',
    'FAILED'
  );
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS "PortalDocument" (
    "id" TEXT NOT NULL,
    "portalId" TEXT NOT NULL,
    "category" "PortalDocumentCategory" NOT NULL DEFAULT 'OTHER',
    "title" TEXT NOT NULL,
    "notes" TEXT,
    "customerVisible" BOOLEAN NOT NULL DEFAULT true,
    "fileName" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "blobPathname" TEXT NOT NULL,
    "sha256" TEXT NOT NULL,
    "uploadedBy" TEXT,
    "driveFileId" TEXT,
    "driveFolderId" TEXT,
    "driveWebViewLink" TEXT,
    "driveSyncStatus" "PortalDriveSyncStatus" NOT NULL DEFAULT 'NOT_CONFIGURED',
    "driveSyncedAt" TIMESTAMP(3),
    "driveError" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortalDocument_pkey" PRIMARY KEY ("id")
);

CREATE INDEX IF NOT EXISTS "PortalDocument_portalId_idx" ON "PortalDocument"("portalId");

CREATE INDEX IF NOT EXISTS "PortalDocument_portalId_customerVisible_category_idx" ON "PortalDocument"("portalId", "customerVisible", "category");

DO $$ BEGIN
  ALTER TABLE "PortalDocument"
    ADD CONSTRAINT "PortalDocument_portalId_fkey"
    FOREIGN KEY ("portalId") REFERENCES "CustomerPortal"("id")
    ON DELETE CASCADE ON UPDATE CASCADE;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;
