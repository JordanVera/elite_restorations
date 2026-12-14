import { spanishCityPath } from "@/lib/city-landing-locales";
import { areaOverviewSlugs, costGuideSlugs, houstonPostSlugs, insurerSlugs, legacyArticleSlugs, neighborhoodSlugs, spanishProjectSlugs, waterCauseSlugs } from "@/lib/locale-paths";

/** English paths that have a Spanish page. City pages are not in this set. */

export const spanishServiceSlugs = [
  "kitchen-remodeling",
  "bathroom-remodeling",
  "entire-home-repipe",
  "sewer-drain-line-replacement",
  "backsplash",
  "countertops",
  "wood-flooring",
  "tile-flooring",
  "vinyl-flooring",
  "laminate-flooring",
  "carpentry",
  "tile-fireplaces",
  "roofing",
  "roof-replacement",
  "roofing-emergency-tarp-repair",
  "siding",
  "patios-decks",
  "water-damage-restoration",
  "insurance-claims",
  "painting-drywall-repair",
  "emergency-board-up",
  "fence-installation-repair",
  "gutters",
  "patios",
  "gazebos",
  "decks",
  "commercial-storm-restoration",
  "fire-damage-restoration",
  "hail-damage-roof-repair",
] as const;

const spanishServiceSlugSet = new Set<string>(spanishServiceSlugs);
const neighborhoodSlugSet = new Set<string>(neighborhoodSlugs);
const houstonPostSlugSet = new Set<string>(houstonPostSlugs);
const spanishProjectSlugSet = new Set<string>(spanishProjectSlugs);
const insurerSlugSet = new Set<string>(insurerSlugs);
const costGuideSlugSet = new Set<string>(costGuideSlugs);
const legacyArticleSlugSet = new Set<string>(legacyArticleSlugs);
const waterCauseSlugSet = new Set<string>(waterCauseSlugs);
const areaOverviewSlugSet = new Set<string>(areaOverviewSlugs);

const staticSpanishPaths: Record<string, string> = {
  "/": "/es",
  "/restoration": "/es/restoration",
  "/emergency": "/es/emergency",
  "/emergency-water-damage": "/es/emergency-water-damage",
  "/contact": "/es/contact",
  "/houston-storm-damage": "/es/houston-storm-damage",
  "/restoration-company-houston": "/es/restoration-company-houston",
  "/restoration-vs-remodel": "/es/restoration-vs-remodel",
  "/certainteed-roofing-houston": "/es/certainteed-roofing-houston",
  "/james-hardie-siding-houston": "/es/james-hardie-siding-houston",
  "/sherwin-williams-painting-houston": "/es/sherwin-williams-painting-houston",
  "/floor-and-decor-flooring-installation-houston":
    "/es/floor-and-decor-flooring-installation-houston",
  "/expo-stone-countertops-houston": "/es/expo-stone-countertops-houston",
  "/abc-supply-roofing-siding-houston": "/es/abc-supply-roofing-siding-houston",
  "/ferguson-plumbing-fixtures-installation-houston":
    "/es/ferguson-plumbing-fixtures-installation-houston",
  "/projects/katy-composite-deck": "/es/projects/katy-composite-deck",
  "/projects/katy-marble-bathroom": "/es/projects/katy-marble-bathroom",
  "/projects": "/es/projects",
  "/services": "/es/services",
  "/about": "/es/about",
  "/testimonials": "/es/testimonials",
  "/resources": "/es/resources",
  "/resources/homeowners": "/es/resources/homeowners",
  "/resources/realtors": "/es/resources/realtors",
  "/insurance-log": "/es/insurance-log",
  "/privacy": "/es/privacy",
  "/terms": "/es/terms",
  "/warranty": "/es/warranty",
  "/water-heater-flood": "/es/water-heater-flood",
  "/kitchen-remodel-case-study": "/es/kitchen-remodel-case-study",
  "/cypress-kitchen-remodel": "/es/cypress-kitchen-remodel",
  "/cypress-flooring-remodel": "/es/cypress-flooring-remodel",
  "/katy-bathroom-remodel": "/es/katy-bathroom-remodel",
  "/crosby-water-damage-case": "/es/crosby-water-damage-case",
  "/katy-stone-home-roof": "/es/katy-stone-home-roof",
  "/permits": "/es/permits",
};

