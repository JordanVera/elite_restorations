/**
 * On-site consultation prompt for area hub pages.
 *
 * There is no public booking calendar on this site. `/contact` and
 * `/es/contact` are the visit form (`isVisitContactPath`). The project
 * details form at `/estimate-request` is a different path, so this
 * prompt does not send people there.
 */

export const CONSULTATION_DELAY_MS = 14_000;
export const CONSULTATION_SCROLL_RATIO = 0.45;
/** Returning visitors who closed the prompt stay quiet for this long. */
export const CONSULTATION_DISMISS_MS = 30 * 24 * 60 * 60 * 1000;
export const CONSULTATION_STORAGE_KEY = 'elite-onsite-consultation-dismissed';

export type ConsultationLocale = 'en' | 'es';

export type ConsultationCopy = {
  eyebrow: string;
  title: string;
  body: string;
  fee: string;
  cta: string;
  dismiss: string;
  close: string;
  phone: string;
  note: string;
};

type Store = {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
};

export type DismissalStores = {
  session: Store;
  local: Store;
};

export function consultationCopy(locale: ConsultationLocale, areaName: string): ConsultationCopy {
  if (locale === 'es') {
    return {
      eyebrow: 'Consulta en casa',
      title: `¿Planea una remodelación en ${areaName}?`,
      body: 'Una consulta en casa es una visita programada. Recorremos la cocina, el baño o los pisos con usted y hablamos del alcance antes de ponerle precio al trabajo.',
      fee: 'Sin cargo por la consulta',
      cta: 'Agenda una consulta en casa',
      dismiss: 'Ahora no',
      close: 'Cerrar',
      phone: 'O llame al',
      note: `Consulta en ${areaName}.`,
    };
  }
  return {
    eyebrow: 'On-site consultation',
    title: `Planning a remodel in ${areaName}?`,
    body: 'An on-site consultation is a scheduled visit at the house. We walk the kitchen, the bath, or the floors with you and talk through the scope before any work is priced.',
    fee: 'Consultation fee waived',
    cta: 'Schedule an on-site consultation',
    dismiss: 'Not now',
    close: 'Close',
    phone: 'Or call',
    note: `On-site consultation in ${areaName}.`,
  };
}

export function consultationHref(locale: ConsultationLocale, areaName: string) {
  const path = locale === 'es' ? '/es/contact' : '/contact';
  const note = consultationCopy(locale, areaName).note;
  return `${path}?note=${encodeURIComponent(note)}#request`;
}

export function scrollPastThreshold(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number,
  ratio = CONSULTATION_SCROLL_RATIO,
) {
  const max = scrollHeight - innerHeight;
  if (max <= 0) return false;
  return scrollY / max >= ratio;
}

export function isDismissed(sessionValue: string | null, localValue: string | null, now: number) {
  if (sessionValue) return true;
  if (!localValue) return false;
  const at = Number(localValue);
  if (!Number.isFinite(at)) return true;
  return now - at < CONSULTATION_DISMISS_MS;
}

export function readDismissal(stores: DismissalStores, now = Date.now()) {
  return isDismissed(readItem(stores.session), readItem(stores.local), now);
}

export function writeDismissal(stores: DismissalStores, now = Date.now()) {
  const value = String(now);
  writeItem(stores.session, value);
  writeItem(stores.local, value);
}

function readItem(store: Store) {
  try {
    return store.getItem(CONSULTATION_STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeItem(store: Store, value: string) {
  try {
    store.setItem(CONSULTATION_STORAGE_KEY, value);
  } catch {
    /* Private browsing can reject storage. The prompt still closes. */
  }
}
