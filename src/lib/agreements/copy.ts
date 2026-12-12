import { AGREEMENT_BUSINESS, ESIGN_CONSENT_VERSION } from "@/lib/agreements/constants";
import type { PortalLocale } from "@/lib/selections/portal-copy";

export type AgreementSignError =
  | "closed"
  | "missing"
  | "consent"
  | "name"
  | "email"
  | "signature"
  | "signed"
  | "mismatch"
  | "unreadable"
  | "rate"
  | "generic";

type AgreementStrings = {
  heading: string;
  intro: string;
  legal: string;
  consent: string;
  consentVersion: string;
  viewerTitle: string;
  openPdf: string;
  downloadOriginal: string;
  downloadSigned: string;
  printedName: string;
  printedNameHint: string;
  email: string;
  emailHint: string;
  draw: string;
  type: string;
  drawHint: string;
  typeHint: string;
  typePlaceholder: string;
  clear: string;
  sign: string;
  signing: string;
  signedTitle: string;
  signedBody: string;
  signedAt: string;
  hashLabel: string;
  previewFailed: string;
  errors: Record<AgreementSignError, string>;
};

const phone = AGREEMENT_BUSINESS.phoneDisplay;
const business = AGREEMENT_BUSINESS.name;

const en: AgreementStrings = {
  heading: "Representation Agreement",
  intro:
    "Review the Representation Agreement for this project. When you are ready, accept the electronic signature consent, type your full printed name, and sign.",
  legal: `Electronic signature under the federal ESIGN Act and the Texas UETA. ${business} keeps the signed file with this portal. Call ${phone} with questions before you sign.`,
  consent: `I agree to use an electronic signature for this Representation Agreement. I read the document in this portal. My electronic signature has the same effect as a handwritten signature under the federal ESIGN Act and the Texas Uniform Electronic Transactions Act (UETA). ${business} will keep the signed agreement and this consent. Call ${phone} with questions before you sign.`,
  consentVersion: `Consent version ${ESIGN_CONSENT_VERSION}`,
  viewerTitle: "Representation Agreement PDF",
  openPdf: "Open the PDF",
  downloadOriginal: "Download the agreement",
  downloadSigned: "Download your signed PDF",
  printedName: "Full printed name",
  printedNameHint: "Type your name the way it should appear under the signature.",
  email: "Email (optional)",
  emailHint: "Used only on the signature record for this agreement.",
  draw: "Draw signature",
  type: "Type signature",
  drawHint: "Sign with a finger or a mouse. Use Clear to start over.",
  typeHint: "Type the signature you want on the agreement.",
  typePlaceholder: "Your signature",
  clear: "Clear",
  sign: "Sign agreement",
  signing: "Signing",
  signedTitle: "This agreement is signed",
  signedBody: `A copy of the signed PDF stays on this portal. ${business} can open the same file. Call ${phone} if you need help.`,
  signedAt: "Signed",
  hashLabel: "Document hash",
  previewFailed: "The preview could not be shown here. Open the PDF to read it.",
  errors: {
    closed: "This link is no longer active. Contact us for a new one.",
    missing: "There is no agreement to sign on this link.",
    consent: "Check the electronic signature consent before you sign.",
    name: "Type your full printed name.",
    email: "Enter a valid email, or leave it blank.",
    signature: "Add a signature before you sign.",
    signed: "This agreement is already signed.",
    mismatch: "This file changed before it was signed. Contact us and we will send a fresh copy.",
    unreadable: "The agreement could not be opened. Contact us and we will help.",
    rate: "Too many attempts in a short time. Wait a few minutes and try again.",
    generic: "The agreement could not be signed. Check your connection and try again.",
  },
};

const es: AgreementStrings = {
  heading: "Acuerdo de representación",
  intro:
    "Revise el acuerdo de representación de este proyecto. Cuando esté listo, acepte el consentimiento de firma electrónica, escriba su nombre completo y firme.",
  legal: `Firma electrónica según la ley federal ESIGN Act y la UETA de Texas. ${business} guarda el archivo firmado en este portal. Llame al ${phone} si tiene preguntas antes de firmar.`,
  consent: `Acepto usar una firma electrónica para este acuerdo de representación. Leí el documento en este portal. Mi firma electrónica tiene el mismo efecto que una firma manuscrita según la ley federal ESIGN Act y la Ley Uniforme de Transacciones Electrónicas de Texas (UETA). ${business} conservará el acuerdo firmado y este consentimiento. Llame al ${phone} si tiene preguntas antes de firmar.`,
  consentVersion: `Versión del consentimiento ${ESIGN_CONSENT_VERSION}`,
  viewerTitle: "PDF del acuerdo de representación",
  openPdf: "Abrir el PDF",
  downloadOriginal: "Descargar el acuerdo",
  downloadSigned: "Descargar su PDF firmado",
  printedName: "Nombre completo en letra de molde",
  printedNameHint: "Escriba su nombre como debe aparecer bajo la firma.",
  email: "Correo electrónico (opcional)",
  emailHint: "Solo se usa en el registro de firma de este acuerdo.",
  draw: "Dibujar la firma",
  type: "Escribir la firma",
  drawHint: "Firme con el dedo o con el ratón. Use Borrar para empezar de nuevo.",
  typeHint: "Escriba la firma que quiere en el acuerdo.",
  typePlaceholder: "Su firma",
  clear: "Borrar",
  sign: "Firmar el acuerdo",
  signing: "Firmando",
  signedTitle: "Este acuerdo está firmado",
  signedBody: `Una copia del PDF firmado permanece en este portal. ${business} puede abrir el mismo archivo. Llame al ${phone} si necesita ayuda.`,
  signedAt: "Firmado",
  hashLabel: "Hash del documento",
  previewFailed: "La vista previa no se pudo mostrar aquí. Abra el PDF para leerlo.",
  errors: {
    closed: "Este enlace ya no está activo. Contáctenos para recibir uno nuevo.",
    missing: "No hay un acuerdo para firmar en este enlace.",
    consent: "Marque el consentimiento de firma electrónica antes de firmar.",
    name: "Escriba su nombre completo.",
    email: "Escriba un correo válido o déjelo en blanco.",
    signature: "Agregue una firma antes de firmar.",
    signed: "Este acuerdo ya está firmado.",
    mismatch: "Este archivo cambió antes de la firma. Contáctenos y le enviaremos una copia nueva.",
    unreadable: "No se pudo abrir el acuerdo. Contáctenos y le ayudaremos.",
    rate: "Demasiados intentos en poco tiempo. Espere unos minutos e inténtelo de nuevo.",
    generic: "No se pudo firmar el acuerdo. Revise su conexión e inténtelo de nuevo.",
  },
};

const COPY: Record<PortalLocale, AgreementStrings> = { en, es };

export function agreementCopy(locale: PortalLocale): AgreementStrings {
  return COPY[locale];
}

export function collectAgreementStrings(locale: PortalLocale): string[] {
  const copy = agreementCopy(locale);
  const out: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === "string") out.push(value);
    else if (value && typeof value === "object") {
      for (const nested of Object.values(value)) walk(nested);
    }
  };
  walk(copy);
  return out;
}
