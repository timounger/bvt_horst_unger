/**
 * Master data of the business (name, contact, legal data, services) - the one
 * place to change it; every page and the structured data read from here.
 *
 * @module
 */

import { toTelHref, toWhatsAppHref } from "./phone";

/** Canonical production URL of the site (no trailing slash). */
export const SITE_URL = "https://www.bvt-unger.de";

/** A key fact shown in the highlights section. */
export interface Highlight {
  /** Short, prominent figure or keyword. */
  value: string;
  /** Explanation below the value. */
  label: string;
}

/** Postal address of the office. */
const ADDRESS = {
  /** Street and house number. */
  street: "Nordring 16",
  /** German postal code. */
  postalCode: "73269",
  /** Town. */
  city: "Hochdorf",
  /** Federal state. */
  region: "Baden-Württemberg",
  /** ISO country code. */
  country: "DE",
};

/** Address in one line, e.g. "Nordring 16, 73269 Hochdorf". */
const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}`;

/** Landline number as written on the page. */
const PHONE = "07153 6176767";
/** Mobile number as written on the page. */
const MOBILE = "0176 21421578";

/** Business master data used across the site. */
export const SITE = {
  /** Short brand name. */
  shortName: "BVT Horst Unger",
  /** Full business name as used in the legal notice. */
  legalName: "BVT Büro für Bau- und Vermessungstechnik",
  /** Owner and authorized representative. */
  owner: "Horst Unger",
  /** Short claim shown under the brand name. */
  claim: "Bauplanung, Vermessung und Immobilienbewertung",
  /** One-sentence description for search engines and previews. */
  description:
    "DEKRA-zertifizierter Sachverständiger für Immobilienbewertung, Bauplanung und Baugesuche, Vermessung und Lagepläne sowie Starkregenberatung in Hochdorf, Landkreis Esslingen.",
  /** Postal address of the office. */
  address: ADDRESS,
  /** Address in one line, e.g. for links. */
  addressLine: ADDRESS_LINE,
  /** Route planner link to the office. */
  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_LINE)}`,
  /** Landline number as shown on the page. */
  phone: PHONE,
  /** Dialable link for the landline number. */
  phoneHref: toTelHref(PHONE),
  /** Mobile number as shown on the page. */
  mobile: MOBILE,
  /** Dialable link for the mobile number. */
  mobileHref: toTelHref(MOBILE),
  /** WhatsApp chat link for the mobile number. */
  whatsappHref: toWhatsAppHref(MOBILE),
  /** Contact email address. */
  email: "BVT-Unger@gmx.de",
  /** Tax number of the sole proprietorship. */
  taxNumber: "59460/48541",
  /** Geo position of the office (Hochdorf). */
  geo: {
    /** Latitude in degrees. */
    latitude: 48.7167,
    /** Longitude in degrees. */
    longitude: 9.4167,
  },
};

/** An image file in public/img with its alt text and pixel size. */
export interface SiteImage {
  /** Public path, e.g. "/img/horst-unger.webp". */
  src: string;
  /** Description for screen readers and search engines. */
  alt: string;
  /** Intrinsic width in pixels (avoids layout shift). */
  width: number;
  /** Intrinsic height in pixels (avoids layout shift). */
  height: number;
}

/** Width of the service photos in pixels. */
const SERVICE_IMAGE_WIDTH = 336;
/** Height of the service photos in pixels. */
const SERVICE_IMAGE_HEIGHT = 360;

/** Portrait photo of the owner. */
export const PORTRAIT: SiteImage = {
  src: "/img/horst-unger.webp",
  alt: "Horst Unger im Büro vor einem Aktenregal",
  width: 480,
  height: 740,
};

/** A service offered by the office. */
export interface Service {
  /** Anchor id, also used as stable key. */
  id: string;
  /** Short title of the service. */
  title: string;
  /** Short explanation for visitors. */
  description: string;
  /** Photo illustrating the service. */
  image: SiteImage;
}

/**
 * Builds the image entry of a service photo (all share the same size).
 *
 * @param name - file name part after "leistung-", e.g. "bauplanung"
 * @param alt - description of the photo
 * @returns the image entry
 */
function serviceImage(name: string, alt: string): SiteImage {
  return {
    src: `/img/leistung-${name}.webp`,
    alt,
    width: SERVICE_IMAGE_WIDTH,
    height: SERVICE_IMAGE_HEIGHT,
  };
}

/** Services of the office, in the order shown on the home page. */
export const SERVICES: Service[] = [
  {
    id: "immobilienbewertung",
    title: "Sachverständiger für Immobilienbewertung",
    description:
      "Verkehrswertgutachten für Häuser, Wohnungen und Grundstücke, zum Beispiel bei Kauf und Verkauf, Erbschaft, Schenkung, Scheidung oder für Finanzierung und Finanzamt.",
    image: serviceImage("immobilienbewertung", "Mehrfamilienhaus am Hang mit Garagen und Außentreppe"),
  },
  {
    id: "bauplanung",
    title: "Bauplanung und Erstellen von Baugesuchen",
    description:
      "Planung von Neubau, Umbau und Anbau sowie die vollständigen Bauantragsunterlagen für die Einreichung bei der Baurechtsbehörde.",
    image: serviceImage("bauplanung", "Ansichtszeichnung eines Wohnhauses aus einem Baugesuch"),
  },
  {
    id: "vermessung",
    title: "Vermessung und Lagepläne zum Bauantrag",
    description:
      "Aufmaß und Vermessung Ihres Grundstücks und Erstellung des Lageplans, den Sie für den Bauantrag benötigen.",
    image: serviceImage("vermessung", "Ausschnitt aus einem Lageplan mit eingezeichnetem Wohnhaus und Garage"),
  },
  {
    id: "starkregen",
    title: "Starkregenberatung und Kanalsanierungsberatung",
    description:
      "Beratung zum Schutz von Wohnhäusern und Gewerbeobjekten vor Starkregen und Rückstau. Zertifizierter Kanalsanierungsberater für private Abwasserleitungen.",
    image: serviceImage("starkregen", "Überflutete Straße nach einem Starkregen"),
  },
];

/** Key facts about the owner, shown as highlights. */
export const HIGHLIGHTS: Highlight[] = [
  { value: "25+ Jahre", label: "Erfahrung in Bewertung, Planung und Vermessung" },
  {
    value: "Sach­verständiger", // invisible soft hyphen
    label: "für Immobilienbewertung, DEKRA-zertifiziert",
  },
  { value: "Gutachter", label: "2022-2025 hauptamtlich im Gutachterausschuss Landkreis Esslingen" },
  {
    value: "Kanal­sanierungs­berater", // contains invisible soft hyphens: breaks only when the card is narrow
    label: "zertifiziert, dazu Starkregenberatung für Wohnhäuser und Gewerbe",
  },
];
