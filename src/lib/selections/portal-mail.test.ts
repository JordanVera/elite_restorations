import assert from "node:assert/strict";
import test from "node:test";

import { site } from "@/lib/site";

import {
  PORTAL_MAIL_BRAND,
  customerChangesEmail,
  customerNotifyAddress,
  guardPortalNotify,
  portalFromHeader,
  portalJobLabel,
  portalStaffMailbox,
  staffSubmissionEmail,
} from "./portal-mail";

const adminUrl = "https://eliterestorations.com/admin/selections/sel_1";
const portalUrl = "https://eliterestorations.com/portal/abc";

test("staff mail uses the inquiry inbox, with CC only when it is a different address", () => {
  assert.deepEqual(portalStaffMailbox({}), { to: site.email });
  assert.equal(site.email, "admin@eliterestorations.com");
  assert.deepEqual(
    portalStaffMailbox({
      INQUIRY_EMAIL_TO: "office@eliterestorations.com",
      INQUIRY_EMAIL_CC: "george@eliterestorations.com",
      INQUIRY_EMAIL_BCC: "records@eliterestorations.com",
    }),
    {
      to: "office@eliterestorations.com",
      cc: "george@eliterestorations.com",
      bcc: "records@eliterestorations.com",
    },
  );
  assert.deepEqual(portalStaffMailbox({ INQUIRY_EMAIL_TO: "office@eliterestorations.com", INQUIRY_EMAIL_CC: "Office@eliterestorations.com" }), {
    to: "office@eliterestorations.com",
  });
  assert.deepEqual(portalStaffMailbox({ INQUIRY_EMAIL_CC: "not an email" }), { to: site.email });
});

test("customer addresses that are blank or not a single mailbox are skipped", () => {
  assert.equal(customerNotifyAddress("  alex@example.com "), "alex@example.com");
  assert.equal(customerNotifyAddress(""), null);
  assert.equal(customerNotifyAddress(null), null);
  assert.equal(customerNotifyAddress("alex and sam"), null);
});

test("the job label prefers the quote title and keeps the quote number", () => {
  assert.equal(portalJobLabel("Kitchen remodel", "Kitchen remodel: material selections", "1042"), "Kitchen remodel (Quote #1042)");
  assert.equal(portalJobLabel(null, "Bath: material selections", "88"), "Bath: material selections (Quote #88)");
  assert.equal(portalJobLabel("  Line\nbreak  ", "Portal", "12"), "Line break (Quote #12)");
});

test("submission and change emails are short, plain, and branded Elite Restorations", () => {
  const staff = staffSubmissionEmail({
    customerName: "Alex Rivera",
    selectionTitle: "Kitchen floor tile",
    job: portalJobLabel("Kitchen remodel", "Kitchen", "1042"),
    adminUrl,
  });
  const customer = customerChangesEmail({
    customerName: "Alex Rivera",
    selectionTitle: "Kitchen floor tile",
    job: "Kitchen remodel (Quote #1042)",
    feedback: "Please pick a grout color closer to the cabinet.",
    portalUrl,
  });

  for (const message of [staff, customer]) {
    assert.equal(message.text.startsWith(PORTAL_MAIL_BRAND), true);
    assert.equal(message.text.includes("Inc."), false);
    assert.equal(message.subject.includes("Inc."), false);
    assert.equal(message.text.includes("$"), false);
    assert.equal(message.subject.includes("\n"), false);
    assert.match(message.subject, /Kitchen remodel \(Quote #1042\)/);
  }

  assert.match(staff.text, /Alex Rivera submitted "Kitchen floor tile"/);
  assert.match(staff.text, new RegExp(adminUrl));
  assert.doesNotMatch(staff.text, /portal\/abc/);
  assert.match(customer.text, /Open your portal link and submit the selection again:\nhttps:\/\/eliterestorations\.com\/portal\/abc/);
  assert.match(customer.text, /grout color/);
  assert.doesNotMatch(customer.text, /admin\/selections/);
  assert.equal(portalFromHeader("admin@eliterestorations.com"), '"Elite Restorations" <admin@eliterestorations.com>');
  assert.equal(PORTAL_MAIL_BRAND.includes("Inc."), false);
});

test("a mail failure is logged and does not throw", async () => {
  const logs: string[] = [];
  await guardPortalNotify(async () => {
    throw new Error("smtp down");
  }, (message) => logs.push(message));
  assert.deepEqual(logs, ["[portal-mail] notification failed: smtp down"]);
});
