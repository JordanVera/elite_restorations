/**
 * Portal link expiry.
 *
 * The date picker stores YYYY-MM-DD at noon UTC (`2026-12-20T12:00:00.000Z`)
 * so the calendar day does not shift across US time zones. Noon UTC is
 * 6:00 AM Central in winter and 7:00 AM Central in summer, so comparing that
 * instant with "now" closed the link on the morning of the expiry date.
 *
 * The stored UTC calendar date is the day the admin picked. The link stays
 * open through the end of that day in America/Chicago (the first instant it
 * is closed is midnight at the start of the next Chicago day). Existing rows
 * keep their stored timestamps; only this reading of them changes.
 */

const CHICAGO = "America/Chicago";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
const MONTHS_ES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"] as const;

/** Suggested expiry when a portal is created: 90 days from today in Chicago. */
export const DEFAULT_PORTAL_EXPIRY_DAYS = 90;

export function suggestedPortalExpiryDate(now = new Date()): string {
  const { year, month, day } = chicagoCalendarDate(now);
  return new Date(Date.UTC(year, month - 1, day + DEFAULT_PORTAL_EXPIRY_DAYS)).toISOString().slice(0, 10);
}

export type CalendarDate = { year: number; month: number; day: number };

function part(parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): number {
  const value = parts.find((entry) => entry.type === type)?.value;
  if (!value) throw new Error(`Missing date part ${type}`);
  const n = Number(value);
  return type === "hour" && n === 24 ? 0 : n;
}

/** Wall-clock date in America/Chicago. */
export function chicagoCalendarDate(instant: Date): CalendarDate {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: CHICAGO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const parts = fmt.formatToParts(instant);
  return { year: part(parts, "year"), month: part(parts, "month"), day: part(parts, "day") };
}

/** Chicago wall clock minus UTC, in milliseconds. CST is -6h, CDT is -5h. */
function chicagoOffsetMs(utcMs: number): number {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: CHICAGO,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const seconds = Math.floor(utcMs / 1000) * 1000;
  const parts = fmt.formatToParts(new Date(seconds));
  const wallAsUtc = Date.UTC(
    part(parts, "year"),
    part(parts, "month") - 1,
    part(parts, "day"),
    part(parts, "hour"),
    part(parts, "minute"),
    part(parts, "second"),
  );
  return wallAsUtc - seconds;
}

/** UTC instant of a real Chicago wall-clock time (not a time skipped by the spring-forward gap). */
export function chicagoWallClock(year: number, month: number, day: number, hour: number, minute: number, second: number): Date {
  const wallAsUtc = Date.UTC(year, month - 1, day, hour, minute, second);
  let utc = wallAsUtc - chicagoOffsetMs(wallAsUtc);
  utc = wallAsUtc - chicagoOffsetMs(utc);
  return new Date(utc);
}

/**
 * First instant the link is closed: midnight America/Chicago on the day after
 * the stored UTC calendar date. Valid through 23:59:59.999 that Chicago day.
 */
export function portalExpiryDeadline(stored: Date): Date {
  const next = new Date(Date.UTC(stored.getUTCFullYear(), stored.getUTCMonth(), stored.getUTCDate() + 1));
  return chicagoWallClock(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate(), 0, 0, 0);
}

export function portalLinkExpired(expiresAt: Date | null | undefined, now = new Date()): boolean {
  if (!expiresAt) return false;
  if (Number.isNaN(expiresAt.getTime())) return true;
  return now.getTime() >= portalExpiryDeadline(expiresAt).getTime();
}

/**
 * Lower bound for a database filter on the stored timestamp.
 * A row is still valid when `expiresAt >=` this instant, which is UTC midnight
 * of today's Chicago calendar date. That matches `portalLinkExpired` for every
 * stored timestamp: the link is open while the Chicago date is on or before
 * the stored UTC date.
 */
export function portalExpiryStoredLowerBound(now = new Date()): Date {
  const { year, month, day } = chicagoCalendarDate(now);
  return new Date(Date.UTC(year, month - 1, day));
}

/** "Link valid through Dec 20, 2026 (11:59 PM CT)". The date is the stored UTC calendar day. */
export function formatPortalExpiry(stored: Date, locale: "en" | "es" = "en"): string {
  if (locale === "es") {
    const label = `${stored.getUTCDate()} ${MONTHS_ES[stored.getUTCMonth()]} ${stored.getUTCFullYear()}`;
    return `El enlace funciona hasta el ${label} (11:59 p.m. CT)`;
  }
  const label = `${MONTHS[stored.getUTCMonth()]} ${stored.getUTCDate()}, ${stored.getUTCFullYear()}`;
  return `Link valid through ${label} (11:59 PM CT)`;
}

/** Same phrase for a YYYY-MM-DD date input. Null when the value is empty or not a real date. */
export function formatPortalExpiryInput(value: string): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const stored = new Date(`${value}T12:00:00.000Z`);
  if (Number.isNaN(stored.getTime()) || stored.toISOString().slice(0, 10) !== value) return null;
  return formatPortalExpiry(stored);
}
