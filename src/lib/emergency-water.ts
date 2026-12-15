import { assertCopyAllowed } from "@/lib/copy-guards";
import { titleFits } from "@/lib/seo";
import { site } from "@/lib/site";

/**
 * George's confirmed warranty on water-damage restoration work.
 * Spanish "garantía" is the warranty word. It is stripped before the
 * site copy check, which treats every "garant…" string as a guarantee claim.
 */
export const restorationWarrantyEn = "1-year restoration warranty";
export const restorationWarrantyEs = "garantía de restauración de 1 año";

export const emergencyWaterPath = "/emergency-water-damage";
export const emergencyWaterPathEs = "/es/emergency-water-damage";

const phone = site.phone.display;
const availabilityEn = "24 hours a day, 7 days a week";
const availabilityEs = "las 24 horas, los 7 días";

export type EmergencyWaterCopy = {
  path: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: readonly [string, string];
  lede: string;
  availability: string;
  callNow: string;
  estimate: string;
  text: string;
  crumb: string;
  stepsHeading: string;
  steps: readonly { title: string; body: string }[];
  warrantyEyebrow: string;
  warrantyTitle: string;
  warrantyBody: string;
  remodelTitle: string;
  remodelBody: string;
  scope: string;
  formEyebrow: string;
  formTitle: string;
  formNote: string;
  claimTitle: string;
  claimBody: string;
  relatedHeading: string;
  related: readonly { href: string; label: string }[];
  faqs: readonly { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  serviceName: string;
  photoAlt: string;
};

export const emergencyWaterEn: EmergencyWaterCopy = {
  path: emergencyWaterPath,
  metaTitle: "Emergency Water Damage, Houston",
  description: `Burst pipe, flood, or storm water in Houston, answered 24 hours a day, 7 days a week. Office Monday–Saturday, 8 AM–6 PM. Call ${phone}.`,
  eyebrow: "Water emergency",
  title: ["Water in the house?", "Call now."],
  lede: `${site.name} remodels kitchens, baths, and floors in Houston. This page is for water in the house right now.`,
  availability: `Family-owned, serving Houston since 1993. Water emergencies are answered ${availabilityEn}. Call ${phone}. Office hours and scheduled visits are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday the office is closed.`,
  callNow: "Call now",
  estimate: "Request an estimate",
  text: "Text us",
  crumb: "Water emergency",
  stepsHeading: "Three steps while you wait",
  steps: [
    {
      title: "Stop the water",
      body: "Shut off the main valve if you can do it safely. Stay out of standing water near outlets, appliances, or the breaker panel.",
    },
    {
      title: "Document the damage",
      body: "Take photos and video of each wet room before any cleanup. A wide shot and a close shot of the same spot are both useful.",
    },
    {
      title: "Call for rapid dispatch",
      body: `Call ${phone} for rapid dispatch. Give the address, and say whether the water is still running.`,
    },
  ],
  warrantyEyebrow: "Restoration warranty",
  warrantyTitle: `Water damage restoration work includes a ${restorationWarrantyEn}.`,
  warrantyBody:
    "It covers the restoration work we do after a burst pipe, flooding, or storm water. A kitchen, bath, or floor remodel planned after the drying is written as its own job. It is not a promise about what an insurer will pay.",
  remodelTitle: "Dry the house. Then rebuild, or remodel.",
  remodelBody: `Drying comes first. Then we rebuild what the water took: drywall, flooring, cabinets, and paint. If you want a new kitchen, a new bath, or new floors while the rooms are open, we plan that remodel with the rebuild. Remodeling is the work ${site.name} is built around. Remodel visits are scheduled from our office in west Houston.`,
  scope:
    "We come to houses, apartments, and businesses across Houston. The visit is at the property.",
  formEyebrow: "Estimates",
  formTitle: "Request an estimate.",
  formNote: `For water coming in now, call ${phone}, ${availabilityEn}. Remodel estimates are scheduled Monday through Saturday, 8:00 AM to 6:00 PM, from our office in west Houston.`,
  claimTitle: "If insurance is involved",
  claimBody:
    "We photograph the damage and give your insurer a repair estimate. We are not public adjusters. Your insurer decides what the policy pays. Check your policy.",
  relatedHeading: "More that may help",
  related: [
    { href: "/water-damage-restoration", label: "Water damage restoration" },
    { href: "/kitchen-remodeling", label: "Kitchen remodeling" },
    { href: "/bathroom-remodeling", label: "Bathroom remodeling" },
    { href: "/wood-flooring", label: "Wood flooring" },
    { href: "/emergency", label: "Roof and water emergency" },
    { href: "/houston-storm-damage", label: "Storm damage" },
    { href: "/burst-frozen-pipe-water-damage-houston", label: "Burst pipes" },
    { href: "/insurance-claims", label: "Insurance claims help" },
    { href: "/contact?service=water-damage", label: "Request an estimate" },
  ],
  faqs: [
    {
      q: "Do you answer at night and on Sunday?",
      a: `Yes. For a burst pipe, flooding, or storm water, call ${phone}, ${availabilityEn}. A remodel estimate is scheduled Monday through Saturday, 8:00 AM to 6:00 PM.`,
    },
    {
      q: "What does the 1-year restoration warranty cover?",
      a: `Water damage restoration work includes a ${restorationWarrantyEn}. It applies to the restoration we were hired to do. A later remodel is a separate agreement. Call ${phone} if that restoration work needs us back.`,
    },
    {
      q: "Can you remodel after the house is dry?",
      a: `Yes. ${site.name} is a remodeling company first. After the drying, we can rebuild the damaged rooms and remodel the kitchen, the bath, and the floors. Remodel visits are scheduled from our office in west Houston.`,
    },
    {
      q: "Can you help with the insurance claim?",
      a: "We photograph the damage and give your insurer a repair estimate. We are not public adjusters. Your insurer decides coverage and payment. Check your policy.",
    },
    {
      q: "Should I clean up before you see the house?",
      a: "Shut off the water if that is safe, and take photos and video first. Leave wet materials in place until we see them, when staying is safe.",
    },
    {
      q: "Where do you work from?",
      a: `${site.name} is family-owned and has been serving Houston since 1993. Remodel visits are scheduled from our office in west Houston. The water visit is at your property. Call ${phone}.`,
    },
  ],
  ctaTitle: "Water still coming in?",
  ctaBody: `Call ${phone}, ${availabilityEn}. Office hours and scheduled visits are Monday through Saturday, 8:00 AM to 6:00 PM. Sunday the office is closed. For a kitchen, a bath, or floors after the drying, request an estimate.`,
  serviceName: "Emergency water damage in Houston",
  photoAlt: "Air movers drying a water-damaged room in a Houston home",
};

export const emergencyWaterEs: EmergencyWaterCopy = {
  path: emergencyWaterPathEs,
  metaTitle: "Emergencia de agua en Houston",
  description: `Tubo reventado o agua de tormenta en Houston. Emergencias, las 24 horas, los 7 días. Oficina, lunes a sábado, de 8 a.m. a 6 p.m. Llame al ${phone}.`,
  eyebrow: "Emergencia de agua",
  title: ["¿Hay agua en la casa?", "Llame ahora."],
  lede: `${site.name} remodela cocinas, baños y pisos en Houston. Esta página es para el agua que está en la casa ahora.`,
  availability: `Empresa familiar, en Houston desde 1993. Las emergencias de agua se atienden ${availabilityEs}. Llame al ${phone}. La oficina y las visitas programadas son de lunes a sábado, de 8 a.m. a 6 p.m. El domingo la oficina está cerrada.`,
  callNow: "Llamar ahora",
  estimate: "Pedir un estimado",
  text: "Envíenos un texto",
  crumb: "Emergencia de agua",
  stepsHeading: "Tres pasos mientras espera",
  steps: [
    {
      title: "Detenga el agua",
      body: "Cierre la llave principal si puede hacerlo sin riesgo. No camine en agua junto a contactos, aparatos o el panel eléctrico.",
    },
    {
      title: "Documente el daño",
      body: "Tome fotos y video de cada cuarto mojado antes de limpiar. Una toma amplia y un detalle del mismo lugar. Las dos sirven.",
    },
    {
      title: "Llame para un despacho rápido",
      body: `Llame al ${phone} para un despacho rápido. Diga la dirección y si el agua sigue corriendo.`,
    },
  ],
  warrantyEyebrow: "Restauración por agua",
  warrantyTitle: `El trabajo de restauración por daño de agua incluye una ${restorationWarrantyEs}.`,
  warrantyBody:
    "Cubre el trabajo de restauración que hacemos después de un tubo reventado, una inundación o agua de tormenta. Una remodelación de cocina, baño o piso que se planea después del secado se escribe como un trabajo aparte. No es una promesa de lo que va a pagar la aseguradora.",
  remodelTitle: "Seque la casa. Después reconstruya, o remodele.",
  remodelBody: `Primero el secado. Después reconstruimos lo que el agua se llevó: drywall, pisos, gabinetes y pintura. Si quiere una cocina nueva, un baño nuevo o pisos nuevos mientras los cuartos están abiertos, planeamos esa remodelación junto con la reconstrucción. La remodelación es el trabajo central de ${site.name}. Las visitas de remodelación se agendan desde nuestra oficina en el oeste de Houston.`,
  scope:
    "Vamos a casas, apartamentos y negocios en Houston. La visita es en la propiedad.",
  formEyebrow: "Estimados",
  formTitle: "Pida un estimado.",
  formNote: `Si el agua está entrando ahora, llame al ${phone}, ${availabilityEs}. Los estimados de remodelación se agendan de lunes a sábado, de 8:00 a. m. a 6:00 p. m., desde nuestra oficina en el oeste de Houston.`,
  claimTitle: "Si hay un reclamo de seguro",
  claimBody:
    "Tomamos fotos del daño y le entregamos a su aseguradora un estimado de la reparación. No somos ajustadores públicos. Su aseguradora decide lo que paga la póliza. Revise su póliza.",
  relatedHeading: "También le puede servir",
  related: [
    { href: "/es/water-damage-restoration", label: "Restauración por daño de agua" },
    { href: "/es/kitchen-remodeling", label: "Remodelación de cocinas" },
    { href: "/es/bathroom-remodeling", label: "Remodelación de baños" },
    { href: "/es/wood-flooring", label: "Pisos de madera" },
    { href: "/es/emergency", label: "Emergencia de techo y agua" },
    { href: "/es/houston-storm-damage", label: "Daño por tormenta" },
    { href: "/es/burst-frozen-pipe-water-damage-houston", label: "Tubos reventados" },
    { href: "/es/insurance-claims", label: "Ayuda con el reclamo" },
    { href: "/es/contact?service=water-damage", label: "Pedir un estimado" },
  ],
  faqs: [
    {
      q: "¿Contestan de noche y el domingo?",
      a: `Sí. Por un tubo reventado, una inundación o agua de tormenta, llame al ${phone}, ${availabilityEs}. Un estimado de remodelación se agenda de lunes a sábado, de 8:00 a. m. a 6:00 p. m.`,
    },
    {
      q: `¿Qué cubre la ${restorationWarrantyEs}?`,
      a: `El trabajo de restauración por daño de agua incluye una ${restorationWarrantyEs}. Aplica a la restauración que nos contrató. Una remodelación posterior es un acuerdo aparte. Llame al ${phone} si ese trabajo de restauración nos necesita otra vez.`,
    },
    {
      q: "¿Pueden remodelar cuando la casa esté seca?",
      a: `Sí. ${site.name} es primero una empresa de remodelación. Después del secado podemos reconstruir los cuartos dañados y remodelar la cocina, el baño y los pisos. Las visitas de remodelación se agendan desde nuestra oficina en el oeste de Houston.`,
    },
    {
      q: "¿Ayudan con el reclamo del seguro?",
      a: "Tomamos fotos del daño y le entregamos a su aseguradora un estimado de la reparación. No somos ajustadores públicos. Su aseguradora decide la cobertura y el pago. Revise su póliza.",
    },
    {
      q: "¿Debo limpiar antes de que vean la casa?",
      a: "Cierre el agua si es seguro, y tome fotos y video primero. Deje los materiales mojados en su lugar hasta que los veamos, si quedarse ahí es seguro.",
    },
    {
      q: "¿Desde dónde trabajan?",
      a: `${site.name} es una empresa familiar y atiende Houston desde 1993. Las visitas de remodelación se agendan desde nuestra oficina en el oeste de Houston. La visita por el agua es en su propiedad. Llame al ${phone}.`,
    },
  ],
  ctaTitle: "¿Sigue entrando agua?",
  ctaBody: `Llame al ${phone}, ${availabilityEs}. La oficina y las visitas programadas son de lunes a sábado, de 8 a.m. a 6 p.m. El domingo la oficina está cerrada. Para una cocina, un baño o pisos después del secado, pida un estimado.`,
  serviceName: "Emergencia por daño de agua en Houston",
  photoAlt: "Ventiladores secando un cuarto con daño de agua en una casa de Houston",
};

const extraBanned =
  /77082|281-748-0227|free estimate|estimado gratis|\bmold\b|\bmoho\b|Elite Restorations,? Inc|\bInc\./i;

function visibleText(copy: EmergencyWaterCopy) {
  return [
    copy.metaTitle,
    copy.description,
    copy.eyebrow,
    ...copy.title,
    copy.lede,
    copy.availability,
    copy.callNow,
    copy.estimate,
    copy.text,
    copy.crumb,
    copy.stepsHeading,
    ...copy.steps.flatMap((step) => [step.title, step.body]),
    copy.warrantyEyebrow,
    copy.warrantyTitle,
    copy.warrantyBody,
    copy.remodelTitle,
    copy.remodelBody,
    copy.scope,
    copy.formEyebrow,
    copy.formTitle,
    copy.formNote,
    copy.claimTitle,
    copy.claimBody,
    copy.relatedHeading,
    ...copy.related.map((link) => link.label),
    ...copy.faqs.flatMap((faq) => [faq.q, faq.a]),
    copy.ctaTitle,
    copy.ctaBody,
    copy.serviceName,
    copy.photoAlt,
  ].join("\n");
}

function assertEmergencyWater(copy: EmergencyWaterCopy, locale: "en" | "es") {
  const text = visibleText(copy);
  const warranty = locale === "es" ? restorationWarrantyEs : restorationWarrantyEn;
  const availability = locale === "es" ? availabilityEs : availabilityEn;
  const office =
    locale === "es" ? "nuestra oficina en el oeste de Houston" : "our office in west Houston";
  const adjuster = locale === "es" ? "No somos ajustadores públicos." : "We are not public adjusters.";
  const remodel = locale === "es" ? /cocina/i : /kitchen/i;
  if (!text.includes(warranty)) {
    throw new Error(`${copy.path} is missing the restoration warranty`);
  }
  if (!text.includes(availability)) {
    throw new Error(`${copy.path} is missing 24/7 availability`);
  }
  if (!text.toLowerCase().includes(office.toLowerCase())) {
    throw new Error(`${copy.path} is missing the office phrase`);
  }
  if (!text.includes(adjuster)) {
    throw new Error(`${copy.path} is missing the allowed adjuster sentence`);
  }
  if (!text.includes(phone) || !text.includes(site.name) || !text.includes("1993")) {
    throw new Error(`${copy.path} is missing NAP`);
  }
  if (!remodel.test(text)) {
    throw new Error(`${copy.path} does not keep the remodel-first identity`);
  }
  if (!titleFits(copy.metaTitle)) {
    throw new Error(`${copy.path} title does not fit: ${copy.metaTitle}`);
  }
  if (copy.description.length > 155) {
    throw new Error(`${copy.path} description is ${copy.description.length} characters`);
  }
  if (extraBanned.test(text)) {
    const match = text.match(extraBanned);
    throw new Error(`${copy.path} uses a banned phrase: ${match?.[0] ?? ""}`);
  }
  const stripped = text.replaceAll(warranty, "").replaceAll(adjuster, "");
  assertCopyAllowed(copy.path, stripped);
}

if (site.phone.href !== "tel:+17139090034" || site.phone.display !== "(713) 909-0034") {
  throw new Error("Emergency water page expected the live Houston phone number");
}
if (site.name !== "Elite Restorations") {
  throw new Error("Emergency water page expected the live company name");
}

assertEmergencyWater(emergencyWaterEn, "en");
assertEmergencyWater(emergencyWaterEs, "es");
