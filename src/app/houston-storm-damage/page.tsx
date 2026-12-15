import type { Metadata } from "next";

import { LongformPage } from "@/components/longform-page";
import { latestStormUpdate } from "@/lib/storm-update";
import { tarps } from "@/lib/topic-photos";
import { stormPage } from "@/lib/storm-page";
import { languageAlternates, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: stormPage.metaTitle,
  description: stormPage.description,
  path: "/houston-storm-damage",
  image: "/images/projects/roofing/tarp-aerial-complex-roof.jpg",
  languages: languageAlternates("/houston-storm-damage", "/es/houston-storm-damage"),
});

export default function HoustonStormDamagePage() {
  const update = latestStormUpdate;
  const dated = update.date.trim().length > 0;
  return (
    <LongformPage
      eyebrow={stormPage.eyebrow}
      title={stormPage.title}
      lede={stormPage.lede}
      crumbs={[{ name: "Storm damage", path: "/houston-storm-damage" }]}
      path="/houston-storm-damage"
      image={tarps.complex}
      claimHelp
      propertyScope
      sections={[
        {
          eyebrow: "Latest storm update",
          heading: dated ? `Update for ${update.date}` : "No named storm to report right now.",
          paragraphs: [update.text],
        },
        ...stormPage.sections,
      ]}
      faqs={stormPage.faqs}
      related={[
        { href: "/emergency", label: "Emergency help" },
        { href: "/emergency-water-damage", label: "Emergency water damage" },
        { href: "/roofing-emergency-tarp-repair", label: "Emergency roof tarping" },
        { href: "/emergency-board-up", label: "Boarding up broken windows and doors" },
        { href: "/water-damage-restoration", label: "Water damage restoration" },
        { href: "/roofing", label: "Roofing" },
        { href: "/hail-damage-roof-repair", label: "Hail and storm roof repair" },
        { href: "/fire-damage-restoration", label: "Fire and smoke restoration" },
        { href: "/ground-check-after-a-houston-storm", label: "A ground-level check after the storm" },
        { href: "/commercial-storm-restoration", label: "Commercial and apartment buildings" },
        { href: "/insurance-claims", label: "Insurance claims help" },
        { href: "/how-to-build-an-insurance-photo-log", label: "Insurance photo log" },
        { href: "/burst-frozen-pipe-water-damage-houston", label: "Frozen or burst pipes" },
      ]}
      ctaTitle="Is the roof open, or is there water inside?"
      ctaBody={`Call ${site.phone.display}, 24 hours a day, 7 days a week, if the roof is open or water is inside. Text the same number if you cannot talk. Office hours and scheduled visits are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday the office is closed. We can tarp the roof, board up broken windows and doors, and dry houses, apartments, and commercial buildings. Your insurer decides the claim.`}
      serviceName="Houston storm damage help"
      description={stormPage.description}
      emergency
    />
  );
}
