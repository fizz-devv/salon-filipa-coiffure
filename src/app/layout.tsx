import type { Metadata, Viewport } from "next";
import "@fontsource/fraunces/latin-400.css";
import "@fontsource/fraunces/latin-500.css";
import "@fontsource/fraunces/latin-600.css";
import "@fontsource/fraunces/latin-400-italic.css";
import "@fontsource/fraunces/latin-500-italic.css";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-600.css";
import "@fontsource/dm-sans/latin-700.css";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { buildJsonLd, SITE } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Coiffure mixte à ${SITE.address.city}`,
    template: `%s — ${SITE.name}`,
  },
  description: `Salon de coiffure mixte à ${SITE.address.city} (${SITE.address.department}). Femme, homme, enfant, couleurs naturelles, permanentes et cérémonies le dimanche sur rendez-vous.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Coiffure mixte à ${SITE.address.city}`,
    description: `Coupes mixtes, couleurs naturelles, permanentes et cérémonies le dimanche sur rendez-vous au 18 Rue de l'École des Filles à ${SITE.address.city}.`,
    images: [
      {
        url: SITE.media.heroImage,
        width: 1536,
        height: 1153,
        alt: SITE.media.heroAlt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildJsonLd();

  return (
    <html lang="fr">
      <body className="flex min-h-screen flex-col paper-surface text-walnut antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
