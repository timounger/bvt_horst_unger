/**
 * Hero section with headline, badges, call-to-action buttons and contact card.
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import { Award, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { type ReactElement } from "react";

/**
 * Hero section with the headline, badges, call-to-action buttons and a quick
 * contact card.
 */
export default function Hero(): ReactElement {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 to-white/30 dark:from-slate-900/80 dark:to-slate-950/40">
      <div className="container-page grid gap-12 py-16 md:grid-cols-5 md:py-24 lg:items-center">
        <div className="md:col-span-3">
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-800 dark:bg-brand-900/40 dark:text-brand-200">
              <Award size={14} aria-hidden="true" />
              DEKRA-zertifiziert
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
              <MapPin size={14} aria-hidden="true" />
              Hochdorf &amp; Landkreis Esslingen
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Bauplanung, Vermessung und Immobilienbewertung aus einer Hand
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            Ich bin {SITE.owner}, Sachverständiger für Immobilienbewertung mit über 25 Jahren Erfahrung. Ich unterstütze
            Sie bei Wertgutachten, Baugesuchen, Lageplänen und beim Schutz Ihres Gebäudes vor Starkregen.
          </p>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            <Link href="#kontakt" className="btn-primary w-full">
              Anfrage stellen
            </Link>
            <Link href="#leistungen" className="btn-secondary w-full">
              Leistungen
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border-2 border-slate-300 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 md:col-span-2">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
            Direkter Kontakt
          </p>
          <p className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{SITE.owner}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">{SITE.legalName}</p>
          <ul className="mt-5 space-y-3 text-slate-700 dark:text-slate-300">
            <li>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 py-1 hover:text-brand-700 dark:hover:text-brand-300"
              >
                <Phone size={18} className="shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.mobileHref}
                className="flex items-center gap-3 py-1 hover:text-brand-700 dark:hover:text-brand-300"
              >
                <Phone size={18} className="shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                {SITE.mobile} (mobil)
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 py-1 hover:text-brand-700 dark:hover:text-brand-300"
              >
                <Mail size={18} className="shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-1 hover:text-brand-700 dark:hover:text-brand-300"
              >
                <MapPin size={18} className="shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                {SITE.addressLine}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
