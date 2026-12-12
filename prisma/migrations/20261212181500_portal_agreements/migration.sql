-- Additive. Existing customers, quotes, and portals are unchanged.
-- Representation agreements are a new table. A signed row is never updated back to pending.

-- CreateEnum
CREATE TYPE "AgreementStatus" AS ENUM ('PENDING', 'SIGNED', 'VOIDED');

-- CreateEnum
CREATE TYPE "SignatureMode" AS ENUM ('DRAW', 'TYPE');

-- CreateTable
CREATE TABLE "PortalAgreement" (
    "id" TEXT NOT NULL,
    "portalId" TEXT NOT NULL,
    "status" "AgreementStatus" NOT NULL DEFAULT 'PENDING',
    "title" TEXT NOT NULL,
    "originalBlobPathname" TEXT NOT NULL,
    "originalBlobUrl" TEXT,
    "originalFilename" TEXT NOT NULL,
    "originalSizeBytes" INTEGER NOT NULL,
    "originalSha256" TEXT NOT NULL,
    "signedBlobPathname" TEXT,
    "signedBlobUrl" TEXT,
    "signedSha256" TEXT,
    "signerName" TEXT,
    "signerEmail" TEXT,
    "signatureMode" "SignatureMode",
    "esignConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
    "esignConsentVersion" TEXT,
    "signedAt" TIMESTAMP(3),
    "signerIp" TEXT,
    "signerUserAgent" TEXT,
    "driveFileId" TEXT,
    "driveSyncedAt" TIMESTAMP(3),
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortalAgreement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PortalAgreement_originalBlobPathname_key" ON "PortalAgreement"("originalBlobPathname");

-- CreateIndex
CREATE UNIQUE INDEX "PortalAgreement_signedBlobPathname_key" ON "PortalAgreement"("signedBlobPathname");

-- CreateIndex
CREATE INDEX "PortalAgreement_portalId_status_idx" ON "PortalAgreement"("portalId", "status");

-- CreateIndex
CREATE INDEX "PortalAgreement_createdById_idx" ON "PortalAgreement"("createdById");

-- AddForeignKey
ALTER TABLE "PortalAgreement" ADD CONSTRAINT "PortalAgreement_portalId_fkey" FOREIGN KEY ("portalId") REFERENCES "CustomerPortal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PortalAgreement" ADD CONSTRAINT "PortalAgreement_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "AdminUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;
