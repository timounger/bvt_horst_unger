/**
 * Injects Schema.org JSON-LD structured data for the site.
 *
 * @module
 */

import { SERVICES, SITE, SITE_URL } from "@/lib/site-config";
import { type ReactElement } from "react";

/** Schema.org description of the office as a local professional service. */
const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: SITE.legalName,
  alternateName: SITE.shortName,
  description: SITE.description,
  url: SITE_URL,
  telephone: SITE.phoneHref.replace("tel:", ""),
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: SITE.geo.latitude, longitude: SITE.geo.longitude },
  areaServed: [
    { "@type": "AdministrativeArea", name: "Landkreis Esslingen" },
    { "@type": "AdministrativeArea", name: "Baden-Württemberg" },
  ],
  founder: {
    "@type": "Person",
    name: SITE.owner,
    jobTitle: "Sachverständiger für Immobilienbewertung",
    url: `${SITE_URL}/zur-person/`,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dienstleistungen",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description, url: `${SITE_URL}/#${s.id}` },
    })),
  },
};

/** Schema.org BreadcrumbList for the site navigation hierarchy. */
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: "Start", item: `${SITE_URL}/` }],
};

/** Injects the Schema.org JSON-LD structured data (business and breadcrumb) for SEO. */
export default function JsonLd(): ReactElement {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}
