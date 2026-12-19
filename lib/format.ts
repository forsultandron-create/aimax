import type { Lang, Product, Settings } from "./types";

export function money(n: number): string {
  return `${Math.round(n).toLocaleString("ru-RU").replace(/\u00a0/g, " ")} сом`;
}

export function minPrice(p: Product): number {
  if (!p.sizes?.length) return 0;
  return Math.min(...p.sizes.map((s) => Number(s.price) || 0));
}

export function waLink(settings: Settings, text: string): string {
  const num = (settings.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export function telLink(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("996")) return `tel:+${digits}`;
  if (digits.startsWith("0")) return `tel:+996${digits.slice(1)}`;
  return `tel:+${digits}`;
}

export function placeholderImage(): string {
  return "/placeholder.svg";
}

export function mainImage(p: Pick<Product, "images">): string {
  return p.images?.[0] || placeholderImage();
}

export const langPath = (lang: Lang, path = "") => `/${lang}${path}`;
