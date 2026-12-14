import { absoluteUrl, businessSchemaNode } from "@/lib/seo";

/**
 * West Houston communities named on the main service pages.
 * The office ZIP is not a service area.
 */
const westHoustonPlaces = [
  "Bellaire",
  "Memorial",
  "Cinco Ranch",
  "The Heights",
  "Spring Branch",
  "Sugar Land",
  "West University",
  "River Oaks",
  "Energy Corridor",
  "Katy",
  "The Woodlands",
  "Pearland",
] as const;

/**
 * Service JSON-LD for a main service page. The provider is a reference to the
 * sitewide LocalBusiness (`#business` in the layout). This does not declare a
 * second business, and it does not add review markup.
 */
export function servicePageJsonLd(input: {
  name: string;
  serviceType?: string;
  description: string;
  path: string;
  image?: string;
  neighborhoods?: readonly string[];
  locale?: "en" | "es";
}): Record<string, unknown> {
  const seen = new Set<string>();
  const areaServed: Record<string, unknown>[] = [];
  const add = (name: string, type: string) => {
    const key = name.trim().toLowerCase();
    if (!key || seen.has(key) || key.includes("77082")) return;
    seen.add(key);
    areaServed.push({ "@type": type, name: name.trim() });
  };
  add("Houston, Texas", "City");
  add("West Houston, Texas", "AdministrativeArea");
  for (const name of westHoustonPlaces) add(name, "Place");
  for (const name of input.neighborhoods ?? []) add(name, "Place");

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType ?? input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": businessSchemaNode()["@id"] },
    areaServed,
  };
  if (input.image) data.image = absoluteUrl(input.image);
  if (input.locale) data.inLanguage = input.locale === "es" ? "es" : "en";
  return data;
}