export function isSpanishPath(pathname: string) {
  return pathname === "/es" || pathname.startsWith("/es/");
}

export function spanishPathFor(pathname: string) {
  const path = pathname.split("?")[0] || "/";
  if (staticSpanishPaths[path]) return staticSpanishPaths[path];
  if (path === "/blog") return "/es/blog";
  if (path === "/insurance-claims/companies") return "/es/insurance-claims/companies";
  if (path.startsWith("/insurance-claims/companies/")) {
    const insurer = path.slice("/insurance-claims/companies/".length);
    if (insurerSlugSet.has(insurer)) return `/es/insurance-claims/companies/${insurer}`;
  }
  const slug = path.slice(1);
  if (spanishServiceSlugSet.has(slug)) return `/es/${slug}`;
  if (costGuideSlugSet.has(slug) || waterCauseSlugSet.has(slug) || areaOverviewSlugSet.has(slug)) {
    return `/es/${slug}`;
  }
  if (neighborhoodSlugSet.has(slug)) return `/es/${slug}`;
  if (houstonPostSlugSet.has(slug) || legacyArticleSlugSet.has(slug)) return `/es/blog/${slug}`;
  if (path.startsWith("/projects/")) {
    const projectSlug = path.slice("/projects/".length);
    if (spanishProjectSlugSet.has(projectSlug)) return `/es/projects/${projectSlug}`;
  }
  return spanishCityPath(path);
}

export function englishPathFor(pathname: string) {
  const path = pathname.split("?")[0] || "/";
  if (path === "/es") return "/";
  if (path === "/es/blog") return "/blog";
  if (path.startsWith("/es/blog/")) {
    const slug = path.slice("/es/blog/".length);
    if (houstonPostSlugSet.has(slug) || legacyArticleSlugSet.has(slug)) return `/${slug}`;
  }
  if (path.startsWith("/es/")) {
    const rest = path.slice(3);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return path;
}

export function localeSwitch(pathname: string) {
  const path = pathname.split("?")[0] || "/";
  if (isSpanishPath(path)) {
    return { current: "es" as const, en: englishPathFor(path), es: path };
  }
  return { current: "en" as const, en: path, es: spanishPathFor(path) ?? "/es" };
}

export const esGroupNames: Record<string, string> = {
  Interiors: "Interiores",
  Floors: "Pisos",
  "Roof & exterior": "Techo y exterior",
  Plumbing: "Plomería",
  Recovery: "Restauración",
};

export const esServiceNames: Record<(typeof spanishServiceSlugs)[number], string> = {
  "kitchen-remodeling": "Remodelación de cocinas",
  "bathroom-remodeling": "Remodelación de baños",
  "entire-home-repipe": "Reemplazo de tubería de toda la casa",
  "sewer-drain-line-replacement": "Reemplazo de la línea de drenaje",
  backsplash: "Backsplash",
  countertops: "Cubiertas de cocina",
  "wood-flooring": "Pisos de madera",
  "tile-flooring": "Pisos de loseta",
  "vinyl-flooring": "Pisos de vinil",
  "laminate-flooring": "Pisos laminados",
  carpentry: "Carpintería",
  "tile-fireplaces": "Chimeneas de loseta",
  roofing: "Techos",
  "roof-replacement": "Reemplazo de techo",
  "roofing-emergency-tarp-repair": "Lona de emergencia para techos",
  siding: "Siding",
  "patios-decks": "Patios y decks",
  "water-damage-restoration": "Restauración por daño de agua",
  "insurance-claims": "Ayuda con reclamos de seguro",
  "painting-drywall-repair": "Pintura y reparación de drywall",
  "emergency-board-up": "Tablas de emergencia",
  "fence-installation-repair": "Cercas",
  gutters: "Canaletas",
  patios: "Patios",
  gazebos: "Gazebos",
  decks: "Decks",
  "commercial-storm-restoration": "Restauración comercial por tormenta",
  "fire-damage-restoration": "Restauración por fuego y humo",
  "hail-damage-roof-repair": "Reparación de techos por granizo",
};

export function serviceHref(slug: string, locale: "en" | "es") {
  if (locale === "es" && spanishServiceSlugSet.has(slug)) return `/es/${slug}`;
  return `/${slug}`;
}
