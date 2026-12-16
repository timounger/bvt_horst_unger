/**
 * Services section rendering one card per service of the office.
 *
 * @module
 */

import { SERVICES } from "@/lib/site-config";
import { CloudRain, House, LandPlot, PencilRuler, type LucideIcon } from "lucide-react";
import { type ReactElement } from "react";

/** Icon per service id; the service texts themselves live in the site config. */
const SERVICE_ICONS: Record<string, LucideIcon> = {
  immobilienbewertung: House,
  bauplanung: PencilRuler,
  vermessung: LandPlot,
  starkregen: CloudRain,
};

/** Renders the services section as a responsive grid of service cards. */
export default function Services(): ReactElement {
  return (
    <section id="leistungen" className="scroll-mt-24 py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Dienstleistungen
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Von der Bewertung Ihrer Immobilie über die Planung bis zum Lageplan für den Bauantrag.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SERVICES.map(({ id, title, description }) => {
            const Icon = SERVICE_ICONS[id] ?? House;
            return (
              <article
                key={id}
                id={id}
                className="scroll-mt-24 rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:hover:shadow-slate-900"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
