import "server-only";

import { after } from "next/server";
import nodemailer from "nodemailer";

import { syncSignedAgreementToDrive } from "@/lib/agreements/drive";
import { readAgreementDraft } from "@/lib/signing/fields";
import { signingNotice } from "@/lib/signing/notice";
import { portalFromHeader, portalStaffMailbox } from "@/lib/selections/portal-mail";
import { db } from "@/server/db/client";
import { sendEmail } from "@/server/email";
import { emailTransportPlan } from "@/server/mail-plan";
import { signingAdminUrl } from "@/server/signing/tokens";

function smtpConfig() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim().replace(/\s+/g, "");
  if (!user || !pass) return null;
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  return { user, pass, host, port };
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : "unknown";
}

async function deliverStaffNotice(message: { subject: string; text: string }): Promise<boolean> {
  const mailbox = portalStaffMailbox(process.env);
  const plan = emailTransportPlan(process.env);
  if (plan === "unconfigured") {
    console.error("[signing-mail] not sent. Set SMTP_USER and SMTP_PASS.");
    return false;
  }
  const fromUser = process.env.SMTP_USER?.trim();
  const from = fromUser ? portalFromHeader(fromUser) : undefined;
  if (plan === "gateway-then-smtp") {
    try {
      await sendEmail({ to: mailbox.to, cc: mailbox.cc, bcc: mailbox.bcc, subject: message.subject, text: message.text, ...(from ? { from } : {}) });
      return true;
    } catch (error) {
      console.error("[signing-mail] gateway failed; trying SMTP.", errorText(error));
    }
  }
  const config = smtpConfig();
  if (!config) {
    console.error("[signing-mail] not sent. Set SMTP_USER and SMTP_PASS.");
    return false;
  }
  const transport = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 20_000,
  });
  await transport.sendMail({
    from: portalFromHeader(config.user),
    to: mailbox.to,
    ...(mailbox.cc ? { cc: mailbox.cc } : {}),
    ...(mailbox.bcc ? { bcc: mailbox.bcc } : {}),
    subject: message.subject,
    text: message.text,
  });
  return true;
}

async function sendSigningNotice(id: string): Promise<void> {
  const row = await db().signingRequest.findUnique({ where: { id }, select: { id: true, status: true, fields: true, signedAt: true, notifiedAt: true } });
  if (!row || row.status !== "SIGNED" || !row.signedAt || row.notifiedAt) return;
  const fields = readAgreementDraft(row.fields);
  const message = signingNotice({
    id: row.id,
    adminUrl: await signingAdminUrl(row.id),
    clientNames: fields.clientNames,
    propertyAddress: fields.propertyAddress,
    cityZip: fields.cityZip,
    insuranceCarrier: fields.insuranceCarrier,
    claimNumber: fields.claimNumber,
    signedAt: row.signedAt,
  });
  const sent = await deliverStaffNotice(message);
  if (!sent) return;
  await db().signingRequest.updateMany({ where: { id: row.id, notifiedAt: null }, data: { notifiedAt: new Date() } });
}

async function backupSignedPdf(input: { id: string; filename: string; bytes: Uint8Array }): Promise<void> {
  const drive = await syncSignedAgreementToDrive({ filename: input.filename, bytes: input.bytes, title: "Representation agreement" });
  if (!drive.synced) return;
  await db().signingRequest.update({ where: { id: input.id }, data: { driveFileId: drive.fileId } });
}

/** Mail and Drive run after the signature response. The customer is not emailed. */
export function scheduleSigningFollowUp(input: { id: string; filename: string; bytes: Uint8Array }): void {
  const task = async () => {
    await sendSigningNotice(input.id).catch((error) => console.error("[signing-mail] failed", errorText(error)));
    await backupSignedPdf(input).catch((error) => console.error("[signing-drive] failed", errorText(error)));
  };
  try {
    after(() => task());
  } catch (error) {
    console.error("[signing] could not schedule follow-up", errorText(error));
    void task();
  }
}
