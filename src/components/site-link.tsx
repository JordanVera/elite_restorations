import Link from 'next/link';
import type { ComponentProps } from 'react';

type SiteLinkProps = ComponentProps<typeof Link>;

/**
 * Directory, header, and footer links. Next.js prefetches every visible
 * `<Link>` by default, which on this site is dozens of routes on first load.
 */
export function SiteLink({ prefetch = false, ...props }: SiteLinkProps) {
  return <Link prefetch={prefetch} {...props} />;
}
