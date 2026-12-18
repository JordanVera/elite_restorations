/**
 * Texas three-day cancellation dates.
 * A business day is Monday through Saturday, skipping Sundays and federal
 * holidays. When a holiday falls on Sunday, the observed Monday is skipped
 * too. A holiday that falls on Saturday is skipped that Saturday. The Friday
 * before it still counts.
 */

export type CivilDate = { year: number; month: number; day: number };

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function chicagoCivil(date: Date): CivilDate {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return { year: read("year"), month: read("month"), day: read("day") };
}

export function parseIsoDate(value: string): CivilDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (utc.getUTCFullYear() !== year || utc.getUTCMonth() !== month - 1 || utc.getUTCDate() !== day) return null;
  return { year, month, day };
}

export function formatLongDate(date: CivilDate): string {
  return `${MONTHS[date.month - 1]} ${date.day}, ${date.year}`;
}

export function formatSlashDate(date: CivilDate): string {
  return `${date.month}/${date.day}/${date.year}`;
}

export function formatShortDate(date: CivilDate): string {
  return `${date.month}/${date.day}/${String(date.year).slice(-2)}`;
}

function utcDate(date: CivilDate): Date {
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}

function fromUtc(date: Date): CivilDate {
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
}

export function addCalendarDays(date: CivilDate, days: number): CivilDate {
  const next = utcDate(date);
  next.setUTCDate(next.getUTCDate() + days);
  return fromUtc(next);
}

function weekday(date: CivilDate): number {
  return utcDate(date).getUTCDay();
}

function nthWeekday(year: number, month: number, dow: number, n: number): number {
  const firstDow = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  return 1 + ((dow - firstDow + 7) % 7) + (n - 1) * 7;
}

function lastWeekday(year: number, month: number, dow: number): number {
  const last = new Date(Date.UTC(year, month, 0));
  const delta = (last.getUTCDay() - dow + 7) % 7;
  return last.getUTCDate() - delta;
}

function same(date: CivilDate, year: number, month: number, day: number): boolean {
  return date.year === year && date.month === month && date.day === day;
}

/** Federal holiday dates for the year, including a Monday observed for a Sunday holiday. */
export function federalHolidays(year: number): CivilDate[] {
  const fixed = [
    { year, month: 1, day: 1 },
    { year, month: 6, day: 19 },
    { year, month: 7, day: 4 },
    { year, month: 11, day: 11 },
    { year, month: 12, day: 25 },
  ];
  const floating = [
    { year, month: 1, day: nthWeekday(year, 1, 1, 3) },
    { year, month: 2, day: nthWeekday(year, 2, 1, 3) },
    { year, month: 5, day: lastWeekday(year, 5, 1) },
    { year, month: 9, day: nthWeekday(year, 9, 1, 1) },
    { year, month: 10, day: nthWeekday(year, 10, 1, 2) },
    { year, month: 11, day: nthWeekday(year, 11, 4, 4) },
  ];
  const days = [...fixed, ...floating];
  const observed: CivilDate[] = [];
  for (const day of days) {
    if (weekday(day) === 0) observed.push(addCalendarDays(day, 1));
  }
  return [...days, ...observed];
}

export function isFederalHoliday(date: CivilDate): boolean {
  return federalHolidays(date.year).some((holiday) => same(date, holiday.year, holiday.month, holiday.day));
}

export function isBusinessDay(date: CivilDate): boolean {
  if (weekday(date) === 0) return false;
  return !isFederalHoliday(date);
}

/** The civil date that is `count` business days after `start`. The start date is not counted. */
export function addBusinessDays(start: CivilDate, count: number): CivilDate {
  let cursor = start;
  let left = count;
  while (left > 0) {
    cursor = addCalendarDays(cursor, 1);
    if (isBusinessDay(cursor)) left -= 1;
  }
  return cursor;
}

export function cancellationDate(signedAt: Date): { transaction: CivilDate; cancelBy: CivilDate } {
  const transaction = chicagoCivil(signedAt);
  return { transaction, cancelBy: addBusinessDays(transaction, 3) };
}
