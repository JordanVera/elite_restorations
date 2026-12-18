import "server-only";

import { logActivity } from "@/server/activity";
import { db, type Prisma } from "@/server/db/client";
import { PAGE_SIZE } from "@/lib/admin/list-params";
import { effectiveSigningStatus, type SigningStatus } from "@/lib/signing/access";
import {
  REPRESENTATION_TEMPLATE_VERSION,
  readAgreementDraft,
  splitMailingAddress,
  type AgreementDraft,
  type ParsedSignature,
} from "@/lib/signing/fields";
import { defaultSigningExpiry } from "@/lib/signing/token";
import type { SignedPatch } from "@/lib/signing/complete";
import { issueSigningToken, revealSigningToken, signingPageUrl } from "@/server/signing/tokens";

const EDITABLE: SigningStatus[] = ["DRAFT", "SENT", "VIEWED"];

function jsonDraft(draft: AgreementDraft): Prisma.InputJsonValue {
  return JSON.parse(JSON.stringify(draft)) as Prisma.InputJsonValue;
}

export async function searchSigningQuotes(q: string) {
  const term = q.trim().slice(0, 80);
  const rows = await db().jobberQuote.findMany({
    where: {
      deletedInJobberAt: null,
      ...(term
        ? {
            OR: [
              { quoteNumber: { contains: term, mode: "insensitive" } },
              { title: { contains: term, mode: "insensitive" } },
              { propertyAddress: { contains: term, mode: "insensitive" } },
              { client: { name: { contains: term, mode: "insensitive" } } },
            ],
          }
        : {}),
    },
    orderBy: { syncedAt: "desc" },
    take: 8,
    select: {
      id: true,
      quoteNumber: true,
      title: true,
      propertyAddress: true,
      client: { select: { name: true, email: true, phone: true, address: true } },
    },
  });
  return rows.map((row) => {
    const source = row.propertyAddress?.trim() || row.client.address?.trim() || "";
    const split = splitMailingAddress(source);
    return {
      id: row.id,
      quoteNumber: row.quoteNumber,
      title: row.title,
      clientName: row.client.name,
      phone: row.client.phone ?? "",
      email: row.client.email ?? "",
      propertyAddress: split.cityZip ? split.street : source,
      cityZip: split.cityZip,
    };
  });
}

export async function listSigningRequests(input: { q: string; status: string; page: number }) {
  const q = input.q.trim().slice(0, 100);
  const status = (["DRAFT", "SENT", "VIEWED", "SIGNED", "VOIDED", "EXPIRED"] as const).find((item) => item === input.status);
  const where: Prisma.SigningRequestWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { signerName: { contains: q, mode: "insensitive" } },
            { parties: { some: { name: { contains: q, mode: "insensitive" } } } },
            { jobberQuote: { quoteNumber: { contains: q, mode: "insensitive" } } },
            { fields: { path: ["claimNumber"], string_contains: q } },
            { fields: { path: ["propertyAddress"], string_contains: q } },
            { fields: { path: ["clientNames"], string_contains: q } },
          ],
        }
      : {}),
  };
  const page = Math.max(1, input.page);
  const [total, rows] = await Promise.all([
    db().signingRequest.count({ where }),
    db().signingRequest.findMany({
      where,
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        status: true,
        expiresAt: true,
        signedAt: true,
        updatedAt: true,
        coOwnerEnabled: true,
        fields: true,
        jobberQuote: { select: { quoteNumber: true } },
      },
    }),
  ]);
  const now = new Date();
  return {
    total,
    rows: rows.map((row) => {
      const fields = readAgreementDraft(row.fields);
      return {
        id: row.id,
        status: effectiveSigningStatus(row, now),
        expiresAt: row.expiresAt,
        signedAt: row.signedAt,
        updatedAt: row.updatedAt,
        clientNames: fields.clientNames,
        propertyAddress: fields.propertyAddress,
        claimNumber: fields.claimNumber,
        quoteNumber: row.jobberQuote?.quoteNumber ?? null,
        coOwnerEnabled: row.coOwnerEnabled,
      };
    }),
  };
}

