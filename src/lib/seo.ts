import type { Metadata } from "next";

import { areaSlug } from "@/lib/local-paths";
import { businessAreaServed } from "@/lib/place-labels";
import { site } from "@/lib/site";

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 155;
const BRAND_SUFFIX = " | Elite Restorations";
const DEFAULT_IMAGE = "/images/projects/kitchens/coffered-ceiling-island.jpg";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  locale?: "en" | "es";
  languages?: Record<string, string>;
  /** Use `title` as the finished document title. Skips the brand suffix. */
  absoluteTitle?: boolean;
};

/**
 * Absolute URL on https://eliterestorations.com.
 * The homepage is the origin with no trailing slash. Next.js emits that
 * form as the canonical for `/`, and the sitemap uses the same string.
 */
export function absoluteUrl(path: string) {
  const url = new URL(path, site.url);
  if (url.pathname.length > 1) {
    url.pathname = url.pathname.replace(/\/+$/, "");
  }
  if (url.pathname === "/" && url.search === "" && url.hash === "") {
    return url.origin;
  }
  return url.toString();
}

/**
 * These service pages pass a finished title lead. Each lead names Houston
 * in a different word order from the "{service} in Houston" city page, so the
 * two document titles stay different.
 */
const serviceLedTitleSlugs = new Set([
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
  "emergency-board-up",
  "fence-installation-repair",
  "gutters",
  "patios",
  "gazebos",
  "decks",
  "commercial-storm-restoration",
  "fire-damage-restoration",
  "hail-damage-roof-repair",
  "siding",
  "patios-decks",
  "painting-drywall-repair",
  "water-damage-restoration",
  "insurance-claims",
]);

/** Lead passed to `pageMetadata`. City pages keep a Houston title. */
export function servicePageTitle(service: {
  slug: string;
  name: string;
  metaTitle?: string;
}) {
  const lead = service.metaTitle ?? service.name;
  if (serviceLedTitleSlugs.has(service.slug)) return lead;
  return localTitle(lead);
}

/** True when `lead` plus the business name fits the 60-character title. */
export function titleFits(lead: string) {
  const text = lead.replace(/\s+/g, " ").trim();
  if (text.includes("Elite Restorations")) {
    return documentTitle(text) === text;
  }
  return documentTitle(text) === `${text}${BRAND_SUFFIX}`;
}

/** Document title, 60 characters or fewer, with the business name. */
export function documentTitle(lead: string) {
  const text = lead.replace(/\s+/g, " ").trim();
  if (text.includes("Elite Restorations")) {
    return text.length <= TITLE_MAX ? text : text.slice(0, TITLE_MAX).trim();
  }
  const full = `${text}${BRAND_SUFFIX}`;
  if (full.length <= TITLE_MAX) return full;
  const room = TITLE_MAX - BRAND_SUFFIX.length;
  const cut = text.slice(0, room).replace(/[\s,|–—:&-]+$/u, "").trim();
  return `${cut}${BRAND_SUFFIX}`;
}

/** Prefer a Houston local title that still fits the 60-character limit. */
export function localTitle(name: string) {
  const candidates = [`${name} in Houston, TX`, `${name} in Houston`, name];
  for (const candidate of candidates) {
    const titled = `${candidate}${BRAND_SUFFIX}`;
    if (titled.length <= TITLE_MAX) return titled;
  }
  return documentTitle(name);
}

export function fitDescription(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_MAX) return clean;
  const slice = clean.slice(0, DESCRIPTION_MAX);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = (lastSpace > 80 ? slice.slice(0, lastSpace) : slice).replace(
    /[.,;: ]+$/,
    "",
  );
  return cut.endsWith(".") ? cut : `${cut}.`;
}

export function languageAlternates(enPath: string, esPath: string) {
  const english = absoluteUrl(enPath);
  const spanish = absoluteUrl(esPath);
  return {
    en: english,
    "en-US": english,
    es: spanish,
    "es-US": spanish,
    "x-default": english,
  };
}

export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  locale = "en",
  languages,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : documentTitle(title);
  const desc = absoluteTitle ? description : fitDescription(description);
  const canonical = absoluteUrl(path);
  const ogImage = image ?? DEFAULT_IMAGE;
  const ogAlt = imageAlt ?? fullTitle;
  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: {
      canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      type: "website",
      siteName: site.name,
      locale: locale === "es" ? "es_US" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_US"],
      images: [{ url: ogImage, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: imageAlt ? [{ url: ogImage, alt: imageAlt }] : [ogImage],
    },
  };
}

/** GBP service areas for the sitewide business node. Fulshear is not listed. */
function sitewideAreaServed() {
  const places = site.serviceArea
    .filter((name) => name !== "Fulshear")
    .map((name) => businessAreaServed(name, areaSlug(name)));
  const names = new Set(places.map((place) => place.name));
  if (!names.has("Spring Branch, Houston, TX")) {
    places.push({ "@type": "AdministrativeArea", name: "Spring Branch, Houston, TX" });
  }
  if (!names.has("Spring Branch West, Houston, TX")) {
    places.push({ "@type": "AdministrativeArea", name: "Spring Branch West, Houston, TX" });
  }
  if (!names.has("Fort Bend County, TX")) {
    places.push({ "@type": "AdministrativeArea", name: "Fort Bend County, TX" });
  }
  return places;
}

export function localBusinessSchema(extra?: Record<string, unknown>) {
  return {
    "@context": "https://schema.org",
    "@type": [
      "HomeAndConstructionBusiness",
      "GeneralContractor",
      "RoofingContractor",
    ],
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    description:
      "Kitchen, bathroom, and flooring remodeling in west Houston, then water damage restoration and roofing. Family-owned, serving Houston since 1993.",
    telephone: site.phone.e164,
    email: site.email,
    foundingDate: String(site.founded),
    image: absoluteUrl("/images/services/kitchen-remodeling.jpg"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/logo/logo-main.png"),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: sitewideAreaServed(),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    sameAs: [...site.sameAs],
    ...extra,
  };
}

/** Business node only. Staff Person entries are not published. */
export function siteSchemaGraph() {
  const { "@context": context, ...businessNode } = localBusinessSchema();
  return {
    "@context": context,
    "@graph": [businessNode],
  };
}

export function businessSchemaNode() {
  const node = siteSchemaGraph()["@graph"][0];
  if (!node) throw new Error("Missing business schema");
  return node;
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
