import { SELECTION_FIELDS, type SelectionFieldKey } from "@/lib/selections/fields";
import type { SelectionStatus } from "@/lib/selections/status";
import type { PortalClosedReason } from "@/lib/selections/portal-http";

export const PORTAL_LOCALES = ["en", "es"] as const;
export type PortalLocale = (typeof PORTAL_LOCALES)[number];

export function parsePortalLocale(value: string | null | undefined): PortalLocale {
  return value === "es" ? "es" : "en";
}

type FieldCopy = { label: string; placeholder: string };

type PortalStrings = {
  language: { label: string; en: string; es: string };
  header: { call: string; text: string };
  footer: { title: string; body: string; email: string; disclaimer: string };
  closed: Record<PortalClosedReason, { title: string; body: string }>;
  emailUs: string;
  selections: {
    heading: string;
    completed: (done: number, total: number) => string;
    progress: (done: number, total: number) => string;
    optionalOnly: string;
    emptyTitle: string;
    emptyBody: string;
    allDoneTitle: string;
    allDoneBody: string;
  };
  resources: { heading: string; description: string };
  card: {
    optional: string;
    chooseBy: (date: string) => string;
    quantity: string;
    allowance: string;
    ideas: string;
    changesTitle: string;
    productLinks: string;
    productLink: (index: number) => string;
    removeLink: (index: number) => string;
    addLink: string;
    notes: string;
    notesHint: string;
    unsaved: string;
    saving: string;
    saveDraft: string;
    submit: string;
    submitting: string;
    confirmTitle: (title: string) => string;
    confirmBody: string;
    confirm: string;
    reload: string;
    autosaved: string;
    saveFailed: string;
  };
  status: Record<SelectionStatus, string>;
  statusMessage: { SUBMITTED: string; APPROVED: string };
  fields: Record<SelectionFieldKey, FieldCopy>;
  attachments: {
    label: string;
    hint: string;
    add: string;
    uploading: (name: string) => string;
    remove: (name: string) => string;
    unavailable: string;
    max: (count: number) => string;
    tooMany: (remaining: number) => string;
    heic: string;
    failed: string;
    removeFailed: string;
  };
  expiry: (label: string) => string;
  email: {
    subject: (job: string) => string;
    greeting: (name: string) => string;
    greetingPlain: string;
    update: (selection: string, job: string) => string;
    open: string;
  };
  lookup: {
    title: string;
    intro: string;
    emailLabel: string;
    quoteLabel: string;
    quoteHint: string;
    submit: string;
    sending: string;
    sent: string;
    codeLabel: string;
    codeHint: string;
    codeSubmit: string;
    checking: string;
    codeInvalid: string;
    emailInvalid: string;
    linkInvalid: string;
    unavailable: string;
    differentEmail: string;
    help: string;
    wait: (minutes: number) => string;
  };
  lookupEmail: {
    subject: (quote: string) => string;
    intro: (quote: string) => string;
    codeLine: (code: string) => string;
    linkIntro: string;
    ignore: string;
  };
};

