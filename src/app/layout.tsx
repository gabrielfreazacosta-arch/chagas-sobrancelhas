import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Intro } from "@/components/Intro";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: `${site.name} | Design personalizado com henna`,
  description: `${site.tagline} Atendimento a domicílio e com agendamento pelo WhatsApp.`,
  openGraph: {
    title: site.name,
    description: site.tagline,
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf7f2",
};

const introGuard = `try{if(sessionStorage.getItem("intro-seen")||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-intro","skip")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGuard }} />
        <noscript>
          <style>{`.intro-overlay{display:none}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <Intro />
<a
  href="#conteudo"
  className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-stone-900 focus:px-5 focus:py-3 focus:text-sm focus:text-white"
>
  Pular para o conteúdo
</a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="outline-none">
  {children}
</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}