'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import { IconPause, IconPlay } from '@/components/icons';
import { spanishImageText } from '@/lib/es/image-text';

type Slide = {
  src: string;
  position: string;
  alt: string;
};

export function KitchenSlideshowMotion({
  slides,
  locale = 'en',
}: {
  slides: readonly Slide[];
  locale?: 'en' | 'es';
}) {
  const [paused, setPaused] = useState(false);
  const [restAt, setRestAt] = useState<number | null>(null);
  const es = locale === 'es';

  useEffect(() => {
    let timeout = 0;
    let idle = 0;
    let cancelled = false;
    const reveal = () => {
      if (cancelled) return;
      const start = () => {
        if (!cancelled) setRestAt(performance.now() / 1000);
      };
      const idleWindow = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      };
      if (idleWindow.requestIdleCallback) {
        idle = idleWindow.requestIdleCallback(start, { timeout: 1500 });
      } else {
        timeout = window.setTimeout(start, 1);
      }
    };
    if (document.readyState === 'complete') reveal();
    else window.addEventListener('load', reveal, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', reveal);
      if (timeout) window.clearTimeout(timeout);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  useEffect(() => {
    const root = document.querySelector('.kitchen-slideshow');
    if (!(root instanceof HTMLElement)) return;
    root.dataset.paused = paused ? 'true' : 'false';
    root.style.setProperty('--slide-shift', `${restAt ?? 0}s`);
  }, [paused, restAt]);

  return (
    <>
      {restAt !== null
        ? slides.map((slide, i) => (
            <div
              className={`kitchen-slide kitchen-slide-${i + 1}`}
              key={slide.src}
              aria-hidden
            >
              <div className="kitchen-slide-image">
                <Image
                  src={`/images/projects/${slide.src}`}
                  alt={es ? spanishImageText(slide.alt) : slide.alt}
                  fill
                  sizes="100vw"
                  quality={75}
                  fetchPriority="low"
                  loading="lazy"
                  style={{ objectFit: 'cover', objectPosition: slide.position }}
                />
              </div>
            </div>
          ))
        : null}
      <button
        className="kitchen-motion"
        type="button"
        aria-label={
          paused
            ? es
              ? 'Reanudar el carrusel de fondo'
              : 'Resume background slideshow'
            : es
              ? 'Pausar el carrusel de fondo'
              : 'Pause background slideshow'
        }
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? (
          <IconPlay className="size-[13px]" aria-hidden />
        ) : (
          <IconPause className="size-[13px]" aria-hidden />
        )}
        <span>{paused ? (es ? 'Reanudar' : 'Resume') : es ? 'Pausa' : 'Pause'}</span>
      </button>
    </>
  );
}
