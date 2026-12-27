import { assertCopyAllowed } from "@/lib/copy-guards";

/** Services that should link to the permit pages. Remodel-first, then restoration. */
export const permitLinkedServiceSlugs = [
  "kitchen-remodeling",
  "bathroom-remodeling",
  "wood-flooring",
  "tile-flooring",
  "vinyl-flooring",
  "laminate-flooring",
  "roofing",
  "roof-replacement",
  "water-damage-restoration",
  "entire-home-repipe",
  "sewer-drain-line-replacement",
] as const;

export const permitServiceSlugSet = new Set<string>(permitLinkedServiceSlugs);

export const permitPaths = {
  en: "/permits",
  es: "/es/permits",
} as const;

const appropriateness = "Certificate of Appropriateness";

type Card = { title: string; body: string };

type PermitSection = {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  cards?: Card[];
  paragraphs?: string[];
  notes?: string[];
};

export type PermitPageCopy = {
  locale: "en" | "es";
  path: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  title: readonly string[];
  lede: string;
  crumb: string;
  homeCrumb?: { name: string; path: string };
  sections: PermitSection[];
  sourcesHeading: string;
  sourcesIntro: string;
  sources: { href: string; label: string }[];
  relatedHeading: string;
  related: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
  ctaText: string;
  ctaHref: string;
};

