/**
 * Highlights section with the owner's key qualifications.
 *
 * @module
 */

import CountUp from "@/components/effects/count-up";
import Reveal from "@/components/effects/reveal";
import { HIGHLIGHTS } from "@/lib/site-config";
import Link from "next/link";
import { type ReactElement } from "react";

/** Delay between neighboring cards fading in, in milliseconds. */
const STAGGER_MS = 120;

/** Renders the key qualifications as a row of cards with a link to the profile page. */
export default function Highlights(): ReactElement {
  return (
    <section id="highlights" className="scroll-mt-24 bg-neutral-50/70 py-16 dark:bg-neutral-900/70">
      <div className="container-page">
        <Reveal>
          <h2 className="text-center text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Erfahrung, auf die Sie sich verlassen können
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ value, label }, index) => (
            <Reveal key={label} delayMs={index * STAGGER_MS}>
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-neutral-300 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none">
                <p className="hyphens-auto break-words text-xl font-bold tracking-tight text-brand-700 dark:text-brand-300">
                  <CountUp value={value} />
                </p>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/zur-person"
            className="link-text group inline-block py-1 font-medium text-neutral-900 dark:text-white"
          >
            Mehr zu meinem Werdegang{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            >
              →
            </span>
          </Link>
        </p>
      </div>
    </section>
  );
}
