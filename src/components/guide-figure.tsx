import { Photo } from "@/components/photo";
import type { GuideFigure } from "@/lib/guides/types";
import { cn } from "@/lib/utils";

/** Width of a content figure capped at 48rem inside the page gutter. */
const figureSizes = "(min-width: 48rem) 48rem, calc(100vw - 2.5rem)";

/** Half of that cap when the lead photo and its supporting photo sit side by side. */
const besideSizes = "(min-width: 64rem) 24rem, (min-width: 40rem) 20rem, calc(100vw - 2.5rem)";

function FigurePhoto({ figure, sizes }: { figure: GuideFigure; sizes: string }) {
  return (
    <figure className="min-w-0">
      <Photo image={figure.image} intrinsic sizes={sizes} />
      {figure.caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {figure.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function GuideFigureView({
  figure,
  className,
  sizes = figureSizes,
}: {
  figure: GuideFigure;
  className?: string;
  sizes?: string;
}) {
  if (figure.supporting) {
    return (
      <div className={cn("@container mt-8 max-w-3xl", className)}>
        <div className="grid items-start gap-4 @min-[28rem]:grid-cols-2 @min-[28rem]:gap-6">
          <FigurePhoto figure={figure} sizes={besideSizes} />
          <FigurePhoto figure={figure.supporting} sizes={besideSizes} />
        </div>
      </div>
    );
  }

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

/**
 * Lead photo, then the next two side by side. Any photo after those three
 * sits full width underneath, so a later landscape shot is not squeezed into
 * the half-width pair built for the tall roof photos.
 */
export function GuideFigureGroup({ figures }: { figures: readonly GuideFigure[] }) {
  const [lead, ...rest] = figures;
  if (!lead) return null;
  const paired = rest.slice(0, 2);
  const after = rest.slice(2);
  return (
    <>
      <GuideFigureView figure={lead} className="max-w-xl" sizes={tallSizes} />
      {paired.length > 0 ? (
        <div className="mt-6 grid max-w-xl grid-cols-2 gap-4 sm:gap-6">
          {paired.map((figure) => (
            <GuideFigureView
              key={figure.image.src}
              figure={figure}
              className="mt-0 max-w-none"
              sizes={pairSizes}
            />
          ))}
        </div>
      ) : null}
      {after.map((figure) => (
        <GuideFigureView key={figure.image.src} figure={figure} className="max-w-xl" sizes={tallSizes} />
      ))}
    </>
  );
}
