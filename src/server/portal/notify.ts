import "server-only";

import { after } from "next/server";
import nodemailer from "nodemailer";

import {
  customerChangesEmail,
  customerNotifyAddress,
  guardPortalNotify,
  portalFromHeader,
  portalJobLabel,
  portalStaffMailbox,
  staffSubmissionEmail,
  type PortalMessage,
} from "@/lib/selections/portal-mail";
import { portalLinkExpired } from "@/lib/selections/expiry";
import { parsePortalLocale } from "@/lib/selections/portal-copy";
import { db } from "@/server/db/client";
import { sendEmail } from "@/server/email";
import { emailTransportPlan } from "@/server/mail-plan";
import { portalBaseUrl, revealPortalToken } from "@/server/portal/tokens";

type Outbound = PortalMessage & {
  to: string;
  cc?: string;
  bcc?: string;
  replyTo?: string;
  kind: "submission" | "changes" | "access";
};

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

/**
 * Same transport as contact and estimate mail: SMTP on Vercel (Google Workspace),
 * with the GoDaddy gateway only when EMAIL_GATEWAY=godaddy off Vercel.
 * Failures are logged and never thrown.
 */
async function deliverPortalEmail(message: Outbound): Promise<void> {
  const plan = emailTransportPlan(process.env);
  if (plan === "unconfigured") {
    console.error("[portal-mail] not sent. Set SMTP_USER and SMTP_PASS.");
    return;
  }

  const fromUser = process.env.SMTP_USER?.trim();
  const from = fromUser ? portalFromHeader(fromUser) : undefined;

  if (plan === "gateway-then-smtp") {
    try {
      await sendEmail({
        to: message.to,
        cc: message.cc,
        bcc: message.bcc,
        replyTo: message.replyTo,
        subject: message.subject,
        text: message.text,
        ...(from ? { from } : {}),
      });
      console.info("[portal-mail] sent via platform gateway", message.kind);
      return;
    } catch (error) {
      console.error("[portal-mail] gateway failed; trying SMTP.", errorText(error));
    }
  }

  const config = smtpConfig();
  if (!config) {
    console.error("[portal-mail] not sent. Set SMTP_USER and SMTP_PASS.");
    return;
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
    to: message.to,
    ...(message.cc ? { cc: message.cc } : {}),
    ...(message.bcc ? { bcc: message.bcc } : {}),
    ...(message.replyTo ? { replyTo: message.replyTo } : {}),
    subject: message.subject,
    text: message.text,
  });
  console.info("[portal-mail] sent", message.kind);
}

/** Lookup-page code. Sent only to the address already stored on the Jobber client. */
export function schedulePortalAccessEmail(message: { to: string; subject: string; text: string }): void {
  schedulePortalNotify(() => deliverPortalEmail({ ...message, kind: "access" }));
}

/** Run after the response so a mail failure or a slow SMTP connection cannot fail the action. */
function schedulePortalNotify(task: () => Promise<void>) {
  try {
    after(() => task());
  } catch (error) {
    console.error("[portal-mail] could not schedule notification", error instanceof Error ? error.message : "unknown");
    void task();
  }
}

/** After a customer submits one selection. One email per submit. */
export function scheduleStaffSubmissionNotice(portalId: string, requirementId: string): void {
  schedulePortalNotify(() => notifyStaffOfSubmission(portalId, requirementId));
}

/** Why a changes email must not go out. Null when the portal can still be emailed. */
export async function customerChangesNoticeBlocker(selectionId: string): Promise<string | null> {
  const sel = await db().materialSelection.findUnique({
    where: { id: selectionId },
    select: { requirement: { select: { portal: { select: { status: true, expiresAt: true } } } } },
  });
  const portal = sel?.requirement.portal;
  if (!portal) return "The customer was not emailed because this selection could not be found.";
  if (portal.status !== "PUBLISHED") {
    return "The portal is not published, so the customer was not emailed. Publish the link before they can open it.";
  }
  if (portalLinkExpired(portal.expiresAt)) {
    return "The customer link is expired, so no email was sent. Set a future expiration date, then send the request again.";
  }
  return null;
}

/** After staff send a selection back. */
export function scheduleCustomerChangesNotice(selectionId: string): void {
  schedulePortalNotify(() => notifyCustomerOfChanges(selectionId));
}

async function notifyStaffOfSubmission(portalId: string, requirementId: string): Promise<void> {
  await guardPortalNotify(async () => {
    const req = await db().selectionRequirement.findFirst({
      where: { id: requirementId, portalId },
      select: {
        title: true,
        selection: { select: { id: true } },
        portal: {
          select: {
            title: true,
            quote: { select: { quoteNumber: true, title: true, client: { select: { name: true, email: true } } } },
          },
        },
      },
    });
    if (!req?.selection) {
      console.error("[portal-mail] submission has no selection to link");
      return;
    }
    const quote = req.portal.quote;
    const base = await portalBaseUrl();
    const staff = portalStaffMailbox(process.env);
    const replyTo = customerNotifyAddress(quote.client.email) ?? undefined;
    const message = staffSubmissionEmail({
      customerName: quote.client.name,
      selectionTitle: req.title,
      job: portalJobLabel(quote.title, req.portal.title, quote.quoteNumber),
      adminUrl: `${base}/admin/selections/${req.selection.id}`,
    });
    await deliverPortalEmail({ ...staff, replyTo, ...message, kind: "submission" });
  });
}

/** The customer is pointed at their portal link. */
async function notifyCustomerOfChanges(selectionId: string): Promise<void> {
  await guardPortalNotify(async () => {
    const sel = await db().materialSelection.findUnique({
      where: { id: selectionId },
      select: {
        requirement: {
          select: {
            title: true,
            portal: {
              select: {
                title: true,
                status: true,
                expiresAt: true,
                locale: true,
                tokenEncrypted: true,
                quote: { select: { quoteNumber: true, title: true, client: { select: { name: true, email: true } } } },
              },
            },
          },
        },
        reviews: {
          where: { decision: "CHANGES_REQUESTED" },
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { customerFeedback: true },
        },
      },
    });
    const portal = sel?.requirement.portal;
    const feedback = sel?.reviews[0]?.customerFeedback?.trim();
    if (!portal || !feedback) {
      console.error("[portal-mail] changes request has nothing to send");
      return;
    }
    if (portal.status !== "PUBLISHED" || portalLinkExpired(portal.expiresAt)) {
      console.error("[portal-mail] changes request skipped because the portal is not open");
      return;
    }
    const to = customerNotifyAddress(portal.quote.client.email);
    if (!to) {
      console.error("[portal-mail] customer has no email; changes request not emailed");
      return;
    }
    const token = revealPortalToken(portal.tokenEncrypted);
    if (!token) {
      console.error("[portal-mail] portal link could not be opened for the customer email");
      return;
    }
    const base = await portalBaseUrl();
    const message = customerChangesEmail(
      {
        customerName: portal.quote.client.name,
        selectionTitle: sel.requirement.title,
        job: portalJobLabel(portal.quote.title, portal.title, portal.quote.quoteNumber),
        feedback,
        portalUrl: `${base}/portal/${token}`,
      },
      parsePortalLocale(portal.locale),
    );
    await deliverPortalEmail({ to, ...message, kind: "changes" });
  });
}
