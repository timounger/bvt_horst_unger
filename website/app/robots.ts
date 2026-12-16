/**
 * Generates the robots.txt rules served at /robots.txt.
 *
 * @module
 */

import { SITE_URL } from "@/lib/site-config";
import type { MetadataRoute } from "next";

/** Force static generation - required for the static export (`output: "export"`). */
export const dynamic = "force-static";

/** Builds the robots.txt rules and sitemap reference served at /robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
