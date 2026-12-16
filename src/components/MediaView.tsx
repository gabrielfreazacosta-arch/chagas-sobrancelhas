import type { MediaItem } from "@/data/media";
import { EyebrowIcon } from "./Icons";

type MediaViewProps = {
  item: MediaItem;
  className?: string;
  priority?: boolean;
};

export function MediaView({ item, className = "", priority = false }: MediaViewProps) {
  if (item.src && item.type === "video") {
    return (
      <video
        className={`h-full w-full object-cover ${className}`}
        src={item.src}
        poster={item.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={item.alt}
      />
    );
  }

  if (item.src) {
    return (
      <img
        className={`h-full w-full object-cover ${className}`}
        src={item.src}
        alt={item.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={item.focus ? { objectPosition: item.focus } : undefined}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${item.alt} (imagem em breve)`}
      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-henna-100 via-stone-100 to-stone-200 text-henna-700 ${className}`}
    >
      <EyebrowIcon className="h-10 w-16 opacity-70" />
      <span className="px-4 text-center text-xs uppercase tracking-[0.2em] text-stone-700">
        {item.type === "video" ? "Vídeo em breve" : "Foto em breve"}
      </span>
    </div>
  );
}