const en: PermitPageCopy = {
  locale: "en",
  path: permitPaths.en,
  metaTitle: "Do You Need a Houston Remodel Permit?",
  description:
    "Which City of Houston permits a kitchen, bath, floor, or restoration job needs, who files them, and review times. Since 1993. Call (713) 909-0034.",
  eyebrow: "Permits",
  title: ["Permits for a Houston", "remodel or repair."],
  lede:
    "Which City of Houston permits a kitchen, bath, floor, roof, or restoration job usually needs, who files them, and how long the city lists for review. Elite Restorations is family-owned and has been serving Houston since 1993.",
  crumb: "Permits",
  sections: [
    {
      id: "which-permits",
      eyebrow: "City of Houston",
      heading: "Structural, electrical, plumbing, and mechanical.",
      intro:
        "The City of Houston uses the 2021 International Residential Code with local amendments, in effect since January 1, 2024. A permit is required before work that constructs, enlarges, alters, repairs, moves, or demolishes a building, and before electrical, gas, mechanical, or plumbing work the code regulates. The Houston Permitting Center is at 1002 Washington Avenue. These are the four permits that come up on remodeling and restoration.",
      cards: [
        {
          title: "Structural and building",
          body: "A change to the floor plan, including removing a wall, is a residential remodel. The Houston Permitting Center lists plan review and an inspection as required, a processing time of 1 to 15 business days, and a valid period of 6 months. Drawings need to show the existing layout and the area the work changes. Taking out a load-bearing wall also needs the direction of the ceiling joists and the location of the header or beam. A job that is only one trade, with no structural change, can be a single-trade permit instead of a building permit.",
        },
        {
          title: "Electrical",
          body: "New circuits, moved outlets, and panel work need an electrical permit. The code's exemption list is short: replacing a lamp, portable equipment on an existing receptacle, listed decorative lighting on a cord, and a few like-for-like device swaps. A master electrician licensed by the Texas Department of Licensing and Regulation and registered with the City of Houston buys that permit. The city's electrical inspections desk is 832-394-8860.",
        },
        {
          title: "Plumbing",
          body: "Moving a sink, a shower drain, or a water heater, or replacing concealed piping, needs a plumbing permit. Stopping a leak, clearing a stoppage, or resetting a toilet without rearranging pipes can be exempt. Replacing defective concealed pipe is new work and needs a permit. A master plumber licensed by the Texas State Board of Plumbing Examiners and registered with the city buys the permit. A homeowner may buy one only when they own and occupy the house, it is their homestead, and they do the plumbing in person. Plumbing inspections: 832-394-8870. That homeowner path lists a processing time of 1 business day and a call one day before the inspection.",
        },
        {
          title: "Mechanical",
          body: "A new or replaced air conditioner, or duct changes the code regulates, needs a mechanical permit. Portable units, and minor parts that do not change the approval of the equipment, can be exempt. An air-conditioning contractor with a type A license or a type B license from the Texas Department of Licensing and Regulation, registered with the city, buys that permit. Mechanical inspections: 832-394-8850. One mechanical construction permit page lists processing of up to 2 hours when plans are reviewed. That clock is for that permit, not for a full remodel review. Mechanical, electrical, and plumbing together are the MEP trades.",
        },
      ],
    },
    {
      id: "projects",
      eyebrow: "Kitchens, baths, and floors",
      heading: "Finish work is not the same as a floor-plan change.",
      paragraphs: [
        "The city's minor-repair list names painting, wallpapering, tiling, carpeting, cabinets, countertop repair and replacement, and similar finish work. A drywall repair that is not part of a fire-rated wall, and that stays at or under 100 square feet in total, is on that list too. An exemption in the building section does not cancel a permit another code still requires.",
        "A kitchen of new cabinets, counters, a backsplash, and a floor can stay on that finish list when the sink, the circuits, and the walls stay put. Moving the sink, adding a circuit for a range or a dishwasher, or opening or removing a wall is when a remodel permit or a trade permit usually enters.",
        "A bathroom follows the same split. Tile and a vanity that leave the drains and the electrical in place can be finish work. Moving the shower, the tub, or the drain, or adding a circuit, is when a plumbing or electrical permit usually applies. On a slab, a moved drain is also a cut in the concrete. Waterproofing is how the shower is built. It is not, by itself, the permit test.",
        "New flooring that is tile, carpet, wood, vinyl, or laminate over a sound floor is the finish work the code names. It is a different job when the subfloor structure is rebuilt or the plumbing moves with it. Paint is on the exemption list. A full roof is not: a roof-covering repair at or under 100 square feet can be exempt, and a re-roof or an overlay is a permitted job. The residential roofing permit page lists a processing time of 10 business days, plan review, an inspection, and a valid period of 6 months.",
      ],
    },
    {
      id: "who-files",
      eyebrow: "Filing and inspections",
      heading: "Who pulls the permit, and who calls the inspector.",
      paragraphs: [
        "The City of Houston says a building permit can be purchased by the owner or by the contractor doing the work. The city does not license or register general contractors. Fees are on the city fee schedule, not on this page.",
        "Trade permits are a separate step. The remodel permit page says trade inspections must be scheduled by the registered licensed contractor for that trade. Structural inspections on a building permit are requested through the city's phone system at 713-222-9922, or through Structural Inspections at 832-394-8840. The permit and the plans have to be on the site. A correction is a reinspection, not a new application.",
        "On a project Elite Restorations is hired to build, we match the permit to the legal address and coordinate the filing and the inspection calls with the trades that scope needs. We do not publish a trade license number on this page. The visit is where we say which permits that scope needs, and which trade files each one. The city decides whether the permit is issued. This page does not promise an approval or a calendar day.",
      ],
      notes: [
        "Covered work, including wiring, piping, and framing inside a wall, is inspected before the wall closes.",
        "A final inspection follows when that permitted work is complete. The permit names the inspections for that job.",
        "A finish job on the exemption list is a different case. We say which one the scope is before demolition.",
      ],
    },
    {
      id: "timelines",
      eyebrow: "Review times",
      heading: "What the city prints, not a date we can lock.",
      intro:
        "These are the processing times printed on City of Houston permit pages. They are not a promise for a particular house. Incomplete drawings, review comments, a floodplain question, or a historic-district approval add time the printed window does not include. Inspections are requested after the permit is issued and the work is ready to be seen.",
      cards: [
        {
          title: "Residential remodel",
          body: "1 to 15 business days. Plan review is required. The permit page lists a valid period of 6 months. Apply through an iPermits account, pay the plan review fee, then upload the drawings when the city invites them.",
        },
        {
          title: "Residential re-roof",
          body: "10 business days on the residential roofing permit page, with plan review and an inspection. A patch at or under 100 square feet can fall under the minor-repair exemption. A full replacement does not.",
        },
        {
          title: "Floodplain, when it applies",
          body: "A house in a mapped floodplain can need a floodplain review beside the building permit. For a non-substantial single-family remodel, repair, or conversion, that office lists 1 to 3 business days. The floodplain office decides whether the job is substantial. We do not make that call from the sidewalk.",
        },
        {
          title: "A single mechanical permit",
          body: "The mechanical construction permit page lists processing of up to 2 hours when plans are reviewed. Use that figure for a mechanical permit, not as the review time for a kitchen that also changes the floor plan.",
        },
      ],
    },
    {
      id: "hoa-historic",
      eyebrow: "Associations and historic districts",
      heading: "An HOA review is not a city permit.",
      paragraphs: [
        "Many Houston-area associations review roof color and profile, windows, fences, a dumpster, or a portable container. An interior kitchen, bath, or floor is often outside that review. The association's own documents decide, and the address decides which documents apply. An architectural review and a city permit can both be required, or only one, or neither. They are different counters, and they do not share a clock.",
        "The Heights is inside the City of Houston, so City of Houston permits apply there. The neighborhood is larger than its historic districts. Three city historic districts sit inside the original Houston Heights: Houston Heights East, Houston Heights West, and Houston Heights South. Exterior changes in those districts are reviewed under the city's historic preservation rules by the Houston Archaeological and Historical Commission. That review is separate from the building permit, and both can apply to the same exterior project.",
        `Ordinary upkeep that does not change the design, material, or appearance of an exterior feature does not need a ${appropriateness}. Some smaller exterior changes can be approved by Planning staff without a hearing. Most exterior alterations, additions, new construction, and demolition go to the commission. A complete application is due by noon, 22 days before the monthly meeting. After that approval, plans for the building permit are stamped by the Houston Office of Preservation. Interior kitchen, bath, and flooring work that does not change the exterior generally stays with the building and trade permits. The Planning Department map is how you know whether a Heights address is inside East, West, or South. Preservation staff answer at 832-393-6556.`,
        "West University Place is its own city. Permits there are issued by its development department, not by the Houston Permitting Center. The city says a permit is required to build, repair, or add to a structure, applications are made in person, and work that needs a permit does not start until the permit is issued. Its published list includes air-conditioning and water-heater replacement, electrical, plumbing, and mechanical work, and new roofs and roof repairs. The counter is at 3826 Amherst Street, and the department phone it publishes is 713-662-5839.",
        "A mailing city of Houston does not mean the Houston Permitting Center is the counter. Bellaire, Southside Place, and the Memorial villages have their own building departments. Sugar Land and Pearland issue their own permits. A Katy address may be the City of Katy, Harris County, or Fort Bend County. The Woodlands is not a city, so the county, usually Montgomery or Harris, is the permit office. We confirm the office from the legal address before we treat the job as a City of Houston permit.",
      ],
    },
    {
      id: "restoration",
      eyebrow: "Restoration",
      heading: "A repair after water, storm, or fire.",
      paragraphs: [
        "Putting back what a storm, a fire, or an impact took off can be a City of Houston repair permit. The city's notes for that kind of damage call for a damage report from Structural Inspections, at 832-394-8840. That report states whether electrical, plumbing, or mechanical permits are required, and whether plans are required. If plans are required, the report says which ones. Structural plans in that case are sealed by a licensed engineer.",
        "Interior demolition limited to drywall, ahead of a later remodel, can fall under a repair permit. Removing walls is a remodel. Paint, flooring, and cabinets that are only finish work can fall under the exemption list once the structure is dry. Opening walls to dry the framing, replacing wiring, or moving plumbing is its own permit question. Drying the house is the first job. The permit follows the repair the address and the scope actually require.",
      ],
    },
  ],
  sourcesHeading: "Where these figures come from",
  sourcesIntro:
    "Rules and review times change. The permit office for the legal address is the source for that house. This page is general information, not legal advice. The links below are the city pages these notes follow.",
  sources: [
    {
      href: "https://www.houstonpermittingcenter.org/hpwcode1135",
      label: "Houston Permitting Center, residential remodel permit",
    },
    {
      href: "https://www.houstonpermittingcenter.org/hpwcode1140",
      label: "Houston Permitting Center, residential roofing permit",
    },
    {
      href: "https://www.houstonpermittingcenter.org/hpwfmo1001",
      label: "Floodplain review for a single-family remodel or repair",
    },
    {
      href: "https://www.houstonpermittingcenter.org/hpwcode1099",
      label: "Homeowner plumbing permit rules",
    },
    {
      href: "https://cohips.houstontx.gov/planning/HistoricPres/certofapp.html",
      label: "Houston Planning, historic-district exterior review",
    },
    {
      href: "https://www.westutx.gov/248/Applications-Forms-and-Registration",
      label: "West University Place permit applications",
    },
  ],
  relatedHeading: "The work these permits sit next to",
  related: [
    { href: "/kitchen-remodeling", label: "Kitchen remodeling" },
    { href: "/bathroom-remodeling", label: "Bathroom remodeling" },
    { href: "/wood-flooring", label: "Wood flooring" },
    { href: "/tile-flooring", label: "Tile flooring" },
    { href: "/vinyl-flooring", label: "Vinyl flooring" },
    { href: "/laminate-flooring", label: "Laminate flooring" },
    { href: "/services", label: "Remodeling and home services" },
    { href: "/roofing", label: "Roofing" },
    { href: "/roof-replacement", label: "Roof replacement" },
    { href: "/restoration", label: "Houston restoration services" },
    { href: "/water-damage-restoration", label: "Water damage restoration" },
    { href: "/entire-home-repipe", label: "Entire home re-pipe" },
    { href: "/sewer-drain-line-replacement", label: "Sewer drain line replacement" },
    { href: "/the-heights-tx", label: "The Heights" },
    { href: "/west-university-tx", label: "West University" },
  ],
  faqs: [
    {
      q: "Does a kitchen remodel in Houston need a permit?",
      a: "Often when the floor plan, the plumbing, the electrical, or a wall changes. New cabinets, counters, a backsplash, and flooring that leave those in place are on the city's finish-work list. Bellaire, West University Place, and the counties around Katy and The Woodlands do not all use the Houston Permitting Center. We say which office applies after we see the address.",
    },
    {
      q: "Does a bathroom remodel need a permit?",
      a: "Often when the plumbing moves or a new circuit is added. A vanity, tile, and light that keep the drains and the electrical in place may not. The permit office follows the legal address, including independent cities such as West University Place and Bellaire.",
    },
    {
      q: "Do paint and new flooring need a City of Houston permit?",
      a: "Painting, tiling, carpeting, and similar finish work are named exemptions. A drywall repair under 100 square feet that is not a fire-rated wall is on that list too. The exemption does not cover a moved drain, new wiring, or a rebuilt structural subfloor.",
    },
    {
      q: "Who pulls the permits and schedules inspections?",
      a: "In the City of Houston, the owner or the contractor can buy the building permit. The city does not license general contractors. Electrical, plumbing, and mechanical permits are bought by the state-licensed trade registered with the city, and that trade schedules those inspections. Structural inspections are requested at 713-222-9922 or 832-394-8840. On work we are hired to build, Elite Restorations coordinates that filing with those trades. We do not publish a license number here.",
    },
    {
      q: "How long does City of Houston permit review take?",
      a: "The residential remodel page lists 1 to 15 business days. The residential roofing page lists 10 business days. A floodplain review for a non-substantial single-family remodel lists 1 to 3 business days when that review applies. Those are the city's printed times. Comments, missing drawings, and a historic-district hearing can add time. We do not lock a day on this page.",
    },
    {
      q: "Is an HOA architectural review the same as a permit?",
      a: "No. An association may review a roof color, a window, or a dumpster when the city does not, and the city may require a permit when the association is silent. They are different counters. Interior kitchen, bath, and floor work is often outside the association review. The documents for that address control.",
    },
    {
      q: "What if the house is in The Heights?",
      a: "The Heights is in the City of Houston, so those permits apply. Houston Heights East, Houston Heights West, and Houston Heights South are smaller historic districts inside the neighborhood. Exterior changes there can also need a Certificate of Appropriateness from the Houston Archaeological and Historical Commission. A complete application is due by noon, 22 days before the monthly meeting. Interior work that does not change the exterior generally does not. Not every Heights address is inside one of the three districts.",
    },
    {
      q: "What about West University Place and other cities?",
      a: "West University Place issues its own permits through its development department at 3826 Amherst Street, 713-662-5839. Applications there are in person, and permitted work waits until that city issues the permit. Bellaire, Southside Place, the Memorial villages, Sugar Land, and Pearland have their own building departments. A Katy address may be a city or a county. The Woodlands is not a city.",
    },
    {
      q: "Does restoration after storm or water damage need a permit?",
      a: "A like-for-like repair in the City of Houston can be a repair permit, and Structural Inspections may require a damage report before the trades and the plans are set. Removing walls is a remodel. Paint and finish flooring after the structure is dry can fall under the exemption list. New wiring or moved plumbing does not. Drying starts from the condition of the house.",
    },
  ],
  ctaTitle: "Want the permit path for this address?",
  ctaBody:
    "Elite Restorations is family-owned and has been serving Houston since 1993. Call (713) 909-0034, Monday through Saturday, 8:00 AM to 6:00 PM. Sunday the office is closed. We schedule the visit from our office in west Houston. The visit is at the house.",
  ctaButton: "Request an estimate",
  ctaText: "Text us",
  ctaHref: "/contact",
};

