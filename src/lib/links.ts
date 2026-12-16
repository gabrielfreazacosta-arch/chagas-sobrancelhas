import { site } from "@/data/site";

const whatsappMessage = "Olá! Vim pelo site e gostaria de tirar uma dúvida.";

export function whatsappLink(message: string = whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function bookingLink(): string {
  return site.bookingUrl;
}

export function mapsLink(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}