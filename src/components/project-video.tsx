import type { ProjectVideo as ProjectVideoAsset } from '@/lib/projects';

/** Gallery clips stay muted. A lead clip plays with sound only after the visitor starts it. */
export function ProjectVideo({ video }: { video: ProjectVideoAsset }) {
  const portrait = video.height > video.width;
  if (video.lead) {
    return (
      <video
        className={
          portrait
            ? 'mx-auto h-auto w-full max-w-sm bg-black object-contain'
            : 'aspect-video w-full bg-black'
        }
        style={portrait ? { aspectRatio: `${video.width} / ${video.height}` } : undefined}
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