const es: PermitPageCopy = {
  locale: "es",
  path: permitPaths.es,
  metaTitle: "Permisos en Houston",
  description:
    "Cómo funcionan los permisos de la Ciudad de Houston en cocinas, baños, pisos y restauración. Empresa familiar desde 1993. Llame al (713) 909-0034.",
  eyebrow: "Permisos",
  title: ["Permisos para remodelar", "o reparar en Houston."],
  lede:
    "Qué permisos suele pedir la Ciudad de Houston en una cocina, un baño, un piso, un techo o una restauración, quién los presenta y cuánto tiempo publica la ciudad para la revisión. Elite Restorations es una empresa familiar y sirve a Houston desde 1993.",
  crumb: "Permisos",
  homeCrumb: { name: "Inicio", path: "/es" },
  sections: [
    {
      id: "which-permits",
      eyebrow: "Ciudad de Houston",
      heading: "Estructura, electricidad, plomería y mecánica.",
      intro:
        "La Ciudad de Houston usa el Código Residencial Internacional de 2021 con enmiendas locales, en vigor desde el 1 de enero de 2024. Hace falta un permiso antes de construir, ampliar, alterar, reparar, mover o demoler un edificio, y antes del trabajo de electricidad, gas, mecánica o plomería que el código regula. El Houston Permitting Center está en 1002 Washington Avenue. Estos son los cuatro permisos que aparecen en una remodelación o una restauración.",
      cards: [
        {
          title: "Estructura y construcción",
          body: "Un cambio en la distribución, incluido quitar un muro, es una remodelación residencial. El Houston Permitting Center pide revisión de planos y una inspección, publica un tiempo de proceso de 1 a 15 días hábiles y un periodo de vigencia de 6 meses. Los planos tienen que mostrar la distribución actual y el área que cambia. Quitar un muro de carga también pide la dirección de las viguetas del cielo y el lugar del cargador o la viga. Un trabajo de un solo oficio, sin cambio estructural, puede ser un permiso de ese oficio y no un permiso de construcción.",
        },
        {
          title: "Electricidad",
          body: "Circuitos nuevos, contactos que se mueven y el tablero necesitan permiso eléctrico. La lista de excepciones del código es corta: cambiar una lámpara, un equipo portátil en un contacto que ya existe, iluminación decorativa listada con clavija, y unos pocos cambios de dispositivo por otro igual. Ese permiso lo compra un maestro electricista con licencia del Texas Department of Licensing and Regulation, registrado en la Ciudad de Houston. El teléfono de inspecciones eléctricas de la ciudad es 832-394-8860.",
        },
        {
          title: "Plomería",
          body: "Mover un fregadero, el drenaje de una regadera o un calentador, o reemplazar tubería oculta, necesita permiso de plomería. Parar una fuga, destapar una línea o reinstalar un inodoro sin reacomodar la tubería puede quedar exento. Reemplazar tubería oculta que falló es trabajo nuevo y sí necesita permiso. Lo compra un maestro plomero con licencia de la Texas State Board of Plumbing Examiners, registrado en la ciudad. El propietario solo puede comprarlo si vive en la casa, la casa es su homestead y hace la plomería en persona. Inspecciones de plomería: 832-394-8870. Esa vía del propietario publica 1 día hábil de proceso y una llamada un día antes de la inspección.",
        },
        {
          title: "Mecánica",
          body: "Un aire acondicionado nuevo o de reemplazo, o cambios de ductos que el código regula, necesitan permiso mecánico. Los equipos portátiles y las piezas menores que no cambian la aprobación del equipo pueden quedar exentos. Ese permiso lo compra un contratista de aire acondicionado con licencia tipo A o B del Texas Department of Licensing and Regulation, registrado en la ciudad. Inspecciones mecánicas: 832-394-8850. Una página de permiso mecánico publica un proceso de hasta 2 horas cuando hay que revisar planos. Ese reloj es de ese permiso, no de la revisión de una remodelación completa. Mecánica, electricidad y plomería son los oficios que en inglés se agrupan como MEP.",
        },
      ],
    },
    {
      id: "projects",
      eyebrow: "Cocinas, baños y pisos",
      heading: "El acabado no es lo mismo que cambiar la distribución.",
      paragraphs: [
        "La lista de reparación menor de la ciudad nombra pintura, papel tapiz, loseta, alfombra, gabinetes, reparación y reemplazo de cubiertas, y acabados parecidos. También entra una reparación de drywall que no sea de un muro contra fuego y que no pase de 100 pies cuadrados en total. Una excepción de la sección de construcción no cancela un permiso que otro código todavía pide.",
        "Una cocina de gabinetes nuevos, cubiertas, backsplash y piso puede quedarse en esa lista de acabado si el fregadero, los circuitos y los muros se quedan. Mover el fregadero, agregar un circuito para la estufa o el lavavajillas, o abrir o quitar un muro es cuando suele entrar un permiso de remodelación o de oficio.",
        "Un baño se divide igual. Loseta y un lavabo que dejan el drenaje y la electricidad en su lugar pueden ser acabado. Mover la regadera, la tina o el drenaje, o agregar un circuito, es cuando suele hacer falta un permiso de plomería o de electricidad. En una losa, mover el drenaje también es un corte en el concreto. Impermeabilizar es la forma de construir la regadera. Eso, por sí solo, no es la prueba del permiso.",
        "Un piso nuevo de loseta, alfombra, madera, vinil o laminado sobre un piso sano es el acabado que el código nombra. Es otro trabajo si se reconstruye la estructura del contrapiso o si la plomería se mueve con el piso. La pintura está en la lista de excepciones. Un techo completo no: una reparación de cubierta de techo de 100 pies cuadrados o menos puede quedar exenta, y un techo nuevo o una sobrecubierta es un trabajo con permiso. La página del permiso residencial de techos publica 10 días hábiles, revisión de planos, una inspección y 6 meses de vigencia.",
      ],
    },
    {
      id: "who-files",
      eyebrow: "Trámite e inspecciones",
      heading: "Quién saca el permiso y quién pide la inspección.",
      paragraphs: [
        "La Ciudad de Houston dice que el permiso de construcción lo puede comprar el propietario o el contratista que hace el trabajo. La ciudad no da licencia ni registro a contratistas generales. Las cuotas están en la tabla de cuotas de la ciudad, no en esta página.",
        "Los permisos de oficio son otro paso. La página del permiso de remodelación dice que las inspecciones de oficio las agenda el contratista con licencia y registro de ese oficio. Las inspecciones estructurales de un permiso de construcción se piden por el sistema telefónico de la ciudad, 713-222-9922, o en Inspecciones Estructurales, 832-394-8840. El permiso y los planos tienen que estar en la obra. Una corrección es una reinspección, no una solicitud nueva.",
        "En un proyecto que Elite Restorations está contratado para construir, igualamos el permiso con la dirección legal y coordinamos la solicitud y las llamadas de inspección con los oficios que ese alcance pide. No publicamos un número de licencia de oficio en esta página. En la visita decimos qué permisos pide ese alcance y qué oficio presenta cada uno. La ciudad decide si el permiso se expide. Esta página no promete una aprobación ni un día de calendario.",
      ],
      notes: [
        "El trabajo que va a quedar cubierto, como el cableado, la tubería y la estructura dentro de un muro, se inspecciona antes de cerrar el muro.",
        "La inspección final llega cuando ese trabajo con permiso está completo. El permiso nombra las inspecciones de ese trabajo.",
        "Un acabado que está en la lista de excepciones es otro caso. Decimos cuál es el alcance antes de demoler.",
      ],
    },
    {
      id: "timelines",
      eyebrow: "Tiempos de revisión",
      heading: "Lo que la ciudad imprime, no una fecha fija.",
      intro:
        "Estos son los tiempos de proceso impresos en las páginas de permisos de la Ciudad de Houston. No son una promesa para una casa en particular. Planos incompletos, comentarios de revisión, una pregunta de zona de inundación o una aprobación de distrito histórico suman tiempo que esa ventana no incluye. Las inspecciones se piden después de que el permiso está expedido y el trabajo está listo para verse.",
      cards: [
        {
          title: "Remodelación residencial",
          body: "De 1 a 15 días hábiles. La revisión de planos es obligatoria. La página del permiso publica 6 meses de vigencia. Se entra con una cuenta de iPermits, se paga la cuota de revisión y luego se suben los planos cuando la ciudad lo invita.",
        },
        {
          title: "Techo residencial",
          body: "10 días hábiles en la página del permiso residencial de techos, con revisión de planos y una inspección. Un parche de 100 pies cuadrados o menos puede caer en la excepción de reparación menor. Un reemplazo completo no.",
        },
        {
          title: "Zona de inundación, si aplica",
          body: "Una casa en una zona de inundación mapeada puede necesitar esa revisión junto al permiso de construcción. Para una remodelación, reparación o conversión de una casa unifamiliar que no es sustancial, esa oficina publica de 1 a 3 días hábiles. La oficina de llanura de inundación decide si el trabajo es sustancial. Nosotros no lo decidimos desde la banqueta.",
        },
        {
          title: "Un permiso mecánico solo",
          body: "La página del permiso mecánico de construcción publica un proceso de hasta 2 horas cuando hay que revisar planos. Esa cifra es para un permiso mecánico, no para el tiempo de revisión de una cocina que también cambia la distribución.",
        },
      ],
    },
    {
      id: "hoa-historic",
      eyebrow: "Asociaciones y distritos históricos",
      heading: "La revisión de una asociación no es un permiso de la ciudad.",
      paragraphs: [
        "Muchas asociaciones del área de Houston revisan el color y el perfil del techo, las ventanas, las cercas, un contenedor de escombro o un almacén portátil. Una cocina, un baño o un piso interior a menudo queda fuera de esa revisión. Los documentos de esa asociación deciden, y la dirección decide qué documentos aplican. Una revisión arquitectónica y un permiso de la ciudad pueden hacer falta los dos, o solo uno, o ninguno. Son mostradores distintos y no comparten el mismo reloj.",
        "The Heights está dentro de la Ciudad de Houston, así que ahí aplican los permisos de la ciudad. El vecindario es más grande que sus distritos históricos. Hay tres distritos históricos de la ciudad dentro del Houston Heights original: Houston Heights East, Houston Heights West y Houston Heights South. Los cambios exteriores en esos distritos se revisan bajo las reglas de preservación histórica de la ciudad, en la Houston Archaeological and Historical Commission. Esa revisión es aparte del permiso de construcción, y las dos pueden aplicar al mismo proyecto exterior.",
        `El mantenimiento ordinario que no cambia el diseño, el material o la apariencia de un elemento exterior no necesita un ${appropriateness}. Algunos cambios exteriores menores los puede aprobar el personal de Planificación sin audiencia. La mayoría de las alteraciones exteriores, las adiciones, la construcción nueva y la demolición van a la comisión. Una solicitud completa vence al mediodía, 22 días antes de la reunión mensual. Después de esa aprobación, los planos del permiso de construcción los sella la Oficina de Preservación de Houston. Una cocina, un baño o un piso interior que no cambia el exterior por lo general se queda en los permisos de construcción y de oficio. El mapa del Departamento de Planificación dice si una dirección de The Heights está en East, West o South. El personal de preservación contesta en el 832-393-6556.`,
        "West University Place es su propia ciudad. Ahí los permisos los expide su departamento de desarrollo, no el Houston Permitting Center. La ciudad dice que hace falta permiso para construir, reparar o ampliar una estructura, que la solicitud se presenta en persona y que el trabajo que necesita permiso no empieza hasta que el permiso está expedido. Su lista publicada incluye reemplazo de aire acondicionado y de calentador, electricidad, plomería y mecánica, y techos nuevos o reparaciones de techo. El mostrador está en 3826 Amherst Street, y el teléfono que publica ese departamento es 713-662-5839.",
        "Que el correo diga Houston no significa que el mostrador sea el Houston Permitting Center. Bellaire, Southside Place y las villas de Memorial tienen su propio departamento de construcción. Sugar Land y Pearland expiden los suyos. Una dirección de Katy puede ser la Ciudad de Katy, el Condado de Harris o el Condado de Fort Bend. The Woodlands no es una ciudad, así que el condado, por lo general Montgomery o Harris, es la oficina de permisos. Confirmamos la oficina con la dirección legal antes de tratar el trabajo como un permiso de la Ciudad de Houston.",
      ],
    },
    {
      id: "restoration",
      eyebrow: "Restauración",
      heading: "Una reparación después de agua, tormenta o fuego.",
      paragraphs: [
        "Volver a poner lo que se llevó una tormenta, un fuego o un impacto puede ser un permiso de reparación de la Ciudad de Houston. Las notas de la ciudad para ese tipo de daño piden un informe de daño de Inspecciones Estructurales, en el 832-394-8840. Ese informe dice si hacen falta permisos de electricidad, plomería o mecánica, y si hacen falta planos. Si hacen falta planos, el informe dice cuáles. En ese caso los planos estructurales los sella un ingeniero con licencia.",
        "La demolición interior limitada al drywall, antes de una remodelación posterior, puede caer en un permiso de reparación. Quitar muros es una remodelación. La pintura, los pisos y los gabinetes que solo son acabado pueden caer en la lista de excepciones cuando la estructura ya está seca. Abrir muros para secar la estructura, reemplazar cableado o mover plomería es otra pregunta de permiso. Secar la casa es el primer trabajo. El permiso sigue a la reparación que la dirección y el alcance de verdad piden.",
      ],
    },
  ],
  sourcesHeading: "De dónde salen estas cifras",
  sourcesIntro:
    "Las reglas y los tiempos de revisión cambian. La oficina de permisos de la dirección legal es la fuente para esa casa. Esta página es información general, no un consejo legal. Los enlaces de abajo son las páginas de la ciudad que siguen estas notas.",
  sources: [
    {
      href: "https://www.houstonpermittingcenter.org/hpwcode1135",
      label: "Houston Permitting Center, permiso de remodelación residencial",
    },
    {
      href: "https://www.houstonpermittingcenter.org/hpwcode1140",
      label: "Houston Permitting Center, permiso residencial de techos",
    },
    {
      href: "https://www.houstonpermittingcenter.org/hpwfmo1001",
      label: "Revisión de llanura de inundación para una casa unifamiliar",
    },
    {
      href: "https://www.houstonpermittingcenter.org/hpwcode1099",
      label: "Reglas del permiso de plomería del propietario",
    },
    {
      href: "https://cohips.houstontx.gov/planning/HistoricPres/certofapp.html",
      label: "Planificación de Houston, revisión exterior en distrito histórico",
    },
    {
      href: "https://www.westutx.gov/248/Applications-Forms-and-Registration",
      label: "Solicitudes de permiso de West University Place",
    },
  ],
  relatedHeading: "El trabajo que va junto a estos permisos",
  related: [
    { href: "/es/kitchen-remodeling", label: "Remodelación de cocinas" },
    { href: "/es/bathroom-remodeling", label: "Remodelación de baños" },
    { href: "/es/wood-flooring", label: "Pisos de madera" },
    { href: "/es/tile-flooring", label: "Pisos de loseta" },
    { href: "/es/vinyl-flooring", label: "Pisos de vinil" },
    { href: "/es/laminate-flooring", label: "Pisos laminados" },
    { href: "/es/services", label: "Remodelación y servicios" },
    { href: "/es/roofing", label: "Techos" },
    { href: "/es/roof-replacement", label: "Reemplazo de techo" },
    { href: "/es/restoration", label: "Restauración en Houston" },
    { href: "/es/water-damage-restoration", label: "Restauración por daño de agua" },
    { href: "/es/entire-home-repipe", label: "Reemplazo de tubería de toda la casa" },
    { href: "/es/sewer-drain-line-replacement", label: "Reemplazo de la línea de drenaje" },
    { href: "/es/the-heights-tx", label: "The Heights" },
    { href: "/es/west-university-tx", label: "West University" },
  ],
  faqs: [
    {
      q: "¿Una remodelación de cocina en Houston necesita permiso?",
      a: "A menudo, cuando cambia la distribución, la plomería, la electricidad o un muro. Gabinetes nuevos, cubiertas, backsplash y piso que dejan eso en su lugar están en la lista de acabados de la ciudad. Bellaire, West University Place y los condados alrededor de Katy y The Woodlands no usan todos el Houston Permitting Center. Decimos qué oficina aplica después de ver la dirección.",
    },
    {
      q: "¿Una remodelación de baño necesita permiso?",
      a: "A menudo, cuando se mueve la plomería o se agrega un circuito. Un lavabo, loseta y una luz que dejan el drenaje y la electricidad en su lugar puede que no. La oficina sigue la dirección legal, incluidas ciudades independientes como West University Place y Bellaire.",
    },
    {
      q: "¿La pintura y un piso nuevo necesitan permiso de la Ciudad de Houston?",
      a: "Pintura, loseta, alfombra y acabados parecidos son excepciones nombradas. Una reparación de drywall de menos de 100 pies cuadrados que no sea un muro contra fuego también está en esa lista. La excepción no cubre un drenaje que se mueve, cableado nuevo o un contrapiso estructural reconstruido.",
    },
    {
      q: "¿Quién saca los permisos y agenda las inspecciones?",
      a: "En la Ciudad de Houston, el propietario o el contratista pueden comprar el permiso de construcción. La ciudad no da licencia a contratistas generales. Los permisos de electricidad, plomería y mecánica los compra el oficio con licencia estatal registrado en la ciudad, y ese oficio agenda esas inspecciones. Las inspecciones estructurales se piden al 713-222-9922 o al 832-394-8840. En el trabajo que nos contratan, Elite Restorations coordina ese trámite con esos oficios. Aquí no publicamos un número de licencia.",
    },
    {
      q: "¿Cuánto tarda la revisión de permisos de la Ciudad de Houston?",
      a: "La página de remodelación residencial publica de 1 a 15 días hábiles. La de techos residenciales publica 10 días hábiles. Una revisión de llanura de inundación para una remodelación unifamiliar que no es sustancial publica de 1 a 3 días hábiles cuando esa revisión aplica. Esos son los tiempos impresos por la ciudad. Comentarios, planos incompletos y una audiencia de distrito histórico pueden sumar tiempo. En esta página no fijamos un día.",
    },
    {
      q: "¿La revisión arquitectónica de una asociación es lo mismo que un permiso?",
      a: "No. Una asociación puede revisar el color de un techo, una ventana o un contenedor cuando la ciudad no lo hace, y la ciudad puede pedir un permiso cuando la asociación no dice nada. Son mostradores distintos. Una cocina, un baño o un piso interior a menudo queda fuera de la revisión de la asociación. Mandan los documentos de esa dirección.",
    },
    {
      q: "¿Qué pasa si la casa está en The Heights?",
      a: "The Heights está en la Ciudad de Houston, así que esos permisos aplican. Houston Heights East, Houston Heights West y Houston Heights South son distritos históricos más chicos dentro del vecindario. Los cambios exteriores ahí también pueden necesitar un Certificate of Appropriateness de la Houston Archaeological and Historical Commission. Una solicitud completa vence al mediodía, 22 días antes de la reunión mensual. El trabajo interior que no cambia el exterior por lo general no. No todas las direcciones de The Heights están dentro de uno de los tres distritos.",
    },
    {
      q: "¿Y West University Place y otras ciudades?",
      a: "West University Place expide sus propios permisos en su departamento de desarrollo, en 3826 Amherst Street, 713-662-5839. Ahí la solicitud es en persona, y el trabajo con permiso espera a que esa ciudad lo expida. Bellaire, Southside Place, las villas de Memorial, Sugar Land y Pearland tienen su propio departamento. Una dirección de Katy puede ser ciudad o condado. The Woodlands no es una ciudad.",
    },
    {
      q: "¿La restauración después de una tormenta o de daño de agua necesita permiso?",
      a: "Una reparación igual a lo que había, en la Ciudad de Houston, puede ser un permiso de reparación, e Inspecciones Estructurales puede pedir un informe de daño antes de fijar los oficios y los planos. Quitar muros es una remodelación. La pintura y el piso de acabado, ya con la estructura seca, pueden caer en la lista de excepciones. El cableado nuevo o la plomería que se mueve, no. El secado empieza por el estado de la casa.",
    },
  ],
  ctaTitle: "¿Quiere el camino del permiso para esta dirección?",
  ctaBody:
    "Elite Restorations es una empresa familiar y sirve a Houston desde 1993. Llame al (713) 909-0034, de lunes a sábado, de 8:00 a. m. a 6:00 p. m. El domingo la oficina está cerrada. Agendamos la visita desde nuestra oficina en el oeste de Houston. La visita es en la casa.",
  ctaButton: "Pedir un estimado",
  ctaText: "Enviar un texto",
  ctaHref: "/es/contact",
};

