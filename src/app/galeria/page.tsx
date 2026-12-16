import type { Metadata } from "next";
import { media } from "@/data/media";
import { site } from "@/data/site";
import { bookingLink } from "@/lib/links";
import { GalleryGrid } from "@/components/GalleryGrid";
import { CalendarIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: `Fotos e vídeos | ${site.name}`,
  description: "Fotos e vídeos dos designs de sobrancelha já realizados.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 md:pt-20">
      <p className="text-xs uppercase tracking-[0.3em] text-henna-700">Galeria</p>
      <h1 className="mt-4 font-serif text-4xl tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
        Fotos e vídeos dos trabalhos.
      </h1>
      <p className="mt-5 max-w-xl text-stone-600">Cada design é feito sob medida. Veja alguns resultados.</p>

      <div className="mt-10">
        <GalleryGrid items={media} />
      </div>

      <div className="mt-16 flex flex-col items-start justify-between gap-5 rounded-3xl border border-stone-900/10 bg-henna-100/60 p-7 sm:flex-row sm:items-center sm:p-10">
        <p className="font-serif text-2xl text-stone-900">Gostou? Agende o seu horário.</p>
        <a
          href={bookingLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-henna-600 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
        >
          <CalendarIcon className="h-4 w-4" />
          Agendar horário
        </a>
      </div>
    </div>
  );
}