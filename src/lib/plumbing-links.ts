/**
 * Links to the re-pipe and sewer pages for leak, burst-pipe, and plumbing guides.
 * Bathroom remodeling leads. Kitchen is not in this list.
 */

export type PlumbingLink = { href: string; label: string };

const plumbingGuideSlugs = new Set([
  "frozen-and-burst-pipes-in-houston",
  "houston-freeze-prep-for-pipes",
  "slab-moisture-after-a-supply-line-break-houston",
  "houston-leaks-pipes-heater-dishwasher-toilet",
  "heights-pier-and-beam-freeze-burst-pipes",
  "attic-water-heater-leak-memorial-spring-branch",
  "woodlands-spring-first-freeze-prep",
  "missouri-city-sienna-richmond-christmas-freeze-thaw-december-2026",
  "drywall-repair-after-a-leak-houston",
  "what-to-do-after-water-damage-houston",
  "burst-frozen-pipe-water-damage-houston",
  "water-heater-leak-damage-houston",
  "dishwasher-leak-water-damage-houston",
  "toilet-overflow-water-damage-houston",
]);

const en: readonly PlumbingLink[] = [
  { href: "/bathroom-remodeling", label: "Bathroom remodeling" },
  { href: "/entire-home-repipe", label: "Entire home re-pipe" },
  { href: "/sewer-drain-line-replacement", label: "Sewer drain line replacement" },
];

const es: readonly PlumbingLink[] = [
  { href: "/es/bathroom-remodeling", label: "Remodelación de baños" },
  { href: "/es/entire-home-repipe", label: "Reemplazo de tubería de toda la casa" },
  { href: "/es/sewer-drain-line-replacement", label: "Reemplazo de la línea de drenaje" },
];

export function plumbingGuideLinks(slug: string, locale: "en" | "es" = "en"): readonly PlumbingLink[] {
  if (!plumbingGuideSlugs.has(slug)) return [];
  return locale === "es" ? es : en;
}
