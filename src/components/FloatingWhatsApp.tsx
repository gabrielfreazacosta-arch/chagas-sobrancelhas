import { whatsappLink } from "@/lib/links";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Dúvidas? Fale no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 items-center justify-center gap-2 rounded-full bg-green-700 px-4 text-white shadow-lg shadow-green-900/20 transition hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 active:scale-95 md:px-5"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden text-sm font-medium md:inline">Dúvidas? Fale no WhatsApp</span>
    </a>
  );
}