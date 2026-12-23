/**
 * Hero section with headline, badges and the owner's portrait.
 *
 * @module
 */

import Tilt from "@/components/effects/tilt";
import { withBasePath } from "@/lib/base-path";
import { LINE_END_ATTRIBUTE, VERTICAL_LINE_CLASS } from "@/lib/letterhead";
import { PORTRAIT, SITE } from "@/lib/site-config";
import { Award, MapPin } from "lucide-react";
import { type ReactElement } from "react";

/**
 * Hero part of the vertical letterhead line. It reaches up to the page top and
 * sits above the sticky header, so it crosses the header's bottom line and
 * scrolls away together with the portrait. From lg on only: below that it
 * would run through the navigation.
 */
const HERO_LINE_CLASS = `${VERTICAL_LINE_CLASS} -top-[100vh] bottom-0 z-50 hidden lg:block`;

/** Hero section with the headline, badges and the owner's portrait beside the text. */
export default function Hero(): ReactElement {
  return (
    <section className="relative bg-gradient-to-b from-brand-50/80 to-white/30 dark:from-neutral-900/80 dark:to-neutral-950/40">
      <div className="container-page grid gap-12 py-16 md:grid-cols-5 md:py-24 lg:items-center">
        <div className="md:col-span-3">
          <div className="flex flex-wrap gap-2 motion-safe:animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-petrol-100 px-3 py-1 text-sm font-medium text-petrol-800 dark:bg-petrol-900/40 dark:text-petrol-200">
              <Award size={14} aria-hidden="true" />
              DEKRA-zertifiziert
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-200">
              <MapPin size={14} aria-hidden="true" />
              Hochdorf &amp; Landkreis Esslingen
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 motion-safe:animate-fade-up motion-safe:[animation-delay:120ms] dark:text-white sm:text-5xl md:text-4xl lg:text-5xl">
            Bauplanung, Vermessung und Immobilienbewertung aus einer Hand
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-neutral-600 motion-safe:animate-fade-up motion-safe:[animation-delay:240ms] dark:text-neutral-300">
            Ich bin {SITE.owner}, Sachverständiger für Immobilienbewertung mit über 25 Jahren Erfahrung. Ich unterstütze
            Sie bei Wertgutachten, Baugesuchen, Lageplänen und beim Schutz Ihres Gebäudes vor Starkregen.
          </p>
        </div>

        <div className="relative md:col-span-2" {...{ [LINE_END_ATTRIBUTE]: true }}>
          {/* Crosses the header line and ends at the bottom of the portrait */}
          <span aria-hidden="true" className={HERO_LINE_CLASS} />
          <Tilt>
            <img
              src={withBasePath(PORTRAIT.src)}
              alt={PORTRAIT.alt}
              width={PORTRAIT.width}
              height={PORTRAIT.height}
              fetchPriority="high"
              className="mx-auto aspect-[4/3] w-full max-w-md rounded-3xl object-cover object-[center_45%] shadow-xl ring-1 ring-neutral-200 dark:ring-neutral-800 md:max-w-none"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
}
