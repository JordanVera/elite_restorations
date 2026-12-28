'use client';

import * as React from 'react';
import { SiteLink } from '@/components/site-link';
import { usePathname } from 'next/navigation';
import * as Dialog from 'radix-ui/dialog';
import { ArrowUpRight, ChevronDown, Phone, X } from 'lucide-react';

import { LanguageSwitchLinks } from '@/components/language-switch-links';
import { SiteLogo } from '@/components/site-logo';
import { ThemeToggleGate } from '@/components/theme-toggle-gate';
import { Button } from '@/components/ui/button';
import { brandServiceLinks } from '@/lib/brand-nav';
import { esServiceNames, isSpanishPath, serviceHref } from '@/lib/i18n';
import { isLocalLandingPath } from '@/lib/local-paths';
import { isServicePagePath, orderedServiceNav } from '@/lib/service-nav';
import {
  ctaHref,
  customerPortalLink,
  emergencyHref,
  nav,
  navSubmenu,
  site,
  type NavItem,
} from '@/lib/site';
import { cn } from '@/lib/utils';

const esNavLabels: Record<string, string> = {
  '/': 'Inicio',
  '/services': 'Servicios',
  '/projects': 'Proyectos',
  '/resources': 'Recursos',
  '/resources/homeowners': 'Propietarios',
  '/resources/realtors': 'Agentes inmobiliarios',
  [customerPortalLink.href]: customerPortalLink.esLabel,
  '/about': 'Nosotros',
  '/blog': 'Blog',
  '/contact': 'Contacto',
  '/emergency': 'Emergencia',
  '/emergency-water-damage': 'Emergencia de agua',
  'Water emergency': 'Agua urgente',
  'Roof and water help': 'Techo y agua',
};

