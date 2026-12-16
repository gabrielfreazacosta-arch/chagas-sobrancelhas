import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { legalDocuments, legalSlugs } from "@/data/legal";
import { site } from "@/data/site";

type LegalPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const document = legalDocuments.find((item) => item.slug === slug);
  if (!document) return {};
  return {
    title: `${document.title} | ${site.name}`,
    description: document.description,
  };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  const document = legalDocuments.find((item) => item.slug === slug);
  if (!document) notFound();

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-8 md:pt-20">
      <Link href="/" className="text-sm text-stone-600 underline-offset-4 transition hover:text-henna-700 hover:underline">
        Voltar para o início
      </Link>
      <h1 className="mt-8 font-serif text-4xl tracking-tight text-stone-900 sm:text-5xl">{document.title}</h1>
      <p className="mt-3 text-sm text-stone-600">Última atualização: {site.company.updatedAt}</p>

      <div className="mt-12 space-y-10">
        {document.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl text-stone-900">{section.heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-stone-700">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}