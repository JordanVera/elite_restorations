import { ImageReveal } from "@/components/motion";
import { bleedPhotoSizes, Photo } from "@/components/photo";
import type { Img } from "@/lib/images";

/**
 * Photograph directly under a page hero. Same next/image treatment as other
 * service heroes. This asset is 16:9, so the frame matches the file and a
 * side-by-side composite is not cropped.
 */
export function PageLeadPhoto({ image, caption }: { image: Img; caption: string }) {
  return (
    <figure className="gutter mx-auto max-w-[120rem] pt-6">
      <ImageReveal immediate className="relative aspect-[16/9] w-full">
        <Photo image={image} sizes={bleedPhotoSizes} priority />
      </ImageReveal>
      <figcaption className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}
