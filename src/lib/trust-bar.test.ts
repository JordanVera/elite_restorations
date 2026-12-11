import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { googleReviews } from "./google-listing";
import { trustBar, trustBarCopy, yearsServingHouston } from "./trust-bar";

const banned = [
  /281[-.\s]?748[-.\s]?0227/,
  /77082/,
  /free estimate/i,
  /\bmold\b/i,
  /\bcertified\b/i,
  /\bauthorized\b/i,
  /\bpreferred\b/i,
  /\bpartner\b/i,
  /\bdealer\b/i,
  /\bguarantee\b/i,
  /\bendorsed\b/i,
  /\bofficial\b/i,
  /public adjuster/i,
  /estimado gratis/i,
  /\bmoho\b/i,
  /\bcertificado\b/i,
  /\bautorizado\b/i,
  /\bgarant[ií]a\b/i,
  /ajustador p[uú]blico/i,
];

const sources = ["src/lib/trust-bar.ts", "src/components/home/home-trust-bar.tsx"];

describe("trust bar facts", () => {
  it("uses the schema review count and rating", () => {
    assert.equal(googleReviews.count, 91);
    assert.equal(googleReviews.score, 4.8);
    assert.equal(trustBar.reviewCount, 91);
    assert.equal(trustBar.reviewScore, 4.8);
    assert.equal(trustBar.founded, 1993);
    for (const locale of ["en", "es"] as const) {
      const copy = trustBarCopy(locale, 2026);
      assert.equal(copy.reviewsTitle, "4.8");
      assert.match(copy.reviewsDetail, /91\+/);
    }
  });

  it("counts 33 years of Houston service in 2026", () => {
    assert.equal(yearsServingHouston(2026), 33);
    const en = trustBarCopy("en", 2026);
    assert.equal(en.familyKicker, "Serving Houston\nsince 1993");
    assert.equal(en.familyTitle, "Family-owned");
    assert.equal(en.familyDetail, "33+ years serving Houston homeowners");
    assert.equal(en.workKicker, "Remodel first");
    assert.equal(en.workTitle, "Remodeling, restoration & roofing");
    const es = trustBarCopy("es", 2026);
    assert.equal(es.familyKicker, "Houston\ndesde 1993");
    assert.equal(es.workKicker, "La remodelación\nva primero");
    assert.equal(es.familyTitle, "Empresa familiar");
    assert.match(es.familyDetail, /33\+/);
    assert.match(es.workTitle, /Remodelación, restauración y techos/);
  });

  it("shows only the three verified facts", () => {
    assert.equal("registrationNumber" in trustBar, false);
    assert.equal("crewPhotoSrc" in trustBar, false);
    const en = trustBarCopy("en", 2026);
    const es = trustBarCopy("es", 2026);
    const removedCopy = [
      "registrationKicker",
      "registrationTitle",
      "registrationDetail",
      "registrationNote",
      "crewLabel",
      "crewDetail",
      "crewNote",
    ];
    for (const copy of [en, es]) {
      for (const key of removedCopy) {
        assert.equal(key in copy, false, key);
      }
    }
    assert.equal(en.familyTitle, "Family-owned");
    assert.equal(en.reviewsTitle, "4.8");
    assert.equal(en.workTitle, "Remodeling, restoration & roofing");
    assert.equal(es.familyTitle, "Empresa familiar");
    assert.match(es.workTitle, /Remodelación, restauración y techos/);
    const component = readFileSync("src/components/home/home-trust-bar.tsx", "utf8");
    const data = readFileSync("src/lib/trust-bar.ts", "utf8");
    assert.equal(component.includes("/images/"), false);
    assert.equal(component.includes("terracotta"), false);
    assert.equal(component.includes("data-george-placeholder"), false);
    assert.equal(component.includes("PhotoMark"), false);
    assert.match(component, /sm:grid-cols-3/);
    assert.match(component, /copy\.familyKicker/);
    assert.match(component, /copy\.reviewsKicker/);
    assert.match(component, /copy\.workKicker/);
    assert.doesNotMatch(component, /registrationKicker|crewLabel|crewDetail|crewNote|PhotoMark/);
    for (const source of [component, data]) {
      assert.equal(source.includes("Placeholder for George"), false);
      assert.equal(source.includes("Marcador para George"), false);
    }
    assert.match(readFileSync("src/app/page.tsx", "utf8"), /<HomeTrustBar \/>/);
    assert.match(readFileSync("src/app/es/page.tsx", "utf8"), /<HomeTrustBar locale="es" \/>/);
  });

  it("keeps banned claims out of the trust bar", () => {
    const blobs = [
      ...sources.map((file) => readFileSync(file, "utf8")),
      ...Object.values(trustBarCopy("en", 2026)),
      ...Object.values(trustBarCopy("es", 2026)),
    ];
    for (const blob of blobs) {
      for (const pattern of banned) {
        assert.equal(pattern.test(blob), false, `${pattern} matched`);
      }
    }
  });
});
