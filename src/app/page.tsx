import Link from "next/link";
import { site } from "@/data/site";
import { media } from "@/data/media";
import { bookingLink, formatPrice, mapsLink } from "@/lib/links";
import { Reveal } from "@/components/Reveal";
import { Carousel } from "@/components/Carousel";
import { MediaView } from "@/components/MediaView";
import { ArrowIcon, CalendarIcon, InstagramIcon, PinIcon } from "@/components/Icons";

export default function HomePage() {
  const photos = media.filter((item) => item.type === "photo");
  const [henna, design] = site.services;

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-12 md:items-center md:gap-8 md:pb-24 md:pt-20">
        <div className="md:col-span-7">
          <p className="text-xs uppercase tracking-[0.3em] text-henna-700">Design de sobrancelhas</p>
          <h1 className="mt-5 font-serif text-4xl leading-[1.05] tracking-tight text-stone-900 sm:text-5xl lg:text-7xl">
            Um olhar marcado com <span className="italic text-henna-600">precisão</span> e cuidado.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">{site.tagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={bookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-henna-600 px-7 py-4 text-base font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
            >
              <CalendarIcon />
              Agendar horário
            </a>
            <Link
              href="/galeria"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-900/15 px-7 py-4 text-base text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
            >
              Ver trabalhos
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-stone-900/10 md:rounded-tl-[6rem]">
            <MediaView item={media[0]} priority />
          </div>
          {site.homeService && (
            <div className="absolute -bottom-4 left-4 rounded-2xl border border-stone-900/10 bg-sand px-5 py-3 text-sm text-stone-700 md:-left-8">
              <span className="block text-xs uppercase tracking-[0.2em] text-henna-700">Atende</span>
              a domicílio
            </div>
          )}
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-henna-700">Serviços</p>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            Dois jeitos de valorizar a sua sobrancelha.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-3xl border border-stone-900/10 bg-henna-100/60 p-7 sm:p-10">
              <div>
                <h3 className="mt-4 font-serif text-2xl text-stone-900 sm:text-3xl">{henna.name}</h3>
                <p className="mt-4 max-w-md leading-relaxed text-stone-600">{henna.description}</p>
              </div>
              <div className="mt-10 flex items-end justify-between gap-4">
                <p className="font-serif text-4xl text-henna-700 sm:text-5xl">{formatPrice(henna.price)}</p>
                <a
                  href={bookingLink()}
                  aria-label={`Agendar ${henna.name} na agenda online`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-henna-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
                >
                  Agendar
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-5" delay={120}>
            <article className="flex h-full flex-col justify-between rounded-3xl border border-stone-900/10 bg-white/70 p-7 sm:p-10">
              <div>
                <h3 className="font-serif text-2xl text-stone-900 sm:text-3xl">{design.name}</h3>
                <p className="mt-4 leading-relaxed text-stone-600">{design.description}</p>
              </div>
              <div className="mt-10 flex items-end justify-between gap-4">
                <p className="font-serif text-4xl text-henna-700 sm:text-5xl">{formatPrice(design.price)}</p>
                <a
href={bookingLink()}                  aria-label={`Agendar ${design.name} na agenda online`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 px-5 py-3 text-sm font-medium text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
                >
                  Agendar
                  <ArrowIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section id="trabalhos" className="bg-stone-100/70 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-henna-700">Trabalhos</p>
                <h2 className="mt-4 font-serif text-3xl tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
                  Alguns dos trabalhos.
                </h2>
              </div>
              <Link
                href="/galeria"
                className="hidden items-center gap-2 text-sm font-medium text-henna-600 transition hover:text-henna-700 sm:inline-flex"
              >
                Fotos e vídeos
                <ArrowIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-10">
            <Carousel items={photos} />
          </div>
          <Link
            href="/galeria"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-henna-600 sm:hidden"
          >
            Ver fotos e vídeos
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <section id="instagram" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] bg-stone-900 md:grid-cols-12">
            <div className="p-8 sm:p-12 md:col-span-7 md:p-14">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-henna-100">
                <InstagramIcon className="h-4 w-4" />
                No Instagram
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-[1.1] text-stone-50 sm:text-4xl lg:text-5xl">
                Cada olhar tem uma história.{" "}
                <span className="italic text-henna-500">A sua pode ser a próxima.</span>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-stone-400">
                Resultados reais, bastidores dos atendimentos e novidades de {site.name} em primeira mão.
              </p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-henna-600 py-3 pl-7 pr-3 text-base font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-500 active:scale-95"
              >
                Seguir {site.instagramHandle}
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition group-hover:translate-x-1">
                  <ArrowIcon className="h-4 w-4" />
                </span>
              </a>
            </div>

            <div className="flex items-center justify-center bg-gradient-to-br from-henna-700 to-henna-500 p-8 sm:p-12 md:col-span-5">
              <div aria-hidden="true" className="w-full max-w-xs rounded-2xl bg-sand p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-900/10 bg-white p-1.5">
                    <img src="/logo-mark.png" alt="" className="h-full w-full object-contain" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-stone-900">{site.instagramHandle}</p>
                    <p className="text-xs text-stone-600">Designer de sobrancelhas</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-1.5">
                  {photos.slice(0, 3).map((item) => (
                    <div key={item.id} className="aspect-square overflow-hidden rounded-lg bg-stone-200">
                      <MediaView item={item} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
     <section id="atendimento" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-henna-700">Atendimento</p>
          <h2 className="mt-4 max-w-2xl font-serif text-3xl tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
            Do seu jeito: no estúdio ou na sua casa.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="h-full rounded-3xl border border-stone-900/10 bg-white/70 p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-henna-700">Funcionamento e horário</p>
              <p className="mt-4 font-serif text-2xl text-stone-900">{site.schedule}</p>
              <p className="mt-3 leading-relaxed text-stone-600">
                Escolha o serviço, o dia e o horário na agenda online e receba um lembrete antes do atendimento.
              </p>
            </div>
          </Reveal>

          {site.homeService && (
            <Reveal className="md:col-span-7" delay={120}>
              <div className="h-full rounded-3xl border border-stone-900/10 bg-henna-100/60 p-7 sm:p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-henna-700">Praticidade</p>
                <p className="mt-4 font-serif text-2xl text-stone-900">Atendimento a domicílio</p>
                <p className="mt-3 max-w-lg leading-relaxed text-stone-600">
                  O serviço vai até você. Chame no WhatsApp para combinar o endereço e os detalhes do atendimento.
                </p>
              </div>
            </Reveal>
          )}

          {site.address && (
            <Reveal className="md:col-span-12" delay={200}>
              <div className="flex flex-col gap-5 rounded-3xl border border-stone-900/10 bg-white/70 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-henna-700">Endereço</p>
                  <p className="mt-3 text-lg text-stone-800">{site.address}</p>
                </div>
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-900/15 px-6 py-3.5 text-sm font-medium text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
                >
                  <PinIcon className="h-4 w-4" />
                  Como chegar
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28">
        <Reveal>
          <div className="rounded-[2rem] bg-stone-900 px-7 py-14 text-center sm:px-12 md:py-20">
            <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight text-stone-50 sm:text-4xl md:text-5xl">
              Pronta para o seu design?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-stone-400">Escolha o serviço, o dia e o horário na agenda online e receba um lembrete antes do atendimento.</p>
            <a
              href={bookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-henna-600 px-8 py-4 text-base font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-100 active:scale-95"
            >
              <CalendarIcon />
              Agendar agora
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}