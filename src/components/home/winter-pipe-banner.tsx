import { SiteLink } from '@/components/site-link';
import { IconArrowUpRight } from '@/components/icons';

import { assertCopyAllowed } from '@/lib/copy-guards';
import { site } from '@/lib/site';

const blocked =
  /77082|281-748-0227|2817480227|free estimate|estimado gratis|\bmold\b|\bmoho\b/i;

const copy = {
  en: {
    kicker: 'Winter · Houston cold snaps',
    title: 'Burst and frozen pipes',
    body: 'Houston cold snaps split pipes in attics, exterior walls, and hose bibs. For the water that follows, we do emergency water damage restoration.',
    guide: 'See what to do first',
    guideHref: '/burst-frozen-pipe-water-damage-houston',
    schedule: 'Schedule service',
    call: 'Call',
    note: 'Burst or frozen pipe after a Houston cold snap.',
    contact: '/contact',
  },
  es: {
    kicker: 'Invierno · Heladas en Houston',
    title: 'Tubos reventados y congelados',
    body: 'Una helada en Houston parte tubos en el ático, en paredes exteriores y en llaves de jardín. Si el agua ya salió, hacemos la restauración de emergencia por daño de agua.',
    guide: 'Vea qué hacer primero',
    guideHref: '/es/burst-frozen-pipe-water-damage-houston',
    schedule: 'Programar servicio',
    call: 'Llamar',
    note: 'Tubo reventado o congelado después de una helada en Houston.',
    contact: '/es/contact',
  },
} as const;

function bannerText(locale: keyof typeof copy) {
  const text = copy[locale];
  return [
    text.kicker,
    text.title,
    text.body,
    text.guide,
    text.schedule,
    `${text.call} ${site.phone.display}`,
    text.note,
  ].join('\n');
}

for (const locale of ['en', 'es'] as const) {
  const blob = bannerText(locale);
  assertCopyAllowed(locale === 'es' ? 'es/winter-pipe-banner' : 'winter-pipe-banner', blob);
  if (blocked.test(blob)) {
    throw new Error(`winter-pipe-banner (${locale}) uses a blocked phone, ZIP, or claim`);
  }
}

function scheduleHref(locale: keyof typeof copy) {
  const text = copy[locale];
  const params = new URLSearchParams({
    service: 'water-damage',
    note: text.note,
  });
  return `${text.contact}?${params.toString()}#request`;
}

export function WinterPipeBanner({ locale = 'en' }: { locale?: 'en' | 'es' }) {
  const text = copy[locale];

  return (
    <aside className="kitchen-seasonal" aria-labelledby="winter-pipe-heading">
      <div className="kitchen-seasonal-panel gutter">
        <div className="kitchen-seasonal-copy">
          <p className="kitchen-seasonal-kicker">
            <span />
            {text.kicker}
          </p>
          <h2 id="winter-pipe-heading" className="kitchen-seasonal-title">
            {text.title}
          </h2>
          <p className="kitchen-seasonal-body">
            {text.body}{' '}
            <SiteLink href={text.guideHref}>{text.guide}</SiteLink>
          </p>
        </div>
        <div className="kitchen-seasonal-actions">
          <SiteLink className="kitchen-primary" href={scheduleHref(locale)}>
            {text.schedule} <IconArrowUpRight className="size-4" aria-hidden />
          </SiteLink>
          <a className="kitchen-secondary" href={site.phone.href}>
            {text.call} {site.phone.display}
          </a>
        </div>
      </div>
    </aside>
  );
}