async function syncParties(id: string, draft: AgreementDraft, tx: Prisma.TransactionClient) {
  await tx.signingParty.upsert({
    where: { requestId_role: { requestId: id, role: "CLIENT" } },
    create: {
      requestId: id,
      role: "CLIENT",
      name: draft.clientNames,
      email: draft.email || null,
      phone: draft.phone || null,
    },
    update: { name: draft.clientNames, email: draft.email || null, phone: draft.phone || null },
  });
  if (!draft.coOwnerEnabled) {
    await tx.signingParty.deleteMany({ where: { requestId: id, role: "CO_OWNER" } });
    return;
  }
  await tx.signingParty.upsert({
    where: { requestId_role: { requestId: id, role: "CO_OWNER" } },
    create: { requestId: id, role: "CO_OWNER", name: draft.coOwnerName },
    update: { name: draft.coOwnerName },
  });
}

async function assertQuote(id: string | null): Promise<string | null> {
  if (!id) return null;
  const quote = await db().jobberQuote.findUnique({ where: { id }, select: { id: true } });
  if (!quote) throw new Error("That quote is not in the synced list. Leave the lookup blank and type the client lines.");
  return quote.id;
}

export async function createSigningRequest(draft: AgreementDraft, admin: { id: string; name: string }) {
  const quoteId = await assertQuote(draft.jobberQuoteId);
  const issued = issueSigningToken();
  const row = await db().$transaction(async (tx) => {
    const created = await tx.signingRequest.create({
      data: {
        documentType: "REPRESENTATION",
        templateVersion: REPRESENTATION_TEMPLATE_VERSION,
        tokenHash: issued.tokenHash,
        tokenEncrypted: issued.tokenEncrypted,
        status: "DRAFT",
        expiresAt: defaultSigningExpiry(),
        jobberQuoteId: quoteId,
        fields: jsonDraft({ ...draft, jobberQuoteId: quoteId }),
        coOwnerEnabled: draft.coOwnerEnabled,
        createdById: admin.id,
        parties: {
          create: [
            { role: "CLIENT", name: draft.clientNames, email: draft.email || null, phone: draft.phone || null },
            ...(draft.coOwnerEnabled ? [{ role: "CO_OWNER" as const, name: draft.coOwnerName }] : []),
          ],
        },
      },
    });
    await logActivity(
      { actorType: "ADMIN", actorId: admin.id, actorName: admin.name, action: "signing.created", entityType: "SigningRequest", entityId: created.id },
      tx,
    );
    return created;
  });
  return row.id;
}

export async function updateSigningRequest(id: string, draft: AgreementDraft, admin: { id: string; name: string }) {
  const quoteId = await assertQuote(draft.jobberQuoteId);
  const existing = await db().signingRequest.findUnique({ where: { id }, select: { status: true, expiresAt: true } });
  if (!existing) return { ok: false as const, message: "Agreement not found." };
  const status = effectiveSigningStatus(existing, new Date());
  if (!EDITABLE.includes(status)) return { ok: false as const, message: "This agreement can no longer be edited." };
  await db().$transaction(async (tx) => {
    await tx.signingRequest.update({
      where: { id },
      data: {
        jobberQuoteId: quoteId,
        fields: jsonDraft({ ...draft, jobberQuoteId: quoteId }),
        coOwnerEnabled: draft.coOwnerEnabled,
      },
    });
    await syncParties(id, { ...draft, jobberQuoteId: quoteId }, tx);
    await logActivity(
      { actorType: "ADMIN", actorId: admin.id, actorName: admin.name, action: "signing.updated", entityType: "SigningRequest", entityId: id },
      tx,
    );
  });
  return { ok: true as const, message: "Saved." };
}

export async function sendSigningRequest(id: string, admin: { id: string; name: string }) {
  const row = await db().signingRequest.findUnique({ where: { id }, select: { status: true, expiresAt: true, tokenEncrypted: true } });
  if (!row) return { ok: false as const, message: "Agreement not found." };
  const status = effectiveSigningStatus(row, new Date());
  if (status === "VOIDED" || status === "SIGNED") return { ok: false as const, message: "This agreement cannot be sent." };
  if (status === "EXPIRED") return { ok: false as const, message: "This link is expired. Extend it, then send it." };
  if (status === "DRAFT") {
    await db().signingRequest.update({ where: { id }, data: { status: "SENT" } });
  }
  await logActivity({ actorType: "ADMIN", actorId: admin.id, actorName: admin.name, action: "signing.sent", entityType: "SigningRequest", entityId: id });
  const token = revealSigningToken(row.tokenEncrypted);
  return { ok: true as const, message: "The customer can open the link now.", url: token ? await signingPageUrl(token) : null };
}

