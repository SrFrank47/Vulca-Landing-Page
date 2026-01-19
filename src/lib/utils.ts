import { site } from "@/config/site";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function telHref(number?: string) {
  const n = (number || site.phoneNumber).replace(/\s+/g, "");
  return `tel:${site.countryCode}${n}`;
}

export function whatsappHref(message?: string, number?: string) {
  const m = encodeURIComponent(message || site.whatsappMessage);
  const phone = (number || site.whatsappNumber).replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${m}`;
}

export function formatPhoneIntl(number?: string) {
  const raw = (number || site.phoneNumber).replace(/\D/g, "");
  // +56 9 1234 5678
  const parts = [raw.slice(0, 1), raw.slice(1, 5), raw.slice(5)];
  return `+56 ${parts[0]} ${parts[1]} ${parts[2]}`.trim();
}

export const anchorIds = {
  services: "servicios",
  howItWorks: "como-funciona",
  coverage: "cobertura",
  testimonials: "opiniones",
} as const;
