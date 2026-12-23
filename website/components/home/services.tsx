/**
 * Services section rendering one card per service of the office.
 *
 * @module
 */

import Reveal from "@/components/effects/reveal";
import { withBasePath } from "@/lib/base-path";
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

/** Delay between neighboring cards fading in, in milliseconds. */
const STAGGER_MS = 120;

/** Renders the services section as a responsive grid of service cards. */
export default function Services(): ReactElement {
  return (
    <section id="leistungen" className="scroll-mt-24 py-20">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Dienstleistungen
          </h2>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
            Von der Bewertung Ihrer Immobilie über die Planung bis zum Lageplan für den Bauantrag.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SERVICES.map(({ id, title, description, image }, index) => {
            const Icon = SERVICE_ICONS[id] ?? House;
            return (
              <Reveal key={id} delayMs={(index % 2) * STAGGER_MS}>
                <article
                  id={id}
                  className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border-2 border-neutral-300 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none dark:hover:shadow-neutral-900 lg:flex-row"
                >
                  <img
                    src={withBasePath(image.src)}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-56 w-full shrink-0 object-cover lg:h-auto lg:w-48"
                  />
                  <div className="p-6">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="pt-1.5 text-lg font-semibold text-neutral-900 dark:text-white">{title}</h3>
                    </div>
                    <p className="mt-3 text-neutral-600 dark:text-neutral-300">{description}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
