"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from "react";
import type { MediaItem } from "@/data/media";
import { ArrowIcon, CloseIcon, ZoomIcon } from "./Icons";

type LightboxProps = {
  items: MediaItem[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

const ZOOM_SCALE = 2.5;

const controlClass =
  "flex h-12 w-12 items-center justify-center rounded-full bg-stone-950/60 text-white transition hover:bg-stone-950/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95";

function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}

export function Lightbox({ items, index, onClose, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const open = index !== null;
  const item = index !== null ? items[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    setZoomed(false);
    setOrigin({ x: 50, y: 50 });
  }, [index]);

  const go = useCallback(
    (step: number) => {
      if (index === null || items.length === 0) return;
      onChange((index + step + items.length) % items.length);
    },
    [index, items.length, onChange],
  );

  const updateOrigin = (event: MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    setOrigin({
      x: clampPercent(((event.clientX - rect.left) / rect.width) * 100),
      y: clampPercent(((event.clientY - rect.top) / rect.height) * 100),
    });
  };

  const handleDoubleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (!zoomed) updateOrigin(event);
    setZoomed((value) => !value);
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (zoomed) updateOrigin(event);
  };

  const toggleZoomFromButton = () => {
    setOrigin({ x: 50, y: 50 });
    setZoomed((value) => !value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches.length === 1 ? event.touches[0].clientX : null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Foto ampliada"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-stone-950/90 backdrop:backdrop-blur-sm"
    >
      {item && (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-4 sm:p-8"
          onClick={handleBackdropClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar foto ampliada"
            className={`${controlClass} absolute right-4 top-4 z-10`}
          >
            <CloseIcon />
          </button>

          <button
            type="button"
            onClick={toggleZoomFromButton}
            aria-label={zoomed ? "Afastar a foto" : "Aproximar a foto"}
            aria-pressed={zoomed}
            className={`${controlClass} absolute right-20 top-4 z-10 [@media(pointer:coarse)]:hidden`}
          >
            <ZoomIcon />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Foto anterior"
                className={`${controlClass} absolute left-3 top-1/2 z-10 -translate-y-1/2`}
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Próxima foto"
                className={`${controlClass} absolute right-3 top-1/2 z-10 -translate-y-1/2`}
              >
                <ArrowIcon />
              </button>
            </>
          )}

          <div
            ref={frameRef}
            onDoubleClick={handleDoubleClick}
            onMouseMove={handleMouseMove}
            className={`select-none overflow-hidden rounded-xl ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          >
            <img
              key={item.id}
              src={item.src}
              alt={item.alt}
              draggable={false}
              style={{
                transformOrigin: `${origin.x}% ${origin.y}%`,
                transform: zoomed ? `scale(${ZOOM_SCALE})` : "scale(1)",
              }}
              className="lightbox-image block max-h-[78dvh] max-w-[calc(100vw-2rem)] object-contain transition-transform duration-300 ease-out motion-reduce:transition-none sm:max-h-[82dvh] sm:max-w-[calc(100vw-4rem)]"
            />
          </div>

          <p className="text-center text-sm text-stone-200">
            <span className="block font-serif text-lg text-white">{item.title}</span>
            {(index ?? 0) + 1} de {items.length}
          </p>
          <p className="hidden text-xs text-stone-300 [@media(pointer:fine)]:block">
            {zoomed
              ? "Mova o mouse para ver os detalhes. Clique duas vezes para voltar."
              : "Clique duas vezes na foto para aproximar."}
          </p>
        </div>
      )}
    </dialog>
  );
}