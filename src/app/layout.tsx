import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { buildJsonLd, SITE } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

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
    <html lang="fr" className={`${fraunces.variable} ${dmSans.variable}`}>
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
