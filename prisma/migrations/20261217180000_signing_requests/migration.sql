-- Standalone /sign/[token] requests. Customer portals and portal agreements are unchanged.

-- CreateEnum
CREATE TYPE "SigningDocumentType" AS ENUM ('REPRESENTATION', 'CONSTRUCTION');

-- CreateEnum
CREATE TYPE "SigningRequestStatus" AS ENUM ('DRAFT', 'SENT', 'VIEWED', 'SIGNED', 'VOIDED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "SigningPartyRole" AS ENUM ('CLIENT', 'CO_OWNER', 'ELITE');

-- CreateTable
CREATE TABLE "SigningRequest" (
    "id" TEXT NOT NULL,
    "documentType" "SigningDocumentType" NOT NULL,
    "templateVersion" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "tokenEncrypted" TEXT NOT NULL,
    "status" "SigningRequestStatus" NOT NULL DEFAULT 'DRAFT',
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "jobberQuoteId" TEXT,
    "fields" JSONB NOT NULL,
    "coOwnerEnabled" BOOLEAN NOT NULL DEFAULT false,
    "esignConsentVersion" TEXT,
    "signerName" TEXT,
    "signedAt" TIMESTAMP(3),
    "signerIp" TEXT,
    "signerUserAgent" TEXT,
    "initialDeductible" TEXT,
    "initialDeductibleAt" TIMESTAMP(3),
    "initialEstimateFee" TEXT,
    "initialEstimateFeeAt" TIMESTAMP(3),
    "initialLiquidated" TEXT,
    "initialLiquidatedAt" TIMESTAMP(3),
    "initialDisclosure" TEXT,
    "initialDisclosureAt" TIMESTAMP(3),
    "originalBlobPath" TEXT,
    "originalSha256" TEXT,
    "signedBlobPath" TEXT,
    "signedSha256" TEXT,
    "driveFileId" TEXT,
    "notifiedAt" TIMESTAMP(3),
    "eliteSignerName" TEXT,
    "eliteSignedAt" TIMESTAMP(3),
    "eliteSignatureMode" "SignatureMode",
    "eliteSignedById" TEXT,
    "createdById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SigningRequest_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SigningParty" (
    "id" TEXT NOT NULL,
    "requestId" TEXT NOT NULL,
    "role" "SigningPartyRole" NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "phone" TEXT,
    "signatureMode" "SignatureMode",
    "signatureText" TEXT,
    "signatureBlobPath" TEXT,
    "esignConsentAccepted" BOOLEAN NOT NULL DEFAULT false,
    "esignConsentVersion" TEXT,
    "signedAt" TIMESTAMP(3),
    "signerIp" TEXT,
    "signerUserAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SigningParty_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SigningRequest_tokenHash_key" ON "SigningRequest"("tokenHash");

-- CreateIndex
CREATE UNIQUE INDEX "SigningRequest_originalBlobPath_key" ON "SigningRequest"("originalBlobPath");

-- CreateIndex
CREATE UNIQUE INDEX "SigningRequest_signedBlobPath_key" ON "SigningRequest"("signedBlobPath");

-- CreateIndex
CREATE INDEX "SigningRequest_status_expiresAt_idx" ON "SigningRequest"("status", "expiresAt");

-- CreateIndex
CREATE INDEX "SigningRequest_jobberQuoteId_idx" ON "SigningRequest"("jobberQuoteId");

-- CreateIndex
CREATE INDEX "SigningRequest_createdById_idx" ON "SigningRequest"("createdById");

-- CreateIndex
CREATE INDEX "SigningParty_requestId_idx" ON "SigningParty"("requestId");

-- CreateIndex
CREATE UNIQUE INDEX "SigningParty_requestId_role_key" ON "SigningParty"("requestId", "role");

-- AddForeignKey
ALTER TABLE "SigningRequest" ADD CONSTRAINT "SigningRequest_jobberQuoteId_fkey" FOREIGN KEY ("jobberQuoteId") REFERENCES "JobberQuote"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SigningRequest" ADD CONSTRAINT "SigningRequest_eliteSignedById_fkey" FOREIGN KEY ("eliteSignedById") REFERENCES "AdminUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SigningRequest" ADD CONSTRAINT "SigningRequest_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "AdminUser"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SigningParty" ADD CONSTRAINT "SigningParty_requestId_fkey" FOREIGN KEY ("requestId") REFERENCES "SigningRequest"("id") ON DELETE CASCADE ON UPDATE CASCADE;
