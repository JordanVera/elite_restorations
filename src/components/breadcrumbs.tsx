import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/seo";

type Crumb = { name: string; path: string };

export function Breadcrumbs({
  items,
  home = { name: "Home", path: "/" },
}: {
  items: Crumb[];
  home?: Crumb;
}) {
  const trail: Crumb[] = [home, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] uppercase tracking-[0.2em] text-muted-foreground md:text-[0.7rem]">
          {trail.map((item, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-3">
                {last ? (
                  <span aria-current="page" className="text-foreground">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.path} className="tap-link transition-colors hover:text-foreground">
                    {item.name}
                  </Link>
                )}
                {!last && <span aria-hidden className="h-px w-5 bg-border" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(trail)} />
    </>
  );
}
