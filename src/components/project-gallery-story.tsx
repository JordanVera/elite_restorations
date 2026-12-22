import { Reveal } from "@/components/motion";
import type { GalleryStory } from "@/lib/project-gallery-stories";

const labels = {
  en: {
    eyebrow: "The job, in order",
    place: "Neighborhood and home era",
    scope: "What was damaged, or the remodel scope",
    materials: "Materials and installation craft",
    process: "Timeline and process",
    captions: "Photo captions",
  },
  es: {
    eyebrow: "El trabajo, en orden",
    place: "Barrio y época de la casa",
    scope: "Qué se dañó, o el alcance de la remodelación",
    materials: "Materiales y oficio de instalación",
    process: "Plazo y proceso",
    captions: "Pies de foto",
  },
} as const;

export function ProjectGalleryStory({
  story,
  locale = "en",
}: {
  story: GalleryStory;
  locale?: "en" | "es";
}) {
  const copy = labels[locale];
  const sections = [
    { heading: copy.place, body: story.place },
    { heading: copy.scope, body: story.scope },
    { heading: copy.materials, body: story.materials },
    { heading: copy.process, body: story.process },
  ];

  return (
    <section aria-labelledby="gallery-story-heading" className="border-t border-border py-16 md:py-24">
      <div className="gutter mx-auto max-w-[120rem]">
        <Reveal>
          <p className="eyebrow text-accent-ink">{copy.eyebrow}</p>
          <h2 id="gallery-story-heading" className="sr-only">
            {copy.eyebrow}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          {sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-display text-2xl md:text-3xl">{section.heading}</h3>
              <p className="measure mt-4 text-lg leading-relaxed text-muted-foreground">{section.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-14">
          <h3 className="font-display text-2xl md:text-3xl">{copy.captions}</h3>
          <ol className="mt-6 space-y-3">
            {story.captions.map((caption, index) => (
              <li key={`${index}-${caption}`} className="measure leading-relaxed text-muted-foreground">
                <span className="mr-2 text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
                {caption}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
