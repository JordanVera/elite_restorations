import type { Metadata } from "next";

import { InsurerIndex } from "@/components/insurer-view";
import { PageHero } from "@/components/page-hero";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Houston Insurer Claim Guides",
  description:
    "Houston guides for homeowners insured by major carriers. Elite Restorations is not affiliated with them. Call (713) 909-0034.",
  path: "/insurance-claims/companies",
  languages: languageAlternates("/insurance-claims/companies", "/es/insurance-claims/companies"),
});

export default function InsurerHubPage() {
  return (
    <>
      <PageHero
        eyebrow="Insurance"
        title={["Houston guides for", "major insurers."]}
        lede="These pages are for homeowners, property managers, and building owners who already have a policy with one of these companies. Elite Restorations is an independent contractor and is not affiliated with any of them."
        crumbs={[
          { name: "Insurance claims", path: "/insurance-claims" },
          { name: "Insurers", path: "/insurance-claims/companies" },
        ]}
      />
      <section className="gutter mx-auto max-w-[120rem] py-16">
        <div className="measure space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            We help document water, storm, and roof damage and we repair what you hire us to repair. The insurer decides coverage and payment. We do not use their logos. Call {site.phone.display} or text us if the building is open or wet.
          </p>
          <p>
            Elite Restorations is family-owned and has been serving Houston since 1993. These insurer pages are guides for a homeowner, a property manager, or a building owner who already has a policy. They are not a statement that any carrier sends us work, and they are not a promise about what a policy will pay. We are not public adjusters. We work as the contractor: we look at the damage, we photograph conditions, and we write the repair we are hired to do.
          </p>
          <p>
            If a roof is open, a tarp is the first step so the next rain stays out. If water is inside, drying comes before walls are closed. Air movers and dehumidifiers dry the structure. Rebuild of drywall, floors, a kitchen, or a bath comes after the rooms are dry. A remodel that is not tied to a loss is a different visit: kitchens, baths, and floors are planned from the rooms you have. Interior remodeling stays inside the existing footprint.
          </p>
          <p>
            Choose the company named on your policy if you want the notes written for that carrier. If your company is not listed, the insurance claims page still explains how we document damage and how an estimate is requested. Call {site.phone.display}, Monday through Saturday, 8:00 AM to 6:00 PM. Visits are scheduled from our office in west Houston.
          </p>
        </div>
        <div className="mt-12">
          <InsurerIndex />
        </div>
      </section>
    </>
  );
}
