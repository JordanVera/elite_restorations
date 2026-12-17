'use client';

import { usePathname } from 'next/navigation';

/** /admin, /portal, and /sign have their own chrome. */
export function isAppPath(pathname: string) {
  return /^\/(admin|portal|sign)(\/|$)/.test(pathname);
}

/**
 * Renders the public header, footer, and call bar everywhere except the admin
 * dashboard and customer portals. The root layout stays static because the
 * pathname is read on the client.
 */
export function SiteChrome({
  header,
  footer,
  callBar,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  callBar: React.ReactNode;
  children: React.ReactNode;
}) {
  const app = isAppPath(usePathname() || '/');
  // Admin and portal pages render their own <main id="main">. Wrapping them
  // again nests two mains with the same id, so skip-to-content and screen
  // readers land on the outer shell instead of the page.
  if (app) return children;
  return (
    <>
      {header}
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      {footer}
      {callBar}
    </>
  );
}
