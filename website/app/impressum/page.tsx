/**
 * Legal notice (Impressum) page.
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";
import { type ReactElement } from "react";

/** Page-specific metadata for the legal notice page (noindex). */
export const metadata: Metadata = {
  title: "Impressum",
  description: "Anbieterkennzeichnung gemäß § 5 DDG.",
  alternates: { canonical: "/impressum/" },
  robots: { index: false, follow: true },
};

/** Shared Tailwind class string for the inline links on this page. */
const linkClass = "inline-block py-1 text-brand-700 hover:underline dark:text-brand-300";
/** Shared Tailwind class string for body paragraphs. */
const textClass = "mt-4 text-slate-700 dark:text-slate-300";

/** Renders the legal notice (Impressum) page. */
export default function ImpressumPage(): ReactElement {
  return (
    <section className="py-16">
      <div className="container-page max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Impressum</h1>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900 dark:text-white">Angaben gemäß § 5 DDG</h2>
        <p className={textClass}>
          {SITE.legalName}
          <br />
          Inhaber: {SITE.owner}
          <br />
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {SITE.addressLine}
          </a>
        </p>
        <p className={textClass}>
          <strong>Kontakt:</strong>
          <br />
          Telefon:{" "}
          <a href={SITE.phoneHref} className={linkClass}>
            {SITE.phone}
          </a>
          <br />
          Mobil:{" "}
          <a href={SITE.mobileHref} className={linkClass}>
            {SITE.mobile}
          </a>
          <br />
          E-Mail:{" "}
          <a href={`mailto:${SITE.email}`} className={linkClass}>
            {SITE.email}
          </a>
        </p>
        <p className={textClass}>
          <strong>Vertretungsberechtigter:</strong> {SITE.owner}
        </p>
        <p className={textClass}>
          <strong>Steuernummer:</strong> {SITE.taxNumber}
        </p>

        <h2 className="mt-10 text-2xl font-semibold text-slate-900 dark:text-white">Datenschutz</h2>
        <p className={textClass}>
          Informationen zur Verarbeitung personenbezogener Daten finden Sie in der{" "}
          <Link href="/datenschutz" className={linkClass}>
            Datenschutzerklärung
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