export async function voidSigningRequest(id: string, admin: { id: string; name: string }) {
  const row = await db().signingRequest.findUnique({ where: { id }, select: { status: true } });
  if (!row) return { ok: false as const, message: "Agreement not found." };
  if (row.status === "VOIDED") return { ok: true as const, message: "This link is already void." };
  await db().signingRequest.update({ where: { id }, data: { status: "VOIDED" } });
  await logActivity({ actorType: "ADMIN", actorId: admin.id, actorName: admin.name, action: "signing.voided", entityType: "SigningRequest", entityId: id });
  return { ok: true as const, message: "The customer link no longer opens. The record stays here." };
}

export async function rotateSigningRequest(id: string, admin: { id: string; name: string }) {
  const row = await db().signingRequest.findUnique({ where: { id }, select: { status: true } });
  if (!row) return { ok: false as const, message: "Agreement not found." };
  if (row.status === "VOIDED") return { ok: false as const, message: "A void link cannot be rotated." };
  const issued = issueSigningToken();
  await db().signingRequest.update({ where: { id }, data: { tokenHash: issued.tokenHash, tokenEncrypted: issued.tokenEncrypted } });
  await logActivity({ actorType: "ADMIN", actorId: admin.id, actorName: admin.name, action: "signing.rotated", entityType: "SigningRequest", entityId: id });
  return { ok: true as const, message: "New link saved. The previous link no longer opens.", url: await signingPageUrl(issued.token) };
}

export async function extendSigningRequest(id: string, admin: { id: string; name: string }) {
  const row = await db().signingRequest.findUnique({ where: { id }, select: { status: true } });
  if (!row) return { ok: false as const, message: "Agreement not found." };
  if (row.status === "VOIDED" || row.status === "SIGNED") return { ok: false as const, message: "This agreement does not need a new expiration." };
  const expiresAt = defaultSigningExpiry();
  const status = row.status === "EXPIRED" ? "SENT" : row.status === "DRAFT" ? "DRAFT" : row.status;
  await db().signingRequest.update({ where: { id }, data: { expiresAt, status } });
  await logActivity({ actorType: "ADMIN", actorId: admin.id, actorName: admin.name, action: "signing.extended", entityType: "SigningRequest", entityId: id });
  return { ok: true as const, message: "The link now expires in 30 days." };
}

export async function loadSigningRequest(id: string) {
  const row = await db().signingRequest.findUnique({
    where: { id },
    include: {
      parties: true,
      jobberQuote: { select: { id: true, quoteNumber: true, title: true } },
      createdBy: { select: { name: true } },
    },
  });
  if (!row) return null;
  const now = new Date();
  const status = effectiveSigningStatus(row, now);
  if (status === "EXPIRED" && row.status !== "EXPIRED") {
    await db().signingRequest.updateMany({ where: { id, status: { in: ["SENT", "VIEWED"] } }, data: { status: "EXPIRED" } });
  }
  const token = revealSigningToken(row.tokenEncrypted);
  return {
    id: row.id,
    status,
    documentType: row.documentType,
    templateVersion: row.templateVersion,
    expiresAt: row.expiresAt,
    signedAt: row.signedAt,
    signerName: row.signerName,
    signerIp: row.signerIp,
    signerUserAgent: row.signerUserAgent,
    esignConsentVersion: row.esignConsentVersion,
    originalSha256: row.originalSha256,
    signedSha256: row.signedSha256,
    driveFileId: row.driveFileId,
    notifiedAt: row.notifiedAt,
    eliteSignerName: row.eliteSignerName,
    eliteSignedAt: row.eliteSignedAt,
    eliteSignatureMode: row.eliteSignatureMode,
    coOwnerEnabled: row.coOwnerEnabled,
    fields: readAgreementDraft(row.fields),
    quote: row.jobberQuote,
    createdByName: row.createdBy?.name ?? null,
    url: token ? await signingPageUrl(token) : null,
    hasSignedFile: Boolean(row.signedBlobPath),
    parties: row.parties.map((party) => ({ role: party.role, name: party.name, signedAt: party.signedAt, signatureMode: party.signatureMode })),
  };
}