function pageText(page: PermitPageCopy) {
  return [
    page.metaTitle,
    page.description,
    page.eyebrow,
    ...page.title,
    page.lede,
    page.crumb,
    ...page.sections.flatMap((section) => [
      section.eyebrow,
      section.heading,
      section.intro ?? "",
      ...(section.paragraphs ?? []),
      ...(section.notes ?? []),
      ...(section.cards ?? []).flatMap((card) => [card.title, card.body]),
    ]),
    page.sourcesHeading,
    page.sourcesIntro,
    ...page.sources.map((source) => source.label),
    page.relatedHeading,
    ...page.related.map((link) => link.label),
    ...page.faqs.flatMap((faq) => [faq.q, faq.a]),
    page.ctaTitle,
    page.ctaBody,
    page.ctaButton,
    page.ctaText,
  ].join("\n");
}

const extraBanned =
  /77082|281-748-0227|free estimate|estimado gratis|Elite Restorations Inc\b|\bmold\b|\bmoho\b|\bcertified\b|\bauthorized\b|\bautorizad|\bpreferred\b|\bpreferid|\bpartner\b|\bdealer\b|\bguarantee\b|\bgarant|\bendorsed\b|\bendors|\bofficial\b|\boficial\b|\bpublic adjuster\b|\bajustador público\b/i;

function check(page: PermitPageCopy) {
  const text = pageText(page);
  const guarded = text.replaceAll(appropriateness, "COA");
  assertCopyAllowed(page.path, guarded);
  if (extraBanned.test(text)) {
    const match = text.match(extraBanned);
    throw new Error(`${page.path} uses a banned phrase: ${match?.[0] ?? ""}`);
  }
  if (page.locale === "en") {
    if (!text.includes("our office in west Houston")) {
      throw new Error(`${page.path} is missing the west Houston office line`);
    }
    if (!text.includes("(713) 909-0034")) throw new Error(`${page.path} is missing the phone`);
    if (!text.includes("since 1993")) throw new Error(`${page.path} is missing 1993`);
  } else {
    if (!text.includes("nuestra oficina en el oeste de Houston")) {
      throw new Error(`${page.path} is missing the Spanish office line`);
    }
    if (!text.includes("(713) 909-0034")) throw new Error(`${page.path} is missing the phone`);
    if (!text.includes("desde 1993")) throw new Error(`${page.path} is missing 1993`);
  }
}

check(en);
check(es);

export const permitPageEn = en;
export const permitPageEs = es;
