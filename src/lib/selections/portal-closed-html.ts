import { site } from "@/lib/site";
import { portalCopy, type PortalLocale } from "@/lib/selections/portal-copy";
import { isPortalClosedReason, portalClosedStatus, type PortalClosedReason } from "@/lib/selections/portal-http";

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char);
}

export function portalClosedDocument(reason: PortalClosedReason, locale: PortalLocale): { status: 404 | 410; html: string } {
  const copy = portalCopy(locale);
  const closed = copy.closed[reason];
  const html = `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${escapeHtml(closed.title)}</title>
</head>
<body style="font-family: Georgia, serif; max-width: 36rem; margin: 4rem auto; padding: 0 1rem; color: #1c1917;">
  <h1>${escapeHtml(closed.title)}</h1>
  <p>${escapeHtml(closed.body)}</p>
  <p>
    <a href="${escapeHtml(site.phone.href)}">${escapeHtml(site.phone.display)}</a>
    ·
    <a href="${escapeHtml(site.phone.sms)}">${escapeHtml(copy.header.text)}</a>
    ·
    <a href="mailto:${escapeHtml(site.email)}">${escapeHtml(copy.emailUs)}</a>
  </p>
</body>
</html>`;
  return { status: portalClosedStatus(reason), html };
}

export function closedReasonFromQuery(value: string | null): PortalClosedReason {
  return isPortalClosedReason(value) ? value : "invalid";
}
