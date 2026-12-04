import { Photo } from "@/components/photo";
import type { GuideFigure } from "@/lib/guides/types";
import { cn } from "@/lib/utils";

/** Width of a content figure capped at 48rem inside the page gutter. */
const figureSizes = "(min-width: 48rem) 48rem, calc(100vw - 2.5rem)";

export function GuideFigureView({
  figure,
  className,
}: {
  figure: GuideFigure;
  className?: string;
}) {
  return (
    <figure className={cn("mt-8 max-w-3xl", className)}>
      <Photo image={figure.image} intrinsic sizes={figureSizes} />
      {figure.caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {figure.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
