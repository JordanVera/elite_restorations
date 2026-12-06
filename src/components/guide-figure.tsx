import { Photo } from "@/components/photo";
import type { GuideFigure } from "@/lib/guides/types";
import { cn } from "@/lib/utils";

/** Width of a content figure capped at 48rem inside the page gutter. */
const figureSizes = "(min-width: 48rem) 48rem, calc(100vw - 2.5rem)";

export function GuideFigureView({
  figure,
  className,
  sizes = figureSizes,
}: {
  figure: GuideFigure;
  className?: string;
  sizes?: string;
}) {
  return (
    <figure className={cn("mt-8 max-w-3xl", className)}>
      <Photo image={figure.image} intrinsic sizes={sizes} />
      {figure.caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {figure.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Width of a tall photo capped at 36rem, or half that when two sit side by side. */
const tallSizes = "(min-width: 40rem) 36rem, calc(100vw - 2.5rem)";
const pairSizes = "(min-width: 40rem) 18rem, calc(50vw - 1.5rem)";

/** A lead photo, then any others side by side underneath it. Built for tall photos. */
export function GuideFigureGroup({ figures }: { figures: readonly GuideFigure[] }) {
  const [lead, ...rest] = figures;
  if (!lead) return null;
  return (
    <>
      <GuideFigureView figure={lead} className="max-w-xl" sizes={tallSizes} />
      {rest.length > 0 ? (
        <div className="mt-6 grid max-w-xl grid-cols-2 gap-4 sm:gap-6">
          {rest.map((figure) => (
            <GuideFigureView
              key={figure.image.src}
              figure={figure}
              className="mt-0 max-w-none"
              sizes={pairSizes}
            />
          ))}
        </div>
      ) : null}
    </>
  );
}
