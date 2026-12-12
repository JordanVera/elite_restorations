import type { PortalLocale } from "@/lib/selections/portal-copy";

export type DocumentCopy = {
  heading: string;
  empty: string;
  warrantyTitle: string;
  warrantyBody: string;
  warrantyLink: string;
  view: string;
  download: string;
  uploaded: string;
};

const en: DocumentCopy = {
  heading: "Your Documents",
  empty: "Your contract and project documents will appear here once uploaded by our team.",
  warrantyTitle: "Workmanship warranty",
  warrantyBody:
    "Remodeling and water restoration include a 1-year workmanship warranty. Roofing includes a 5-year workmanship warranty. This warranty covers workmanship only. It does not cover materials.",
  warrantyLink: "Read the full warranty",
  view: "View",
  download: "Download",
  uploaded: "Uploaded",
};

const es: DocumentCopy = {
  heading: "Sus Documentos",
  empty: "Su contrato y los documentos del proyecto aparecerán aquí cuando nuestro equipo los suba.",
  warrantyTitle: "Garantía de mano de obra",
  warrantyBody:
    "La remodelación y la restauración por daño de agua incluyen 1 año de garantía de mano de obra. Los techos incluyen 5 años de garantía de mano de obra. Esta garantía cubre solo la mano de obra. No cubre materiales.",
  warrantyLink: "Lea la garantía completa",
  view: "Ver",
  download: "Descargar",
  uploaded: "Subido",
};

export function documentCopy(locale: PortalLocale): DocumentCopy {
  return locale === "es" ? es : en;
}

export function warrantyPath(locale: PortalLocale): "/warranty" | "/es/warranty" {
  return locale === "es" ? "/es/warranty" : "/warranty";
}
