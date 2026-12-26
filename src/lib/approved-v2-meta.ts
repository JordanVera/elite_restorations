/**
 * George-approved v2 document titles and meta descriptions.
 * These strings are the finished `<title>` and `<meta name="description">`.
 * They skip the usual "| Elite Restorations" suffix.
 */
export const approvedV2Meta = {
  "/": {
    title: "Houston Kitchen, Bath & Floor Remodeling & Restoration",
    description:
      "Planning a kitchen, bath, or floor remodel in Houston? Family team since 1993, rated 4.8★ from 91 Google reviews, plus restoration and water damage. Call (713) 909-0034.",
  },
  "/about": {
    title: "About Elite Restorations: Houston Remodelers Since 1993",
    description:
      "We began as remodelers and grew into restoration. Meet the Houston family team that shows up, says it plainly, and finishes properly. Call (713) 909-0034.",
  },
  "/expo-stone-countertops-houston": {
    title: "Expo Stones Houston: Quartz, Granite & Marble Counters",
    description:
      "Pick your stone at the Expo Stone yard, then we template around your cabinets, set the top and sink, and check for leaks. Call (713) 909-0034 today.",
  },
  "/contact": {
    title: "Contact Elite Restorations Houston for Remodel Estimates",
    description:
      "Schedule a kitchen, bath, or floor remodel visit or send project photos. Water and storm emergencies are answered 24/7 at (713) 909-0034. Hablamos español.",
  },
  "/restoration-company-houston": {
    title: "Houston Restoration Company: Water, Storm & Fire Damage",
    description:
      "Water coming in or storm damage at home? We extract, dry, and repair before new finishes go in, and stay through the rebuild. Call or text (713) 909-0034.",
  },
  "/laminate-flooring-the-woodlands-tx": {
    title: "Flooring in The Woodlands, TX: Laminate Install & Repair",
    description:
      "Laminate for The Woodlands bedrooms, halls, and living rooms: click-lock or glue-down, underlayment, and flat, dry subfloor prep. Call (713) 909-0034.",
  },
  "/bathroom-remodeling-copperfield-tx": {
    title: "Copperfield Bathroom Remodel: Showers, Tubs & Vanities",
    description:
      "Copperfield shower and tub remodels start at the wet wall: valve, drain, and pan checked, then waterproofing before tile. Book a visit at (713) 909-0034.",
  },
  "/kitchen-remodeling-copperfield-tx": {
    title: "Copperfield Kitchen Remodel: Cabinets & Countertops",
    description:
      "Updating a late-1970s Copperfield kitchen? We level the cabinet run, replace cabinets and counters, and keep or open the family room. (713) 909-0034.",
  },
  "/floor-and-decor-flooring-installation-houston": {
    title: "Floor & Decor Flooring Installation Houston: Tile & LVP",
    description:
      "Bought tile, vinyl plank, wood, or laminate at Floor & Decor? We check the boxes, level and moisture-test the subfloor, then install. (713) 909-0034.",
  },
  "/services": {
    title: "Houston Remodeling Services: Kitchens, Baths & Flooring",
    description:
      "Kitchen and bathroom remodeling plus wood, tile, vinyl, and laminate floors come first, then water damage restoration and repairs. Call (713) 909-0034.",
  },
} as const;

export type ApprovedV2Path = keyof typeof approvedV2Meta;

export function approvedV2PageMeta(path: string) {
  if (path in approvedV2Meta) {
    return approvedV2Meta[path as ApprovedV2Path];
  }
  return undefined;
}
