import assert from "node:assert/strict";
import test from "node:test";

import { portalCopyProblem } from "@/lib/copy-guards";
import { selectionMustBeArchived } from "@/lib/selections/archive";
import { suggestedPortalExpiryDate } from "@/lib/selections/expiry";
import { portalClosedStatus } from "@/lib/selections/portal-http";
import { collectPortalStrings, parsePortalLocale, portalCopy, SERVER_EXACT, translateCustomerMessage } from "@/lib/selections/portal-copy";
import { clientsPageQuery, quotesPageQuery } from "@/server/jobber/queries";

const banned =
  /\b(?:certified|authorized|preferred|partner|dealer|guarantee|guaranteed|endorsed|official|gratis)\b|\bfree estimate\b|\bfree consultation\b|\bmold\b|281[-.\s]?748[-.\s]?0227|\b77082\b/i;

test("customer portal copy has the same shape in English and Spanish and avoids banned phrases", () => {
  const english = portalCopy("en");
  const spanish = portalCopy("es");
  assert.deepEqual(Object.keys(english), Object.keys(spanish));
  assert.deepEqual(Object.keys(english.status), Object.keys(spanish.status));
  assert.deepEqual(Object.keys(english.fields), Object.keys(spanish.fields));
  assert.deepEqual(Object.keys(english.closed), Object.keys(spanish.closed));
  for (const locale of ["en", "es"] as const) {
    for (const text of collectPortalStrings(locale)) {
      assert.equal(banned.test(text), false, `${locale}: ${text}`);
      assert.equal(portalCopyProblem(`${locale} portal`, text), null, text);
    }
  }
  for (const [englishMessage, spanishMessage] of Object.entries(SERVER_EXACT)) {
    assert.equal(translateCustomerMessage("en", englishMessage), englishMessage);
    assert.equal(translateCustomerMessage("es", englishMessage), spanishMessage);
    assert.notEqual(spanishMessage, englishMessage);
  }
});

test("portal locale falls back to English", () => {
  assert.equal(parsePortalLocale("es"), "es");
  assert.equal(parsePortalLocale("en"), "en");
  assert.equal(parsePortalLocale("fr"), "en");
  assert.equal(parsePortalLocale(null), "en");
});

test("closed portal links use 404 for missing or paused and 410 for revoked or expired", () => {
  assert.equal(portalClosedStatus("invalid"), 404);
  assert.equal(portalClosedStatus("unpublished"), 404);
  assert.equal(portalClosedStatus("revoked"), 410);
  assert.equal(portalClosedStatus("expired"), 410);
});

test("started or submitted selections are archived instead of deleted", () => {
  assert.equal(selectionMustBeArchived(null), false);
  assert.equal(selectionMustBeArchived({ status: "NOT_STARTED", revisions: 0 }), false);
  assert.equal(selectionMustBeArchived({ status: "DRAFT", revisions: 0 }), true);
  assert.equal(selectionMustBeArchived({ status: "SUBMITTED", revisions: 1 }), true);
  assert.equal(selectionMustBeArchived({ status: "APPROVED", revisions: 1 }), true);
  assert.equal(selectionMustBeArchived({ status: "NOT_STARTED", revisions: 1 }), true);
});

test("new portals suggest an expiry 90 days out", () => {
  assert.equal(suggestedPortalExpiryDate(new Date("2026-12-11T18:00:00Z")), "2027-03-11");
});

test("full sync queries sort by created time and incremental queries filter updatedAt", () => {
  assert.match(clientsPageQuery(false), /CREATED_AT/);
  assert.match(clientsPageQuery(false), /ASCENDING/);
  assert.doesNotMatch(clientsPageQuery(false), /UPDATED_AT/);
  assert.match(clientsPageQuery(true), /updatedAt: \{ after: \$updatedAfter \}/);
  assert.match(quotesPageQuery(false), /CREATED_AT/);
  assert.match(quotesPageQuery(false), /ASCENDING/);
  assert.match(quotesPageQuery(true), /updatedAt: \{ after: \$updatedAfter \}/);
});
