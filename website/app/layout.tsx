/**
 * Root layout defining global metadata, fonts and the theming providers.
 *
 * @module
 */

import GoatCounter from "@/components/analytics/goatcounter";
import SiteChrome from "@/components/layout/site-chrome";
import JsonLd from "@/components/seo/json-ld";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { withBasePath } from "@/lib/base-path";
import { PORTRAIT, SITE, SITE_URL } from "@/lib/site-config";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { type ReactElement } from "react";
import "./globals.css";

/** Inter web font loaded via next/font, applied to the document body. */
const inter = Inter({ subsets: ["latin"], display: "swap" });

/** Default page title, also used for social previews. */
const DEFAULT_TITLE = `${SITE.shortName} - Immobilienbewertung, Bauplanung und Vermessung`;

/** Site-wide default metadata (title, description, SEO, Open Graph, icons). */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s - ${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: [
    "Immobilienbewertung",
    "Sachverständiger Immobilien",
    "Verkehrswertgutachten",
    "Bauplanung",
    "Baugesuch",
    "Lageplan Bauantrag",
    "Vermessung",
    "Starkregenberatung",
    "Kanalsanierungsberater",
    "Hochdorf",
    "Landkreis Esslingen",
  ],
  authors: [{ name: SITE.owner }],
  alternates: { canonical: "/" },
  openGraph: {
    title: DEFAULT_TITLE,
    description: SITE.description,
    type: "website",
    locale: "de_DE",
    url: SITE_URL,
    siteName: SITE.shortName,
    images: [{ url: PORTRAIT.src, width: PORTRAIT.width, height: PORTRAIT.height, alt: PORTRAIT.alt }],
  },
  twitter: {
    card: "summary",
    title: DEFAULT_TITLE,
    description: SITE.description,
    images: [PORTRAIT.src],
  },
  robots: { index: true, follow: true },
  category: "business",
  icons: {
    icon: [
      { url: withBasePath("/img/icon.svg"), type: "image/svg+xml" },
      { url: withBasePath("/img/favicon.png"), type: "image/png" },
    ],
    apple: withBasePath("/img/favicon.png"),
  },
  other: {
    "geo.region": "DE-BW",
    "geo.placename": `${SITE.address.city}, Landkreis Esslingen`,
    "geo.position": `${SITE.geo.latitude};${SITE.geo.longitude}`,
    ICBM: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
  },
};

/** Viewport configuration, including theme color per color scheme. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

/**
 * Root layout wrapping every page: sets the html/body shell, provides the
 * theme context and site chrome, and injects the JSON-LD structured data.
 */
export default function RootLayout({ children }: { children: React.ReactNode }): ReactElement {
  return (
    <html lang="de" className={inter.className} suppressHydrationWarning>
      <body className="bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteChrome>{children}</SiteChrome>
        </ThemeProvider>
        <JsonLd />
        <GoatCounter />
      </body>
    </html>
  );
}
