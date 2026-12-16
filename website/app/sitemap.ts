/**
 * Generates the XML sitemap served at /sitemap.xml.
 *
 * @module
 */

import { PORTRAIT, SERVICES, SITE_URL } from "@/lib/site-config";
import type { MetadataRoute } from "next";

/** Force static generation - required for the static export (`output: "export"`). */
export const dynamic = "force-static";

/** Builds the XML sitemap entries for all public pages served at /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1.0,
      images: [PORTRAIT, ...SERVICES.map((service) => service.image)].map((image) => `${SITE_URL}${image.src}`),
    },
    {
      url: `${SITE_URL}/zur-person/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
      images: [`${SITE_URL}${PORTRAIT.src}`],
    },
    { url: `${SITE_URL}/impressum/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/datenschutz/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