const en: PortalStrings = {
  language: { label: "Language", en: "English", es: "Español" },
  header: { call: "Call", text: "Text" },
  footer: {
    title: "Questions about a selection?",
    body: "Call or text us, or send an email. We're happy to help you decide.",
    email: "Email us",
    disclaimer:
      "Your choices help us order the right materials. They don't change your quote, contract, or price. If a selection affects cost, we'll talk with you first.",
  },
  closed: {
    invalid: {
      title: "This link isn't available",
      body: "The link may have been mistyped or replaced with a new one. Contact us and we'll help.",
    },
    unpublished: {
      title: "This link is paused",
      body: "The selections page is paused right now. Contact us and we'll send the link again when it's ready.",
    },
    revoked: {
      title: "This link was closed",
      body: "This selections link was closed and no longer opens. Contact us if you still need to choose materials.",
    },
    expired: {
      title: "This link has expired",
      body: "Contact us and we'll send you a new link to finish your material selections.",
    },
  },
  emailUs: "Email us",
  selections: {
    heading: "Your selections",
    completed: (done, total) => `${done} of ${total} completed`,
    progress: (done, total) => `${done} of ${total} selections completed`,
    optionalOnly: "No required selections",
    emptyTitle: "Nothing to choose yet",
    emptyBody: "We're still setting up your selections. Check back soon or contact us.",
    allDoneTitle: "All done. Thank you!",
    allDoneBody: "We'll review everything and reach out if anything needs a second look.",
  },
  resources: {
    heading: "Where to shop",
    description:
      "These are the stores and yards we recommend for the materials on this project. Open a site, pick the product, then add the link or a photo of the label on the selection below.",
  },
  card: {
    optional: "Optional",
    chooseBy: (date) => `Choose by ${date}`,
    quantity: "Approximate quantity",
    allowance: "Allowance",
    ideas: "Ideas to start with",
    changesTitle: "Our team asked for a change",
    productLinks: "Product links",
    productLink: (index) => `Product link ${index}`,
    removeLink: (index) => `Remove link ${index}`,
    addLink: "Add another link",
    notes: "Notes",
    notesHint: "Anything else we should know, like where you saw it or a second choice.",
    unsaved: "Unsaved changes",
    saving: "Saving draft…",
    saveDraft: "Save draft",
    submit: "Submit for review",
    submitting: "Submitting",
    confirmTitle: (title) => `Submit ${title}?`,
    confirmBody: "Our team will review your choice. After you submit, you can't edit it unless we send it back with questions.",
    confirm: "Submit",
    reload: "Reload",
    autosaved: "Draft saved.",
    saveFailed: "Something went wrong. Check your connection and try again.",
  },
  status: {
    NOT_STARTED: "Not started",
    DRAFT: "Draft",
    SUBMITTED: "Submitted",
    CHANGES_REQUESTED: "Changes requested",
    APPROVED: "Approved",
  },
  statusMessage: {
    SUBMITTED: "Submitted. Our team is reviewing it. Contact us if you need to change something.",
    APPROVED: "Approved by our team. We'll use this when ordering materials.",
  },
  fields: {
    productName: { label: "Product name", placeholder: "e.g. Calacatta Laza" },
    manufacturer: { label: "Brand or manufacturer", placeholder: "e.g. MSI" },
    modelSku: { label: "Model or SKU", placeholder: "From the tag or website" },
    color: { label: "Color", placeholder: "e.g. Agreeable Gray SW 7029" },
    finish: { label: "Finish", placeholder: "matte, polished, or brushed nickel" },
    dimensions: { label: "Size or dimensions", placeholder: "e.g. 12 x 24 in" },
    productUrls: { label: "Product links", placeholder: "https://" },
    attachments: { label: "Photos or spec sheets", placeholder: "" },
  },
  attachments: {
    label: "Photos or spec sheets",
    hint: "JPG, PNG, WebP, HEIC, or PDF up to 10 MB",
    add: "Add photos or files",
    uploading: (name) => `Uploading ${name}…`,
    remove: (name) => `Remove ${name}`,
    unavailable: "File uploads aren't available right now. Email photos to us instead.",
    max: (count) => `This selection has the maximum of ${count} files.`,
    tooMany: (remaining) => `You can add ${remaining} more file${remaining === 1 ? "" : "s"} to this selection.`,
    heic: "Saved. This browser can't preview HEIC photos. The file is still attached, and you can open it from a phone.",
    failed: "The upload failed. Try again.",
    removeFailed: "The file could not be removed. Try again.",
  },
  expiry: (label) => `Link valid through ${label} (11:59 PM CT)`,
  email: {
    subject: (job) => `Please update a material selection — ${job}`,
    greeting: (name) => `Hi ${name},`,
    greetingPlain: "Hi,",
    update: (selection, job) => `Please update "${selection}" for ${job}.`,
    open: "Open your portal link and submit the selection again:",
  },
  lookup: {
    title: "Material selections",
    intro: "Enter the email on your quote. If you have more than one project with us, add the quote number too.",
    emailLabel: "Email",
    quoteLabel: "Quote number",
    quoteHint: "Optional. Add this when you have more than one project with us.",
    submit: "Email me a code",
    sending: "Sending",
    sent: "If that matches an active portal, check your email for your verification code.",
    codeLabel: "Verification code",
    codeHint: "Enter the 6-digit code from the email. It works once, then it expires.",
    codeSubmit: "Open my selections",
    checking: "Checking",
    codeInvalid: "That code is not valid. Check the email and try again.",
    emailInvalid: "Enter the email address we have on file.",
    linkInvalid: "That link isn't available. Request a new code below.",
    unavailable: "The selections page is not available right now. Call us and we'll help.",
    differentEmail: "Use a different email",
    help: "Need help with a selection? Call us.",
    wait: (minutes) =>
      `Too many attempts from this network. Wait ${minutes} ${minutes === 1 ? "minute" : "minutes"} and try again.`,
  },
  lookupEmail: {
    subject: (quote) => `Your material selections code — quote ${quote}`,
    intro: (quote) =>
      `Use this code to open the material selections for quote ${quote}. It works once and expires in 12 minutes.`,
    codeLine: (code) => `Code: ${code}`,
    linkIntro: "Or open this one-time link:",
    ignore: "If you did not ask for this email, you can ignore it.",
  },
};

