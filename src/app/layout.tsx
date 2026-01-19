import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { defaultMetadata } from "@/config/seo";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import CallButton from "@/components/common/CallButton";
import FloatingActions from "@/components/common/FloatingActions";
import { site } from "@/config/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ldJson = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: site.webUrl,
    image: site.heroImage,
    telephone: `${site.countryCode} ${site.phoneNumber}`,
    areaServed: site.city,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "CL",
    },
    sameAs: [],
  } as const;

  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${inter.variable} ${space.variable} bg-zinc-950 text-zinc-200 antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
        />
        {/* CTA móvil fija */}
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-800 bg-zinc-950/95 px-4 py-3 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
            <CallButton size="lg" />
            <WhatsAppButton size="lg" />
          </div>
        </div>
        <FloatingActions />
      </body>
    </html>
  );
}
