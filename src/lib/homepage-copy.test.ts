import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

import { approvedV2Meta } from "./approved-v2-meta";
import { assertCopyAllowed } from "./copy-guards";
import { restorationCompanyEn } from "./restoration-company-page";
import { restorationCompanyEs } from "./es/restoration-company-page";

const banned = [
  /free estimate/i,
  /estimado gratis/i,
  /\bcertified\b/i,
  /\bcertificad/i,
  /\bguaranteed\b/i,
  /\bguarantee\b/i,
  /\bmold\b/i,
  /\bmoho\b/i,
  /public adjuster/i,
  /ajustador p[uú]blico/i,
  /\bInc\./,
  /281[-.\s]?748[-.\s]?0227/,
];

const homepageFiles = [
  "src/app/page.tsx",
  "src/app/es/page.tsx",
  "src/components/home/home-hero.tsx",
  "src/lib/approved-v2-meta.ts",
] as const;

function read(path: string) {
  return readFileSync(path, "utf8");
}

describe("homepage copy", () => {
  it("keeps remodeling first and restoration second in English", () => {
    const hero = read("src/components/home/home-hero.tsx");
    const meta = approvedV2Meta["/"];

    assert.match(hero, /West Houston kitchen, bath/);
    assert.match(hero, /& floor remodeling/);
    assert.match(hero, /& restoration\./);
    assert.equal(hero.includes("then restoration"), false);
    assert.match(
      hero,
      /We remodel kitchens, bathrooms, and floors across Greater Houston\s+and handle restoration when water is in the house/,
    );
    assert.match(hero, /Restoration & water damage repair/);
    assert.equal(hero.includes("Then restoration and water damage"), false);

    assert.equal(meta.title, "Houston Kitchen, Bathroom & Floor Remodeling & Restoration");
    assert.ok(meta.title.length <= 60);
    assert.equal(
      meta.description,
      "Kitchen, bath & floor remodeling in Houston since 1993. 4.8★ from 91 Google reviews. Restoration & water damage too. Request an Estimate: (713) 909-0034.",
    );
    assert.ok(meta.description.length <= 155);
    assert.ok(
      meta.description.toLowerCase().indexOf("remodel") <
        meta.description.toLowerCase().indexOf("restoration"),
    );
    assert.match(meta.description, /4\.8★ from 91 Google reviews/);
    assert.match(meta.title, /Remodeling/);
    assert.match(meta.title, /Restoration/);
    assert.ok(meta.title.indexOf("Remodeling") < meta.title.indexOf("Restoration"));
  });

  it("keeps remodeling first and restoration second in Spanish", () => {
    const page = read("src/app/es/page.tsx");

    assert.match(page, /Cocinas, baños y pisos/);
    assert.match(page, /en el oeste de Houston/);
    assert.match(page, /y restauración\./);
    assert.equal(page.includes("luego restauración"), false);
    assert.match(
      page,
      /Remodelamos cocinas, baños y pisos en el área de Houston, y\s+hacemos restauración si está entrando agua/,
    );
    assert.match(
      page,
      /Remodelación de cocinas, baños y pisos en el oeste de Houston y restauración por daño de agua/,
    );
  });

  it("leaves the restoration company page water-damage first", () => {
    assert.equal(approvedV2Meta["/restoration-company-houston"].title, "Houston Restoration Company: Water, Storm & Fire Damage");
    assert.match(
      approvedV2Meta["/restoration-company-houston"].description,
      /^Water coming in or storm damage at home\?/,
    );
    assert.equal(restorationCompanyEn.metaTitle, "Houston Water Damage Restoration");
    assert.match(restorationCompanyEn.description, /^Houston water damage restoration company/);
    assert.match(restorationCompanyEn.lede, /Water, storm, and fire damage come first/);
    assert.match(restorationCompanyEs.lede, /El agua, la tormenta y el fuego van primero/);
  });

  it("keeps banned claims out of homepage copy", () => {
    const blobs = homepageFiles.map((file) => read(file));
    for (const blob of blobs) {
      assertCopyAllowed("homepage", blob);
      for (const pattern of banned) {
        assert.equal(pattern.test(blob), false, `${pattern} matched`);
      }
    }
  });
});
