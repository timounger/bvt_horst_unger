/**
 * Generates the PWA web app manifest served at /manifest.webmanifest.
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import type { MetadataRoute } from "next";

/** Force static generation - required for the static export (`output: "export"`). */
export const dynamic = "force-static";

/** Builds the PWA web app manifest served at /manifest.webmanifest. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.shortName} - ${SITE.legalName}`,
    short_name: SITE.shortName,
    description: SITE.claim,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f5f73",
    lang: "de-DE",
    icons: [
      { src: "/img/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/img/favicon.png", sizes: "180x180", type: "image/png", purpose: "any" },
    ],
  };
}
