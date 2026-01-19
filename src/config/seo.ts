import type { Metadata } from "next";
import { site } from "./site";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(site.webUrl),
  title: {
    default: `${site.tagline} · ${site.name}`,
    template: `%s · ${site.name}`,
  },
  description: `Vulcanización móvil 24/7 en ${site.city}. Llegamos donde tu auto se quedó: cambio de rueda, puente de batería y reparación de pinchazos.`,
  applicationName: site.name,
  keywords: [
    "vulcanización",
    "vulcanización móvil",
    "cambio de rueda",
    "puente de batería",
    "pinchazo",
    "asistencia en ruta",
    site.city,
  ],
  authors: [{ name: site.name, url: site.webUrl }],
  creator: site.name,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: `${site.tagline} · ${site.name}`,
    description: `Servicio de vulcanización móvil 24/7 en ${site.city} y periferia.`,
    url: site.webUrl,
    siteName: site.name,
    images: [{ url: site.ogImage }],
    locale: "es_CL",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.tagline} · ${site.name}`,
    description: "Llegamos en minutos: cambio de rueda, parche y asistencia.",
    images: [site.ogImage],
  },
  alternates: {
    canonical: site.webUrl,
  },
};
