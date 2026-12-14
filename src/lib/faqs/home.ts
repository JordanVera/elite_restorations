import { assertCopyAllowed } from "@/lib/copy-guards";
import type { Faq } from "@/lib/faqs/types";

const phone = "(713) 909-0034";

/** Remodel-first questions for the English homepage. Visible copy and FAQPage schema share these strings. */
export const homeFaqsEn = [
  {
    q: "How long does a kitchen or bathroom remodel typically take in Houston?",
    a: `It depends on the room, whether the layout moves, and how long cabinets, stone, and tile take to arrive. A bathroom that keeps the drain is a shorter job than a kitchen that moves plumbing and waits on cabinets. A planning note already on this site puts design and selections at often 2 to 6 weeks, permits and HOA approval at often 2 to 6 weeks, custom cabinets and special-order tile at 6 to 12 weeks, and construction at about 3 to 6 weeks for a typical bath and 6 to 12 weeks for a typical kitchen. Those ranges vary by the job. The estimate names the sequence after we see the house. Call ${phone}.`,
  },
  {
    q: "Do you handle building permits and inspections for remodeling projects?",
    a: `Yes, when the work needs them. Plumbing, electrical, gas, or structural changes are usually when a permit applies. A finish update that leaves those in place often does not. The office follows the address. That can be the City of Houston, Bellaire, West University Place, a Memorial village, Sugar Land, Pearland, or the county on a Katy or Cinco Ranch lot. We pull the permit for that office and we are there for the inspections it requires. An association review is a different counter. Call ${phone}.`,
  },
  {
    q: "What Houston areas do you serve?",
    a: `West Houston, Memorial, Bellaire, River Oaks, West University, The Heights, Katy, Sugar Land, the Energy Corridor, Cinco Ranch, and Pearland. Visits are scheduled from our office in west Houston. Call ${phone}.`,
  },
  {
    q: "How does water damage restoration work when an insurance claim is involved?",
    a: `We stop the water, photograph the wet rooms, dry what the moisture readings still show is wet, and repair what you hire us to repair. Elite works with your insurance company as your contractor, documents the damage and gives your insurer a repair estimate. We send our estimate to your insurance company for approval and work through it with the adjuster. We are not public adjusters. Your insurer still decides what the policy pays. Call ${phone} if water is in the house.`,
  },
  {
    q: "What is the process for storm or hail roof damage inspections and repairs?",
    a: `When it is safe to be on the roof, we look at the slopes, photograph hail marks and wind damage, and repair the roof when a repair will hold. If the shingles are worn across the slopes, or the wood underneath is soft, we talk about replacement. If the roof is open, we cover the opening when it is safe so more rain stays out. A tarp is not the finished roof. We do not climb in lightning. If a claim is involved, Elite works with your insurance company as your contractor, documents the damage and gives your insurer a repair estimate. We are not public adjusters. Your insurer still decides what the policy pays. Call ${phone}.`,
  },
  {
    q: "How do we schedule an estimate or consultation?",
    a: `Call ${phone} or use the contact form to request an estimate or a consultation. For a scheduled visit, the office is open Monday through Saturday, 8:00 AM to 6:00 PM. Visits are scheduled from our office in west Houston. If water is coming in, call first.`,
  },
] as const satisfies readonly Faq[];

