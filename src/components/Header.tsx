"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { bookingLink, mapsLink, whatsappLink } from "@/lib/links";
import { ArrowIcon, CalendarIcon, InstagramIcon, MenuIcon, PinIcon, WhatsAppIcon } from "./Icons";

const links = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/#trabalhos", label: "Trabalhos" },
  { href: "/galeria", label: "Fotos e vídeos" },
  { href: "/#atendimento", label: "Atendimento" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Fechar menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 h-full w-full cursor-default bg-stone-900/30"
        />
      )}

      <header className="sticky top-0 z-40 border-b border-stone-900/10 bg-sand/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            onClick={() => setOpen(false)}
            aria-label={`${site.name}, página inicial`}
          >
            <img src="/logo-mark.png" alt="" className="h-8 w-auto" />
            <span className="font-serif text-lg tracking-tight text-stone-900">{site.name}</span>
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={bookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-henna-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95 sm:inline-flex"
            >
              <CalendarIcon className="h-4 w-4" />
              Agendar
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 items-center gap-2 rounded-full border border-stone-900/15 px-3 text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95 sm:px-4"
            >
              <MenuIcon open={open} className="h-5 w-5" />
              <span className="hidden text-sm sm:inline">Menu</span>
            </button>
          </div>
        </div>

        <div
          id="site-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full transition duration-300 sm:inset-x-auto sm:right-8 sm:mt-2 sm:w-[24rem] ${
            open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <div className="max-h-[calc(100dvh-5rem)] space-y-5 overflow-y-auto border-b border-stone-900/10 bg-sand p-5 shadow-xl shadow-stone-900/5 sm:rounded-3xl sm:border">
            <nav aria-label="Menu principal">
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-3 font-serif text-xl text-stone-900 transition hover:bg-stone-900/5 focus-visible:outline-2 focus-visible:outline-henna-600"
                    >
                      {link.label}
                      <ArrowIcon className="h-4 w-4 text-stone-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-2xl border border-stone-900/10 bg-white/60 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-henna-700">Funcionamento e horário</p>
              <p className="mt-2 text-sm text-stone-700">{site.schedule}</p>
              {site.homeService && <p className="mt-1 text-sm text-stone-700">Atendimento a domicílio</p>}
            </div>

            {site.address && (
              <div className="rounded-2xl border border-stone-900/10 bg-white/60 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-henna-700">Local de atendimento</p>
                <p className="mt-2 text-sm text-stone-700">{site.address}</p>
                <a
                  href={mapsLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-stone-900/15 px-5 py-3 text-sm font-medium text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
                >
                  <PinIcon className="h-4 w-4" />
                  Como chegar
                </a>
              </div>
            )}

            <div className="grid gap-3">
              <a
                href={bookingLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-henna-600 px-5 py-3.5 text-base font-medium text-white transition hover:bg-henna-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
              >
                <CalendarIcon />
                Agendar horário
              </a>
              <a
  href={whatsappLink()}
  target="_blank"
  rel="noopener noreferrer"
  className="flex w-full items-center justify-center gap-2 rounded-full border border-stone-900/15 px-5 py-3.5 text-base text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
>
  <WhatsAppIcon />
  Dúvidas pelo WhatsApp
</a>
              {site.instagram && (
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-stone-900/15 px-5 py-3.5 text-base text-stone-800 transition hover:border-henna-600 hover:text-henna-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-henna-600 active:scale-95"
                >
                  <InstagramIcon />
                  {site.instagramHandle}
                </a>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}