const es: PortalStrings = {
  language: { label: "Idioma", en: "English", es: "Español" },
  header: { call: "Llamar", text: "Texto" },
  footer: {
    title: "¿Preguntas sobre una selección?",
    body: "Llámenos o envíe un texto, o escriba un correo. Con gusto le ayudamos a decidir.",
    email: "Enviar correo",
    disclaimer:
      "Sus elecciones nos ayudan a pedir los materiales correctos. No cambian su cotización, su contrato ni el precio. Si una selección cambia el costo, se lo diremos primero.",
  },
  closed: {
    invalid: {
      title: "Este enlace no está disponible",
      body: "El enlace puede estar mal escrito o haber sido reemplazado. Contáctenos y le ayudamos.",
    },
    unpublished: {
      title: "Este enlace está en pausa",
      body: "La página de selecciones está en pausa. Contáctenos y le enviaremos el enlace cuando esté listo.",
    },
    revoked: {
      title: "Este enlace se cerró",
      body: "Este enlace de selecciones se cerró y ya no abre. Contáctenos si todavía necesita elegir materiales.",
    },
    expired: {
      title: "Este enlace venció",
      body: "Contáctenos y le enviaremos un enlace nuevo para terminar sus selecciones de materiales.",
    },
  },
  emailUs: "Enviar correo",
  selections: {
    heading: "Sus selecciones",
    completed: (done, total) => `${done} de ${total} completadas`,
    progress: (done, total) => `${done} de ${total} selecciones completadas`,
    optionalOnly: "No hay selecciones obligatorias",
    emptyTitle: "Todavía no hay nada que elegir",
    emptyBody: "Seguimos preparando sus selecciones. Vuelva pronto o contáctenos.",
    allDoneTitle: "Listo. ¡Gracias!",
    allDoneBody: "Revisaremos todo y le escribiremos si algo necesita un segundo vistazo.",
  },
  resources: {
    heading: "Dónde comprar",
    description:
      "Estas son las tiendas y los patios que recomendamos para los materiales de este proyecto. Abra un sitio, elija el producto y agregue el enlace o una foto de la etiqueta en la selección de abajo.",
  },
  card: {
    optional: "Opcional",
    chooseBy: (date) => `Elegir antes del ${date}`,
    quantity: "Cantidad aproximada",
    allowance: "Asignación",
    ideas: "Ideas para empezar",
    changesTitle: "Nuestro equipo pidió un cambio",
    productLinks: "Enlaces del producto",
    productLink: (index) => `Enlace del producto ${index}`,
    removeLink: (index) => `Quitar enlace ${index}`,
    addLink: "Agregar otro enlace",
    notes: "Notas",
    notesHint: "Algo más que debamos saber, como dónde lo vio o una segunda opción.",
    unsaved: "Cambios sin guardar",
    saving: "Guardando borrador…",
    saveDraft: "Guardar borrador",
    submit: "Enviar para revisión",
    submitting: "Enviando",
    confirmTitle: (title) => `¿Enviar ${title}?`,
    confirmBody: "Nuestro equipo revisará su elección. Después de enviarla, no podrá editarla a menos que se la devolvamos con preguntas.",
    confirm: "Enviar",
    reload: "Recargar",
    autosaved: "Borrador guardado.",
    saveFailed: "Algo salió mal. Revise su conexión e inténtelo de nuevo.",
  },
  status: {
    NOT_STARTED: "Sin empezar",
    DRAFT: "Borrador",
    SUBMITTED: "Enviado",
    CHANGES_REQUESTED: "Cambios pedidos",
    APPROVED: "Aprobado",
  },
  statusMessage: {
    SUBMITTED: "Enviado. Nuestro equipo lo está revisando. Contáctenos si necesita cambiar algo.",
    APPROVED: "Aprobado por nuestro equipo. Lo usaremos al pedir los materiales.",
  },
  fields: {
    productName: { label: "Nombre del producto", placeholder: "Calacatta Laza" },
    manufacturer: { label: "Marca o fabricante", placeholder: "MSI" },
    modelSku: { label: "Modelo o SKU", placeholder: "De la etiqueta o del sitio" },
    color: { label: "Color", placeholder: "Agreeable Gray SW 7029" },
    finish: { label: "Acabado", placeholder: "mate, pulido o níquel cepillado" },
    dimensions: { label: "Tamaño o medidas", placeholder: "12 x 24 in" },
    productUrls: { label: "Enlaces del producto", placeholder: "https://" },
    attachments: { label: "Fotos u hojas de especificaciones", placeholder: "" },
  },
  attachments: {
    label: "Fotos u hojas de especificaciones",
    hint: "JPG, PNG, WebP, HEIC o PDF de hasta 10 MB",
    add: "Agregar fotos o archivos",
    uploading: (name) => `Subiendo ${name}…`,
    remove: (name) => `Quitar ${name}`,
    unavailable: "Las cargas de archivos no están disponibles ahora. Envíenos las fotos por correo.",
    max: (count) => `Esta selección ya tiene el máximo de ${count} archivos.`,
    tooMany: (remaining) =>
      remaining === 1
        ? "Puede agregar 1 archivo más a esta selección."
        : `Puede agregar ${remaining} archivos más a esta selección.`,
    heic: "Guardado. Este navegador no puede mostrar fotos HEIC. El archivo sigue adjunto y puede abrirlo desde un teléfono.",
    failed: "La carga falló. Inténtelo de nuevo.",
    removeFailed: "No se pudo quitar el archivo. Inténtelo de nuevo.",
  },
  expiry: (label) => `El enlace funciona hasta el ${label} (11:59 p.m. CT)`,
  email: {
    subject: (job) => `Actualice una selección de materiales — ${job}`,
    greeting: (name) => `Hola ${name},`,
    greetingPlain: "Hola,",
    update: (selection, job) => `Actualice «${selection}» para ${job}.`,
    open: "Abra su enlace y envíe la selección de nuevo:",
  },
  lookup: {
    title: "Selecciones de materiales",
    intro: "Escriba el correo de su cotización. Si tiene más de un proyecto con nosotros, agregue también el número de cotización.",
    emailLabel: "Correo",
    quoteLabel: "Número de cotización",
    quoteHint: "Opcional. Agréguelo cuando tenga más de un proyecto con nosotros.",
    submit: "Enviarme un código",
    sending: "Enviando",
    sent: "Si coincide con un portal activo, revise su correo para ver el código de verificación.",
    codeLabel: "Código de verificación",
    codeHint: "Escriba el código de 6 dígitos del correo. Funciona una vez y después vence.",
    codeSubmit: "Abrir mis selecciones",
    checking: "Revisando",
    codeInvalid: "Ese código no es válido. Revise el correo e inténtelo de nuevo.",
    emailInvalid: "Escriba el correo electrónico que tenemos registrado.",
    linkInvalid: "Ese enlace no está disponible. Pida un código nuevo abajo.",
    unavailable: "La página de selecciones no está disponible ahora. Llámenos y le ayudamos.",
    differentEmail: "Usar otro correo",
    help: "¿Necesita ayuda con una selección? Llámenos.",
    wait: (minutes) =>
      `Demasiados intentos desde esta red. Espere ${minutes} ${minutes === 1 ? "minuto" : "minutos"} e inténtelo de nuevo.`,
  },
  lookupEmail: {
    subject: (quote) => `Su código de selecciones de materiales — cotización ${quote}`,
    intro: (quote) =>
      `Use este código para abrir las selecciones de materiales de la cotización ${quote}. Funciona una vez y vence en 12 minutos.`,
    codeLine: (code) => `Código: ${code}`,
    linkIntro: "O abra este enlace de un solo uso:",
    ignore: "Si usted no pidió este correo, puede ignorarlo.",
  },
};

