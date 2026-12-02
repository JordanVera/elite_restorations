import type { ProjectVideo as ProjectVideoAsset } from '@/lib/projects';

/** Gallery clips stay muted. A lead clip plays with sound only after the visitor starts it. */
export function ProjectVideo({ video }: { video: ProjectVideoAsset }) {
  if (video.lead) {
    return (
      <video
        className="aspect-video w-full bg-black"
        controls
        playsInline
        preload="metadata"
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.alt}
      >
        <source src={video.src} type="video/mp4" />
      </video>
    );
  }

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
