"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { MediaItem } from "@/data/media";
import { ArrowIcon, ZoomIcon } from "./Icons";
import { Lightbox } from "./Lightbox";
import { MediaView } from "./MediaView";

type CarouselProps = {
  items: MediaItem[];
};

const AUTOPLAY_MS = 4500;

const arrowClass =
  "flex h-12 w-12 items-center justify-center rounded-full border border-stone-900/15 bg-sand text-stone-700 transition hover:border-henna-600 hover:text-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function Carousel({ items }: CarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const slideRefs = useRef<(HTMLLIElement | null)[]>([]);
  const frameRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const count = items.length;
  const zoomItems = items.filter((item) => item.type === "photo" && item.src);
  const running = !hoverPaused && !userPaused && !reducedMotion && inView && lightbox === null && count > 1;

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const slide = slideRefs.current[index];
      if (!track || !slide) return;
      const left = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
      track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion],
  );

  const updateActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = index;
      }
    });
    setActive(best);
  }, []);

  const handleScroll = () => {
    if (frameRef.current !== null) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      updateActive();
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo((active + 1) % count);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo((active - 1 + count) % count);
    }
    if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      goTo(count - 1);
    }
  };

  const openLightbox = (item: MediaItem) => {
    const position = zoomItems.findIndex((zoomItem) => zoomItem.id === item.id);
    if (position >= 0) setLightbox(position);
  };

  const handleLightboxChange = (position: number) => {
    setLightbox(position);
    const slideIndex = items.findIndex((item) => item.id === zoomItems[position].id);
    if (slideIndex >= 0) goTo(slideIndex);
  };

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => goTo((active + 1) % count), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [running, active, count, goTo]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Trabalhos realizados"
      className="relative"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={() => setHoverPaused(false)}
      onTouchStart={() => setHoverPaused(true)}
    >
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label="Lista de trabalhos, use as setas do teclado para percorrer"
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        className="no-scrollbar relative flex snap-x snap-mandatory items-center gap-4 overflow-x-auto py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-henna-600"
      >
        <li aria-hidden="true" className="w-[14%] shrink-0 md:w-[28%] lg:w-[35%]" />
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <li
              key={item.id}
              ref={(element) => {
                slideRefs.current[index] = element;
              }}
              className={`w-[72%] shrink-0 snap-center transition duration-500 md:w-[44%] lg:w-[30%] ${
                isActive ? "scale-100 opacity-100" : "scale-90 opacity-50"
              }`}
            >
              <button
                type="button"
                onClick={() => (isActive ? openLightbox(item) : goTo(index))}
                aria-label={isActive ? `Ampliar foto: ${item.title}` : `Ver foto: ${item.title}`}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl border border-stone-900/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-henna-600"
              >
                <MediaView item={item} className="transition duration-700 group-hover:scale-105" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 to-transparent px-4 pb-4 pr-16 pt-12 text-left text-sm text-white">
                  {item.title}
                </span>
                {isActive && item.src && (
                  <span className="pointer-events-none absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-950/60 text-white">
                    <ZoomIcon />
                  </span>
                )}
              </button>
            </li>
          );
        })}
        <li aria-hidden="true" className="w-[14%] shrink-0 md:w-[28%] lg:w-[35%]" />
      </ul>

      <div className="mx-auto mt-2 h-0.5 w-full max-w-xs overflow-hidden rounded-full bg-stone-900/10" aria-hidden="true">
        {running && <div key={`${active}-${running}`} className="carousel-progress h-full bg-henna-600" />}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p aria-live={running ? "off" : "polite"} className="font-serif text-lg text-stone-700">
          <span className="text-henna-700">{pad(active + 1)}</span> / {pad(count)}
        </p>

        <div role="group" aria-label="Escolher foto" className="order-last flex w-full items-center justify-center sm:order-none sm:w-auto">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Ir para a foto ${index + 1}`}
              aria-current={index === active}
              className="flex h-6 items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-henna-600"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  index === active ? "w-6 bg-henna-600" : "w-1.5 bg-stone-500"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => goTo((active - 1 + count) % count)} aria-label="Foto anterior" className={arrowClass}>
            <ArrowIcon direction="left" />
          </button>
          <button type="button" onClick={() => goTo((active + 1) % count)} aria-label="Próxima foto" className={arrowClass}>
            <ArrowIcon />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setUserPaused((value) => !value)}
              aria-label={userPaused ? "Retomar rotação automática" : "Pausar rotação automática"}
              className={arrowClass}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                {userPaused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
              </svg>
            </button>
          )}
        </div>
      </div>

      <Lightbox items={zoomItems} index={lightbox} onClose={() => setLightbox(null)} onChange={handleLightboxChange} />
    </div>
  );
}