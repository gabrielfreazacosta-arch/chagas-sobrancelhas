"use client";

import { useState } from "react";
import type { MediaItem } from "@/data/media";
import { ZoomIcon } from "./Icons";
import { Lightbox } from "./Lightbox";
import { MediaView } from "./MediaView";

type Filter = "all" | "photo" | "video";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Tudo" },
  { value: "photo", label: "Fotos" },
  { value: "video", label: "Vídeos" },
];

export function GalleryGrid({ items }: { items: MediaItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const showFilters = items.some((item) => item.type === "photo") && items.some((item) => item.type === "video");
  const visible = filter === "all" ? items : items.filter((item) => item.type === filter);
  const zoomItems = visible.filter((item) => item.type === "photo" && item.src);

  const openLightbox = (item: MediaItem) => {
    const position = zoomItems.findIndex((zoomItem) => zoomItem.id === item.id);
    if (position >= 0) setLightbox(position);
  };

  return (
    <div>
      {showFilters && (
        <div role="group" aria-label="Filtrar por tipo" className="flex gap-2">
          {filters.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={`rounded-full border px-5 py-2.5 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95 ${
                filter === option.value
                  ? "border-henna-600 bg-henna-600 text-white"
                  : "border-stone-900/15 text-stone-700 hover:border-henna-600 hover:text-henna-700"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}

      {visible.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-stone-900/15 p-10 text-center text-stone-600">
          Nada por aqui ainda. Em breve novos trabalhos.
        </p>
      ) : (
        <ul className={`columns-2 gap-4 md:columns-3 ${showFilters ? "mt-8" : ""}`}>
          {visible.map((item) => {
            const zoomable = item.type === "photo" && Boolean(item.src);
            return (
              <li key={item.id} className="mb-4 break-inside-avoid">
                <figure>
                  {zoomable ? (
                    <button
                      type="button"
                      onClick={() => openLightbox(item)}
                      aria-label={`Ampliar foto: ${item.title}`}
                      className={`${item.ratio} group relative block w-full overflow-hidden rounded-2xl border border-stone-900/10 bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-henna-600`}
                    >
                      <MediaView item={item} className="transition duration-500 group-hover:scale-105" />
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-stone-950/60 text-white transition md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                        <ZoomIcon />
                      </span>
                    </button>
                  ) : (
                    <div className={`${item.ratio} overflow-hidden rounded-2xl border border-stone-900/10 bg-stone-200`}>
                      <MediaView item={item} />
                    </div>
                  )}
                  <figcaption className="mt-2 px-1 text-sm text-stone-600">{item.title}</figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      )}

      <Lightbox items={zoomItems} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}