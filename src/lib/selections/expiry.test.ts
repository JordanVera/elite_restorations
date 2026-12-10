import assert from "node:assert/strict";
import test from "node:test";

import { portalSettingsInput } from "@/server/portal/schemas";

import { portalAccess } from "./access";
import {
  chicagoWallClock,
  formatPortalExpiry,
  formatPortalExpiryInput,
  portalExpiryDeadline,
  portalExpiryStoredLowerBound,
  portalLinkExpired,
} from "./expiry";

const noon = (day: string) => new Date(`${day}T12:00:00.000Z`);

test("a chosen date is stored at noon UTC, which is morning in Chicago", () => {
  const parsed = portalSettingsInput.parse({
    title: "Kitchen",
    welcomeMessage: "",
    showAllowances: false,
    expiresAt: "2026-12-20",
  });
  assert.equal(parsed.expiresAt?.toISOString(), "2026-12-20T12:00:00.000Z");
  // Noon UTC in December is 6:00 AM CST. That was the old cutoff.
  assert.equal(chicagoWallClock(2026, 12, 20, 6, 0, 0).toISOString(), "2026-12-20T12:00:00.000Z");
});

test("Chicago midnight follows CST and CDT, including the 2026 DST edges", () => {
  assert.equal(chicagoWallClock(2026, 12, 21, 0, 0, 0).toISOString(), "2026-12-21T06:00:00.000Z");
  assert.equal(chicagoWallClock(2026, 6, 2, 0, 0, 0).toISOString(), "2026-06-02T05:00:00.000Z");
  // Spring forward is 2:00 AM on March 8, so the next midnight is already CDT.
  assert.equal(portalExpiryDeadline(noon("2026-03-08")).toISOString(), "2026-03-09T05:00:00.000Z");
  // Fall back is 2:00 AM on November 1, so the next midnight is CST.
  assert.equal(portalExpiryDeadline(noon("2026-11-01")).toISOString(), "2026-11-02T06:00:00.000Z");
});

test("a link set for Dec 20 stays open through 11:59 PM Central and closes at midnight", () => {
  const stored = noon("2026-12-20");
  const stillMorning = new Date("2026-12-20T12:30:00.000Z"); // 6:30 AM CST, the old bug
  const lastMoment = new Date("2026-12-21T05:59:59.999Z");
  const midnight = new Date("2026-12-21T06:00:00.000Z");

  assert.equal(portalLinkExpired(stored, stillMorning), false);
  assert.equal(portalLinkExpired(stored, lastMoment), false);
  assert.equal(portalLinkExpired(stored, midnight), true);
  assert.equal(portalAccess({ status: "PUBLISHED", expiresAt: stored }, stillMorning), "open");
  assert.equal(portalAccess({ status: "PUBLISHED", expiresAt: stored }, midnight), "expired");
  assert.equal(formatPortalExpiry(stored), "Link valid through Dec 20, 2026 (11:59 PM CT)");
});

test("summer dates use CDT, so June 1 lasts until 05:00 UTC the next day", () => {
  const stored = noon("2026-06-01");
  assert.equal(portalExpiryDeadline(stored).toISOString(), "2026-06-02T05:00:00.000Z");
  assert.equal(portalLinkExpired(stored, new Date("2026-06-01T12:00:00.000Z")), false);
  assert.equal(portalLinkExpired(stored, new Date("2026-06-02T04:59:59.999Z")), false);
  assert.equal(portalLinkExpired(stored, new Date("2026-06-02T05:00:00.000Z")), true);
});

test("the database cutoff matches the Chicago end-of-day check across DST", () => {
  const samples = [
    noon("2026-12-20"),
    noon("2026-06-01"),
    noon("2026-03-08"),
    noon("2026-11-01"),
    new Date("2026-12-20T00:00:00.000Z"),
  ];
  const moments = [
    "2026-12-20T12:30:00.000Z",
    "2026-12-21T05:59:59.999Z",
    "2026-12-21T06:00:00.000Z",
    "2026-06-01T12:00:00.000Z",
    "2026-06-02T04:59:59.999Z",
    "2026-06-02T05:00:00.000Z",
    "2026-03-09T04:59:59.999Z",
    "2026-03-09T05:00:00.000Z",
    "2026-11-02T05:59:59.999Z",
    "2026-11-02T06:00:00.000Z",
  ].map((value) => new Date(value));

  for (const stored of samples) {
    for (const now of moments) {
      const expired = portalLinkExpired(stored, now);
      const filteredOut = stored.getTime() < portalExpiryStoredLowerBound(now).getTime();
      assert.equal(expired, filteredOut, `${stored.toISOString()} @ ${now.toISOString()}`);
    }
  }
});

test("no expiry date stays open, and a blank date input has no phrase", () => {
  assert.equal(portalLinkExpired(null, new Date("2026-12-21T06:00:00.000Z")), false);
  assert.equal(portalAccess({ status: "PUBLISHED", expiresAt: null }, new Date("2026-12-21T06:00:00.000Z")), "open");
  assert.equal(portalAccess({ status: "DRAFT", expiresAt: null }), "unpublished");
  assert.equal(portalAccess({ status: "REVOKED", expiresAt: null }), "revoked");
  assert.equal(formatPortalExpiryInput(""), null);
  assert.equal(formatPortalExpiryInput("2026-02-31"), null);
  assert.equal(formatPortalExpiryInput("2026-12-20"), "Link valid through Dec 20, 2026 (11:59 PM CT)");
});
