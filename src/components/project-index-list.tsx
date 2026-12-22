import Link from "next/link";

import { getEsProjectPage } from "@/lib/es/project-pages";
import { katyBathStoryEs, katyDeckStoryEs } from "@/lib/es/project-stories";
import { projects } from "@/lib/projects";

function spanishTitle(slug: string, fallback: string) {
  if (slug === katyDeckStoryEs.slug) return katyDeckStoryEs.title;
  if (slug === katyBathStoryEs.slug) return katyBathStoryEs.title;
  return getEsProjectPage(slug)?.title ?? fallback;
}

export function ProjectIndexList({ locale = "en" }: { locale?: "en" | "es" }) {
  const es = locale === "es";
  return (
    <section aria-labelledby="project-index-heading" className="border-t border-border py-16 md:py-20">
      <div className="gutter mx-auto max-w-[120rem]">
        <h2 id="project-index-heading" className="font-display t-lg">
          {es ? "Todas las páginas de proyecto" : "Every project page"}
        </h2>
        <p className="measure mt-4 text-lg leading-relaxed text-muted-foreground">
          {es
            ? "Cada trabajo tiene su propia página, con las fotos y el alcance que ya está escrito. La remodelación de cocinas, baños y pisos va primero."
            : "Each job has its own page, with the photographs and the scope already written down. Kitchen, bathroom, and floor remodeling come first."}
        </p>
        <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const href = es ? `/es/projects/${project.slug}` : `/projects/${project.slug}`;
            const title = es ? spanishTitle(project.slug, project.title) : project.title;
            return (
              <li key={project.slug}>
                <Link
                  href={href}
                  className="underline decoration-foreground/30 underline-offset-[0.4em] transition-colors hover:text-accent-ink hover:decoration-accent-ink"
                >
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