/** Same homepage questions in Spanish. */
export const homeFaqsEs = [
  {
    q: "¿Cuánto tarda normalmente una remodelación de cocina o de baño en Houston?",
    a: `Depende del cuarto, de si se mueve la distribución y de cuánto tardan los gabinetes, la piedra y la loseta. Un baño que conserva el desagüe es un trabajo más corto que una cocina que mueve la plomería y espera gabinetes. Una nota de planeación que ya está en el sitio pone el diseño y las selecciones en a menudo 2 a 6 semanas, los permisos y la aprobación de la asociación en a menudo 2 a 6 semanas, los gabinetes a la medida y la loseta de pedido especial en 6 a 12 semanas, y la construcción en unas 3 a 6 semanas para un baño típico y de 6 a 12 semanas para una cocina típica. Esos rangos varían con el trabajo. El estimado nombra la secuencia después de ver la casa. Llame al ${phone}.`,
  },
  {
    q: "¿Se encargan de los permisos de construcción y de las inspecciones en una remodelación?",
    a: `Sí, cuando el trabajo los necesita. La plomería, la electricidad, el gas o un cambio de estructura suelen ser el momento en que aplica un permiso. Un acabado que deja eso en su lugar a menudo no. La oficina sigue la dirección. Puede ser la Ciudad de Houston, Bellaire, West University Place, una villa de Memorial, Sugar Land, Pearland, o el condado de un lote en Katy o Cinco Ranch. Sacamos el permiso en esa oficina y estamos en las inspecciones que pide. La revisión de una asociación es otro mostrador. Llame al ${phone}.`,
  },
  {
    q: "¿Qué zonas de Houston atienden?",
    a: `El oeste de Houston, Memorial, Bellaire, River Oaks, West University, The Heights, Katy, Sugar Land, el Energy Corridor, Cinco Ranch y Pearland. Las visitas salen de nuestra oficina en el oeste de Houston. Llame al ${phone}.`,
  },
  {
    q: "¿Cómo funciona la restauración por daño de agua cuando hay un reclamo de seguro?",
    a: `Paramos el agua, fotografiamos los cuartos mojados, secamos lo que las lecturas de humedad todavía marcan mojado y reparamos lo que usted nos contrata. Elite trabaja con su aseguradora como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. Enviamos nuestro estimado a su aseguradora para que lo apruebe y lo trabajamos con el ajustador. No somos ajustadores públicos. La aseguradora sigue decidiendo lo que paga la póliza. Llame al ${phone} si hay agua en la casa.`,
  },
  {
    q: "¿Cuál es el proceso para inspeccionar y reparar un techo dañado por tormenta o granizo?",
    a: `Cuando se puede trabajar en el techo con seguridad, revisamos las pendientes, tomamos fotos del granizo y del viento, y reparamos cuando una reparación va a aguantar. Si las tejas ya están gastadas en las pendientes, o la madera de abajo está blanda, hablamos de cambiar el techo. Si el techo está abierto, cubrimos la abertura cuando es seguro para que no entre más lluvia. La lona no es el techo terminado. No subimos con rayos. Si hay un reclamo, Elite trabaja con su aseguradora como su contratista, documenta el daño y le entrega a su aseguradora un presupuesto de reparación. No somos ajustadores públicos. La aseguradora sigue decidiendo lo que paga la póliza. Llame al ${phone}.`,
  },
  {
    q: "¿Cómo agendamos un estimado o una consulta?",
    a: `Llame al ${phone} o use el formulario de contacto para pedir un estimado o una consulta. Para una cita, la oficina abre de lunes a sábado, de 8:00 AM a 6:00 PM. Las visitas salen de nuestra oficina en el oeste de Houston. Si está entrando agua, llame primero.`,
  },
] as const satisfies readonly Faq[];

function joined(items: readonly Faq[]) {
  return items.map((item) => `${item.q} ${item.a}`).join("\n");
}

const en = joined(homeFaqsEn);
const es = joined(homeFaqsEs);

assertCopyAllowed("home-faqs", en);
assertCopyAllowed("es/home-faqs", es);

const blocked =
  /\bfree estimate\b|\bestimado gratis\b|\b77082\b|281-748-0227|\bmold\b|\bmoho\b|\b%\b|\bpercent\b|\bporcentaje\b/i;

if (blocked.test(`${en}\n${es}`)) {
  throw new Error("home FAQs include a blocked phrase");
}

if (!en.includes("our office in west Houston")) {
  throw new Error("home FAQs are missing our office in west Houston");
}

if (!es.includes("nuestra oficina en el oeste de Houston")) {
  throw new Error("es/home FAQs are missing the west Houston office");
}