const COPY: Record<PortalLocale, PortalStrings> = { en, es };

export function portalCopy(locale: PortalLocale): PortalStrings {
  return COPY[locale];
}

const SERVER_EXACT: Record<string, string> = {
  "This link is no longer active. Contact us for a new one.": "Este enlace ya no está activo. Contáctenos para recibir uno nuevo.",
  "Too many changes in a short time. Wait a few minutes and try again.":
    "Demasiados cambios en poco tiempo. Espere unos minutos e inténtelo de nuevo.",
  "File removed.": "Archivo quitado.",
  "Uploads are not available right now.": "Las cargas no están disponibles ahora.",
  "That upload doesn't belong to this selection.": "Esa carga no pertenece a esta selección.",
  "That file couldn't be used. Use a JPG, PNG, WebP, HEIC, or PDF under 10 MB.":
    "No se pudo usar ese archivo. Use un JPG, PNG, WebP, HEIC o PDF de menos de 10 MB.",
  "That selection is no longer part of this portal.": "Esa selección ya no forma parte de este portal.",
  "This selection changed in another window. Reload the page to see the latest version.":
    "Esta selección cambió en otra ventana. Recargue la página para ver la versión más reciente.",
  "This selection was already submitted. Contact us if you need to change it.":
    "Esta selección ya se envió. Contáctenos si necesita cambiarla.",
  "Add at least one detail, link, note, or file before submitting.":
    "Agregue al menos un detalle, un enlace, una nota o un archivo antes de enviar.",
  "Submitted. Our team will review it and let you know if anything needs to change.":
    "Enviado. Nuestro equipo lo revisará y le avisará si algo necesita un cambio.",
  "Draft saved.": "Borrador guardado.",
  "That file was already removed.": "Ese archivo ya se quitó.",
  "Files that were already submitted stay with the record. Contact us if one needs to go.":
    "Los archivos ya enviados se quedan en el registro. Contáctenos si hay que quitar uno.",
  "Files aren't needed for this selection.": "Esta selección no necesita archivos.",
  "Product links must be 500 characters or fewer.": "Los enlaces del producto pueden tener hasta 500 caracteres.",
  "Notes must be 2000 characters or fewer.": "Las notas pueden tener hasta 2000 caracteres.",
  "You can add up to 10 files to each selection.": "Puede agregar hasta 10 archivos en cada selección.",
  "Add up to 5 product links.": "Agregue hasta 5 enlaces del producto.",
};