export function MobileNav({
  className,
  initialOpen = false,
}: {
  className?: string;
  initialOpen?: boolean;
}) {
  const pathname = usePathname() || '/';
  const es = isSpanishPath(pathname);
  const [openOn, setOpenOn] = React.useState<string | null>(
    initialOpen ? pathname : null,
  );
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const open = openOn === pathname;
  const homeHref = es ? '/es' : '/';
  const estimateHref = es ? '/es/contact' : ctaHref;

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpenOn(next ? pathname : null);
        if (!next) setServicesOpen(false);
      }}
    >
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={es ? 'Abrir el menú' : 'Open menu'}
          className={cn(
            'group inline-flex h-11 items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] md:text-[0.72rem]',
            className,
          )}
        >
          {es ? 'Menú' : 'Menu'}
          <span aria-hidden className="flex w-6 flex-col gap-[6px]">
            <span className="h-px w-full bg-current transition-all group-hover:w-4" />
            <span className="h-px w-4 bg-current transition-all group-hover:w-full" />
          </span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-background data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 duration-300" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-background outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 duration-300"
        >
          <Dialog.Title className="sr-only">
            {es ? 'Navegación del sitio' : 'Site navigation'}
          </Dialog.Title>
          <div className="gutter flex h-20 shrink-0 items-center justify-between">
            <SiteLink href={homeHref} aria-label="Elite Restorations, home">
              <SiteLogo />
            </SiteLink>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex h-11 items-center gap-3 text-[0.75rem] font-medium uppercase tracking-[0.16em] sm:tracking-[0.22em] md:text-[0.72rem]"
              >
                {es ? 'Cerrar' : 'Close'}
                <X className="size-5" aria-hidden />
              </button>
            </Dialog.Close>
          </div>
          <div className="gutter border-b border-border pb-4">
            <p className="eyebrow text-muted-foreground">{es ? 'Idioma' : 'Language'}</p>
            <LanguageSwitchLinks pathname={pathname} labels="full" className="mt-1" />
          </div>

          <nav
            aria-label="Primary"
            className="gutter flex min-h-0 flex-1 flex-col overflow-y-auto py-8"
          >
            <ul className="flex flex-col">
              {[{ href: '/', label: 'Home' }, ...nav].map((item, i) => {
                const bare = es
                  ? pathname === '/es'
                    ? '/'
                    : pathname.startsWith('/es/')
                      ? pathname.slice(3)
                      : pathname
                  : pathname;
                const esHref: Record<string, string> = {
                  '/': '/es',
                  '/contact': '/es/contact',
                  '/emergency': '/es/emergency',
                  '/emergency-water-damage': '/es/emergency-water-damage',
                  '/services': '/es/services',
                  '/blog': '/es/blog',
                  '/projects': '/es/projects',
                  '/about': '/es/about',
                  '/resources': '/es/resources',
                  '/resources/homeowners': '/es/resources/homeowners',
                  '/resources/realtors': '/es/resources/realtors',
                  [customerPortalLink.href]: customerPortalLink.esHref,
                };
                const href = es ? (esHref[item.href] ?? item.href) : item.href;
                const label = es ? (esNavLabels[item.href] ?? item.label) : item.label;
                const active =
                  item.href === '/'
                    ? bare === '/'
                    : item.href === '/services'
                      ? bare.startsWith('/services') ||
                        isServicePagePath(bare) ||
                        isLocalLandingPath(bare) ||
                        brandServiceLinks.some(
                          (brand) => pathname === brand.href || pathname === brand.esHref,
                        )
                      : bare === item.href ||
                        bare.startsWith(`${item.href}/`) ||
                        ('children' in item &&
                          item.children?.some(
                            (child) => bare === child.href || bare.startsWith(`${child.href}/`),
                          ));
                return (
                  <li
                    key={item.href}
                    className="border-b border-border first:border-t animate-in fade-in-0 slide-in-from-bottom-6 fill-mode-both duration-700"
                    style={{ animationDelay: `${120 + i * 70}ms` }}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="eyebrow w-8 text-muted-foreground">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <SiteLink
                        href={href}
                        aria-current={active ? 'page' : undefined}
                        className="group flex min-w-0 flex-1 items-baseline py-5"
                      >
                        <span
                          className={cn(
                            't-lg transition-transform duration-500 ease-out-expo group-hover:translate-x-2',
                            (active ||
                              item.href === emergencyHref ||
                              item.href === '/emergency-water-damage') &&
                              'text-accent-ink',
                            active && 'italic',
                          )}
                        >
                          {label}
                        </span>
                      </SiteLink>
                      {item.href === '/services' && (
                        <button
                          type="button"
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-services"
                          className="inline-flex size-11 shrink-0 items-center justify-center"
                          onClick={() => setServicesOpen((value) => !value)}
                        >
                          <ChevronDown
                            aria-hidden
                            className={cn(
                              'size-5 transition-transform duration-500 ease-out-expo',
                              servicesOpen && 'rotate-180',
                            )}
                          />
                          <span className="sr-only">
                            {servicesOpen
                              ? es
                                ? 'Ocultar servicios'
                                : 'Hide services'
                              : es
                                ? 'Mostrar servicios'
                                : 'Show services'}
                          </span>
                        </button>
                      )}
                    </div>
                    {item.href === '/services' && servicesOpen && (
                      <div
                        id="mobile-services"
                        className="pb-6 pl-[3.25rem]"
                      >
                        <ul className="columns-1 gap-x-8 sm:columns-2">
                          {orderedServiceNav().map((service) => {
                            const serviceLink = serviceHref(service.slug, es ? 'es' : 'en');
                            const current = pathname === serviceLink;
                            const serviceLabel =
                              es && service.slug in esServiceNames
                                ? esServiceNames[service.slug as keyof typeof esServiceNames]
                                : service.name;
                            return (
                              <li key={service.slug} className="break-inside-avoid">
                                <SiteLink
                                  href={serviceLink}
                                  aria-current={current ? 'page' : undefined}
                                  className={cn(
                                    'tap-link py-1.5 text-sm transition-colors hover:text-accent-ink',
                                    current && 'text-accent-ink',
                                  )}
                                >
                                  {serviceLabel}
                                </SiteLink>
                              </li>
                            );
                          })}
                          {brandServiceLinks.map((brand) => {
                            const brandHref = es ? brand.esHref : brand.href;
                            const current = pathname === brandHref;
                            return (
                              <li key={brand.href} className="break-inside-avoid">
                                <SiteLink
                                  href={brandHref}
                                  aria-current={current ? 'page' : undefined}
                                  className={cn(
                                    'tap-link py-1.5 text-sm transition-colors hover:text-accent-ink',
                                    current && 'text-accent-ink',
                                  )}
                                >
                                  {es ? brand.esLabel : brand.label}
                                </SiteLink>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                    {'children' in item && item.children ? (
                      <ul className="flex flex-col gap-1 pb-5 pl-[3.25rem]">
                        {(item.href === '/resources'
                          ? [
                              ...navSubmenu(item as NavItem),
                              {
                                href: customerPortalLink.href,
                                label: customerPortalLink.label,
                              },
                            ]
                          : navSubmenu(item as NavItem)
                        ).map((child) => {
                          const childHref = es ? (esHref[child.href] ?? child.href) : child.href;
                          const childActive =
                            pathname === childHref || pathname.startsWith(`${childHref}/`);
                          const childLabel = es
                            ? (esNavLabels[child.label] ?? esNavLabels[child.href] ?? child.label)
                            : child.label;
                          return (
                            <li key={child.href}>
                              <SiteLink
                                href={childHref}
                                aria-current={childActive ? 'page' : undefined}
                                className={cn(
                                  'tap-link min-h-11 py-1.5 text-[0.75rem] font-medium uppercase tracking-[0.18em] transition-colors hover:text-accent-ink md:text-[0.72rem]',
                                  childActive && 'text-accent-ink',
                                )}
                              >
                                {childLabel}
                              </SiteLink>
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="gutter flex flex-col gap-6 pb-10">
            <Button asChild variant="accent" size="xl" className="w-full">
              <SiteLink href={estimateHref}>
                {es ? 'Solicite un presupuesto' : 'Request an estimate'}
                <ArrowUpRight className="arrow" aria-hidden />
              </SiteLink>
            </Button>
            <div className="flex items-center justify-between gap-4">
              <a
                href={site.phone.href}
                className="tap-link min-h-11 items-center gap-2.5 text-sm"
              >
                <Phone className="size-4 text-accent-ink" aria-hidden />
                {site.phone.display}
              </a>
              <ThemeToggleGate />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
