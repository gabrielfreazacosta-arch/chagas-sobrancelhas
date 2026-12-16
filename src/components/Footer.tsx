import Link from "next/link";
import { legalLinks } from "@/data/legal";
import { site } from "@/data/site";
import { InstagramIcon } from "./Icons";

export function Footer() {
  const { company } = site;
  const details = [company.legalName, company.document, site.address, company.email].filter(Boolean);

  return (
    <footer className="border-t border-stone-900/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src="/logo.png" alt={site.name} className="h-20 w-auto" />
          <address className="mt-6 space-y-1 text-sm not-italic text-stone-600">
            {details.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </address>
        </div>

        <nav aria-label="Informações legais" className="md:col-span-4 md:col-start-7">
          <p className="text-xs uppercase tracking-[0.2em] text-henna-700">Informações</p>
          <ul className="mt-4 space-y-2 text-sm text-stone-700">
            {legalLinks.map((link) => (
              <li key={link.slug}>
                <Link
                  href={`/legal/${link.slug}`}
                  className="underline-offset-4 transition hover:text-henna-700 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          {site.instagram && (
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-stone-700 underline-offset-4 transition hover:text-henna-700 hover:underline"
            >
              <InstagramIcon className="h-4 w-4" />
              Instagram
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          )}
        </div>

        <p className="border-t border-stone-900/10 pt-6 text-sm text-stone-600 md:col-span-12">
          © {new Date().getFullYear()} {company.legalName}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}