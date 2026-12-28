'use client';

import { SiteLink } from '@/components/site-link';
import { usePathname } from 'next/navigation';
import { IconArrowUpRight } from '@/components/icons';

import { LanguageSwitch } from '@/components/language-switch';
import { brandServiceLinks } from '@/lib/brand-nav';
import { googleReviews } from '@/lib/google-listing';
import { esServiceNames, isSpanishPath, serviceHref } from '@/lib/i18n';
import { waterCauseLinks } from '@/lib/water-cause-links';
import { nav, navSubmenu, site } from '@/lib/site';
import { orderedServiceNav } from '@/lib/service-nav';
import { SiteLogo } from './site-logo';

const linkClass = 'tap-link transition-colors hover:text-accent-ink';

const footerName: Record<string, string> = {
  'roofing-emergency-tarp-repair': 'Emergency Tarping',
  'water-damage-restoration': 'Water Damage',
  'painting-drywall-repair': 'Painting & Drywall',
};

const hourDayEs: Record<string, string> = {
  'Monday through Saturday': 'Lunes a sábado',
  Sunday: 'Domingo',
};

const hourTimeEs: Record<string, string> = {
  Closed: 'Cerrado',
  '8:00 AM to 6:00 PM': '8:00 a. m. a 6:00 p. m.',
};

const waterCauseLabelEs: Record<string, string> = {
  'burst-frozen-pipe-water-damage-houston': 'Tubos congelados y reventados',
  'water-heater-leak-damage-houston': 'Fugas del calentador',
  'dishwasher-leak-water-damage-houston': 'Fugas y desbordes del lavavajillas',
  'toilet-overflow-water-damage-houston': 'Desborde del inodoro',
};

const esNav: Record<string, { href: string; label: string }> = {
  '/services': { href: '/es/services', label: 'Servicios' },
  '/projects': { href: '/es/projects', label: 'Proyectos' },
  '/resources': { href: '/es/resources', label: 'Recursos' },
  '/resources/homeowners': { href: '/es/resources/homeowners', label: 'Propietarios' },
  '/resources/realtors': { href: '/es/resources/realtors', label: 'Agentes inmobiliarios' },
  '/about': { href: '/es/about', label: 'Nosotros' },
  '/blog': { href: '/es/blog', label: 'Blog' },
  '/contact': { href: '/es/contact', label: 'Contacto' },
  '/emergency': { href: '/es/emergency', label: 'Emergencia' },
  '/emergency-water-damage': { href: '/es/emergency-water-damage', label: 'Emergencia de agua' },
};

const esChildLabel: Record<string, string> = {
  'Water emergency': 'Agua urgente',
  'Roof and water help': 'Techo y agua',
};