const FIELD_LABEL_ES: Record<string, string> = Object.fromEntries(
  SELECTION_FIELDS.map((field) => [field.label, es.fields[field.key].label]),
);

/** Customer-facing server messages. English stays as written. Spanish covers the known phrases. */
export function translateCustomerMessage(locale: PortalLocale, message: string): string {
  if (locale === "en") return message;
  const exact = SERVER_EXACT[message];
  if (exact) return exact;
  const limit = /^(.+) must be (\d+) characters or fewer\.$/.exec(message);
  if (limit) {
    const label = FIELD_LABEL_ES[limit[1]] ?? limit[1];
    return `${label} puede tener hasta ${limit[2]} caracteres.`;
  }
  const link = /^“([\s\S]+)” isn't a valid web link\.$/.exec(message);
  if (link) return `«${link[1]}» no es un enlace web válido.`;
  const links = /^Add up to (\d+) product links\.$/.exec(message);
  if (links) return `Agregue hasta ${links[1]} enlaces del producto.`;
  const notes = /^Notes must be (\d+) characters or fewer\.$/.exec(message);
  if (notes) return `Las notas pueden tener hasta ${notes[1]} caracteres.`;
  const files = /^You can add up to (\d+) files to each selection\.$/.exec(message);
  if (files) return `Puede agregar hasta ${files[1]} archivos en cada selección.`;
  const transition = /^Cannot ([a-z ]+) a selection that is ([a-z ]+)\.$/.exec(message);
  if (transition) return "Esta selección no se puede cambiar en su estado actual. Contáctenos si necesita ayuda.";
  return message;
}

export function collectPortalStrings(locale: PortalLocale): string[] {
  const copy = portalCopy(locale);
  const out: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === "string") out.push(value);
    else if (typeof value === "function") {
      const samples =
        value.length >= 2
          ? [value("Kitchen floor", "Kitchen (Quote #12)"), value(2, 4), value("Dec 20, 2026")]
          : [value("Kitchen floor"), value(3), value("Dec 20, 2026")];
      for (const sample of samples) if (typeof sample === "string") out.push(sample);
    } else if (value && typeof value === "object") {
      for (const nested of Object.values(value)) walk(nested);
    }
  };
  walk(copy);
  if (locale === "es") out.push(...Object.values(SERVER_EXACT));
  return out;
}

export { SERVER_EXACT };
