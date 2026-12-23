/**
 * Profile page introducing the owner and his professional background.
 *
 * @module
 */

import Reveal from "@/components/effects/reveal";
import { withBasePath } from "@/lib/base-path";
import { PORTRAIT, SITE } from "@/lib/site-config";
import { Award, Briefcase, Landmark, Users } from "lucide-react";
import type { Metadata } from "next";
import { type ReactElement } from "react";

/** Page-specific metadata for the profile page. */
export const metadata: Metadata = {
  title: "Zur Person: Werdegang",
  description:
    "Horst Unger: DEKRA-zertifizierter Sachverständiger für Immobilienbewertung mit über 25 Jahren Erfahrung, ehemals Gutachter im Gemeinsamen Gutachterausschuss im Landkreis Esslingen.",
  alternates: { canonical: "/zur-person/" },
};

/** Stations of the professional background, most recent first. */
const career = [
  {
    icon: Award,
    title: "DEKRA-zertifizierter Sachverständiger",
    text: "Sachverständiger für Immobilienbewertung mit über 25 Jahren Erfahrung.",
  },
  {
    icon: Landmark,
    title: "2022 bis 2025: Gutachterausschuss Landkreis Esslingen",
    text: "Hauptamtlicher Gutachter im Gemeinsamen Gutachterausschuss im Landkreis Esslingen.",
  },
  {
    icon: Users,
    title: "Bis 2021: Gutachterausschuss Hochdorf",
    text: "Stellvertretender Vorsitzender des Gutachterausschusses der Gemeinde Hochdorf.",
  },
  {
    icon: Briefcase,
    title: "Bis 2021: Geoteck Ingenieure GmbH",
    text: "Geschäftsführender Gesellschafter der Geoteck Ingenieure GmbH in Kirchheim.",
  },
];

/** Renders the profile page with the introduction and the career stations. */
export default function ZurPersonPage(): ReactElement {
  return (
    <section className="py-16">
      <div className="container-page max-w-4xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">Zur Person</h1>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:items-start">
          <img
            src={withBasePath(PORTRAIT.src)}
            alt={PORTRAIT.alt}
            width={PORTRAIT.width}
            height={PORTRAIT.height}
            className="mx-auto w-full max-w-xs rounded-2xl object-cover shadow-lg ring-1 ring-neutral-200 dark:ring-neutral-800 md:sticky md:top-28 md:order-last md:max-w-none"
          />
          <ol className="space-y-4 md:col-span-2">
            {career.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Reveal>
                  <div className="flex gap-4 rounded-2xl border-2 border-neutral-300 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">{title}</h2>
                      <p className="mt-1 text-neutral-600 dark:text-neutral-300">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal>
          <div className="mt-10 rounded-2xl border-l-4 border-brand-600 bg-brand-50 p-6 dark:bg-brand-900/30">
            <p className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
              Nun habe ich mich als Einzelunternehmer auf die Immobilienbewertung, die Bauplanung, die Vermessung und
              die Starkregenberatung spezialisiert und unterstütze Sie gerne bei Ihren Projekten. Ich freue mich auf
              Ihre Kontaktaufnahme.
            </p>
            <p className="mt-4 font-semibold text-neutral-900 dark:text-white">{SITE.owner}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