export function SiteFooter() {
  const es = isSpanishPath(usePathname() || '/');
  const year = new Date().getFullYear();
  const newTab = es ? ' (se abre en una pestaña nueva)' : ' (opens in a new tab)';

  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="gutter mx-auto max-w-[120rem] pt-16 pb-8 md:pt-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-muted-foreground">
              {es ? 'Empecemos' : 'Start a conversation'}
            </p>
            <a
              href={site.phone.href}
              className="tap-link font-display mt-4 flex text-[clamp(1.7rem,8vw,3.75rem)] leading-none tracking-[-0.03em] transition-colors hover:text-accent-ink"
            >
              {site.phone.display}
            </a>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">
              {es
                ? 'Llame, escriba o envíe una solicitud. Estimados de remodelación y restauración en el área de Houston.'
                : 'Call, email or send a request. Estimates for remodeling and restoration across Greater Houston.'}
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <a
                href={`mailto:${site.email}`}
                className="tap-link items-center gap-1.5 underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {site.email}
                <IconArrowUpRight className="size-3.5" />
              </a>
              <SiteLink
                href={es ? '/es/contact' : '/contact'}
                className="tap-link items-center gap-1.5 underline decoration-foreground/30 underline-offset-[0.45em] transition-colors hover:decoration-accent-ink"
              >
                {es ? 'Solicite un presupuesto' : 'Request an estimate'}
                <IconArrowUpRight className="size-3.5" />
              </SiteLink>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-border pt-10 lg:grid-cols-5">
          <nav className="lg:col-span-4" aria-label={es ? 'Servicios' : 'Services'}>
            <h2 className="eyebrow text-muted-foreground">{es ? 'Servicios' : 'Services'}</h2>
            <ul className="mt-4 columns-2 gap-x-8 text-sm sm:columns-3 lg:columns-4">
              {orderedServiceNav().map((service) => (
                <li key={service.slug} className="mb-2.5 break-inside-avoid">
                  <SiteLink
                    href={es ? serviceHref(service.slug, 'es') : `/${service.slug}`}
                    className={linkClass}
                  >
                    {es && service.slug in esServiceNames
                      ? esServiceNames[service.slug as keyof typeof esServiceNames]
                      : (footerName[service.slug] ?? service.name)}
                  </SiteLink>
                </li>
              ))}
              {brandServiceLinks.map((item) => (
                <li key={item.href} className="mb-2.5 break-inside-avoid">
                  <SiteLink href={es ? item.esHref : item.href} className={linkClass}>
                    {es ? item.esLabel : item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={es ? 'Empresa' : 'Company'}>
            <h2 className="eyebrow text-muted-foreground">{es ? 'Empresa' : 'Company'}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <SiteLink href={es ? (esNav[item.href]?.href ?? item.href) : item.href} className={linkClass}>
                    {es
                      ? (esNav[item.href]?.label ?? item.label)
                      : item.href === '/emergency-water-damage'
                        ? 'Emergency water damage'
                        : item.label}
                  </SiteLink>
                  {navSubmenu(item).length > 0 ? (
                    <ul className="mt-2 space-y-2 border-l border-border pl-3">
                      {navSubmenu(item).map((child) => (
                        <li key={child.href}>
                          <SiteLink
                            href={es ? (esNav[child.href]?.href ?? child.href) : child.href}
                            className="tap-link text-muted-foreground transition-colors hover:text-accent-ink"
                          >
                            {es
                              ? (esChildLabel[child.label] ?? esNav[child.href]?.label ?? child.label)
                              : child.label}
                          </SiteLink>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
              <li>
                <SiteLink href={es ? '/es/restoration' : '/restoration'} className={linkClass}>
                  {es ? 'Restauración en Houston' : 'Houston restoration services'}
                </SiteLink>
              </li>
              <li>
                <SiteLink
                  href={es ? '/es/restoration-company-houston' : '/restoration-company-houston'}
                  className={linkClass}
                >
                  {es ? 'Empresa de restauración en Houston' : 'Restoration company in Houston'}
                </SiteLink>
              </li>
              <li>
                <SiteLink
                  href={es ? '/es/restoration-vs-remodel' : '/restoration-vs-remodel'}
                  className={linkClass}
                >
                  {es ? 'Restauración o remodelación' : 'Restoration or a remodel'}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/es/permits' : '/permits'} className={linkClass}>
                  {es ? 'Permisos en Houston' : 'Houston permit handling'}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/es/houston-storm-damage' : '/houston-storm-damage'} className={linkClass}>
                  {es ? 'Daño por tormenta' : 'Storm damage'}
                </SiteLink>
              </li>
              <li>
                <SiteLink
                  href={es ? '/es/commercial-storm-restoration' : '/commercial-storm-restoration'}
                  className={linkClass}
                >
                  {es ? 'Comercios y apartamentos' : 'Commercial and apartments'}
                </SiteLink>
              </li>
              <li>
                <SiteLink
                  href={es ? '/es/insurance-claims/companies' : '/insurance-claims/companies'}
                  className={linkClass}
                >
                  {es ? 'Guías de aseguradoras' : 'Insurer guides'}
                </SiteLink>
              </li>
              {waterCauseLinks.map((cause) => (
                <li key={cause.slug}>
                  <SiteLink href={es ? `/es/${cause.slug}` : `/${cause.slug}`} className={linkClass}>
                    {es ? waterCauseLabelEs[cause.slug] : cause.hubHeading}
                  </SiteLink>
                </li>
              ))}
              <li>
                <SiteLink href={es ? '/es/testimonials' : '/testimonials'} className={linkClass}>
                  {es ? 'Reseñas' : 'Reviews'}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/es/blog' : '/blog'} className={linkClass}>
                  Blog
                </SiteLink>
              </li>
              <li>
                <SiteLink href="/es/blog" className={linkClass}>
                  Blog en español
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/es/privacy' : '/privacy'} className={linkClass}>
                  {es ? 'Privacidad' : 'Privacy'}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/es/terms' : '/terms'} className={linkClass}>
                  {es ? 'Términos' : 'Terms'}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/es/warranty' : '/warranty'} className={linkClass}>
                  {es ? 'Garantía' : 'Warranty'}
                </SiteLink>
              </li>
              <li>
                <SiteLink href={es ? '/portal?lang=es' : '/portal'} className={linkClass}>
                  {es ? 'Portal de selección de materiales' : 'Material selections portal'}
                </SiteLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          <div>
            <SiteLogo className="h-10" />
            <address className="mt-4 text-sm not-italic leading-relaxed text-muted-foreground">
              <p className="text-foreground">{site.name}</p>
              <p>{site.address.streetAddress}</p>
              <p>
                {site.address.addressLocality}, {site.address.addressRegion}{' '}
                {site.address.postalCode}
              </p>
              <a
                href={site.phone.href}
                className="tap-link mt-2 text-foreground transition-colors hover:text-accent-ink"
              >
                {site.phone.display}
              </a>
            </address>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="eyebrow text-foreground">{es ? 'Horario' : 'Hours'}</p>
            <ul className="mt-3 space-y-2">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="block">{es ? (hourDayEs[h.days] ?? h.days) : h.days}</span>
                  <span className="block text-foreground/80">{es ? (hourTimeEs[h.time] ?? h.time) : h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-sm text-muted-foreground">
            <p className="eyebrow text-foreground">{es ? 'En otros lugares' : 'Elsewhere'}</p>
            <ul className="mt-3 space-y-1">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-link transition-colors hover:text-foreground"
                  >
                    {s.label}
                    <span className="sr-only">{newTab}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={googleReviews.reviewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-link transition-colors hover:text-foreground"
                >
                  {es ? 'Déjenos una reseña en Google' : 'Leave us a Google review'}
                  <span className="sr-only">{newTab}</span>
                </a>
              </li>
            </ul>
          </div>
          <div className="text-xs leading-relaxed text-muted-foreground lg:text-right">
            <p>
              {es
                ? `© ${year} ${site.name}. Empresa familiar en Houston desde ${site.founded}. Servimos el área de Houston, Texas.`
                : `© ${year} ${site.name}. Family owned and operated in Houston since ${site.founded}. Serving Greater Houston, Texas.`}
            </p>
            {/* div, not p: LanguageSwitch renders a nav, which cannot nest in a p. */}
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 lg:justify-end">
              <LanguageSwitch />
              <SiteLink href="/privacy" className={linkClass}>
                {es ? 'Privacidad' : 'Privacy'}
              </SiteLink>
              <SiteLink href="/terms" className={linkClass}>
                {es ? 'Términos' : 'Terms'}
              </SiteLink>
              <SiteLink href={es ? '/es/warranty' : '/warranty'} className={linkClass}>
                {es ? 'Garantía' : 'Warranty'}
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
