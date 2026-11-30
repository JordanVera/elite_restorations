import type { ProjectVideo as ProjectVideoAsset } from '@/lib/projects';

/** Muted, inline gallery clip. The poster is a frame from the same file. */
export function ProjectVideo({ video }: { video: ProjectVideoAsset }) {
  return (
    <video
      className="h-auto w-full bg-black"
      muted
      playsInline
      controls
      preload="none"
      poster={video.poster}
      width={video.width}
      height={video.height}
      aria-label={video.alt}
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}