export async function markSigningSigned(id: string, patch: SignedPatch): Promise<"ok" | "conflict"> {
  return db().$transaction(async (tx) => {
    const updated = await tx.signingRequest.updateMany({
      where: { id, status: { in: ["SENT", "VIEWED"] }, expiresAt: { gt: patch.signedAt } },
      data: {
        status: "SIGNED",
        signerName: patch.signerName,
        signedAt: patch.signedAt,
        signerIp: patch.signerIp,
        signerUserAgent: patch.signerUserAgent,
        esignConsentVersion: patch.esignConsentVersion,
        initialDeductible: patch.initials.deductible,
        initialDeductibleAt: patch.signedAt,
        initialEstimateFee: patch.initials.estimateFee,
        initialEstimateFeeAt: patch.signedAt,
        initialLiquidated: patch.initials.liquidated,
        initialLiquidatedAt: patch.signedAt,
        initialDisclosure: patch.initials.disclosure,
        initialDisclosureAt: patch.signedAt,
        originalBlobPath: patch.originalPath,
        originalSha256: patch.originalSha256,
        signedBlobPath: patch.signedPath,
        signedSha256: patch.signedSha256,
      },
    });
    if (updated.count !== 1) return "conflict";
    const meta = {
      signedAt: patch.signedAt,
      signerIp: patch.signerIp,
      signerUserAgent: patch.signerUserAgent,
      consentVersion: patch.esignConsentVersion,
    };
    await writePartySignature(tx, id, "CLIENT", patch.signerName, patch.clientSignature, patch.clientSignaturePath, meta);
    if (patch.coOwnerName && patch.coOwnerSignature) {
      await writePartySignature(tx, id, "CO_OWNER", patch.coOwnerName, patch.coOwnerSignature, patch.coOwnerSignaturePath, meta);
    }
    await logActivity(
      { actorType: "CUSTOMER", actorName: patch.signerName, action: "signing.signed", entityType: "SigningRequest", entityId: id },
      tx,
    );
    return "ok";
  });
}

async function writePartySignature(
  tx: Prisma.TransactionClient,
  id: string,
  role: "CLIENT" | "CO_OWNER" | "ELITE",
  name: string,
  signature: ParsedSignature,
  path: string | null,
  meta: { signedAt: Date; signerIp: string | null; signerUserAgent: string | null; consentVersion: string | null },
) {
  const data = {
    name,
    signatureMode: signature.mode,
    signatureText: signature.mode === "TYPE" ? signature.text : null,
    signatureBlobPath: path,
    esignConsentAccepted: Boolean(meta.consentVersion),
    esignConsentVersion: meta.consentVersion,
    signedAt: meta.signedAt,
    signerIp: meta.signerIp,
    signerUserAgent: meta.signerUserAgent,
  };
  await tx.signingParty.upsert({
    where: { requestId_role: { requestId: id, role } },
    create: { requestId: id, role, ...data },
    update: data,
  });
}

export async function saveCountersignature(
  id: string,
  input: {
    admin: { id: string; name: string };
    signature: ParsedSignature;
    signaturePath: string | null;
    signedSha256: string;
    signedAt: Date;
  },
) {
  await db().$transaction(async (tx) => {
    const updated = await tx.signingRequest.updateMany({
      where: { id, status: "SIGNED" },
      data: {
        eliteSignerName: input.admin.name,
        eliteSignedAt: input.signedAt,
        eliteSignatureMode: input.signature.mode,
        eliteSignedById: input.admin.id,
        signedSha256: input.signedSha256,
      },
    });
    if (updated.count !== 1) throw new Error("This agreement is not signed yet.");
    await writePartySignature(tx, id, "ELITE", input.admin.name, input.signature, input.signaturePath, {
      signedAt: input.signedAt,
      signerIp: null,
      signerUserAgent: null,
      consentVersion: null,
    });
    await logActivity(
      {
        actorType: "ADMIN",
        actorId: input.admin.id,
        actorName: input.admin.name,
        action: "signing.countersigned",
        entityType: "SigningRequest",
        entityId: id,
      },
      tx,
    );
  });
}

export async function signingFileRecord(id: string) {
  return db().signingRequest.findUnique({
    where: { id },
    select: { id: true, status: true, fields: true, originalBlobPath: true, signedBlobPath: true, signerName: true, signedAt: true },
  });
}
