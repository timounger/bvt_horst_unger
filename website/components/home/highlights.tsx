/**
 * Highlights section with the owner's key qualifications.
 *
 * @module
 */

import { HIGHLIGHTS } from "@/lib/site-config";
import Link from "next/link";
import { type ReactElement } from "react";

/** Renders the key qualifications as a row of cards with a link to the profile page. */
export default function Highlights(): ReactElement {
  return (
    <section className="bg-slate-50/70 py-16 dark:bg-slate-900/70">
      <div className="container-page">
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Erfahrung, auf die Sie sich verlassen können
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-slate-300 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
            >
              <p className="text-2xl font-bold tracking-tight text-brand-700 dark:text-brand-300">{value}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link
            href="/zur-person"
            className="inline-block py-1 font-medium text-brand-700 hover:underline dark:text-brand-300"
          >
            Mehr zu meinem Werdegang →
          </Link>
        </p>
      </div>
    </section>
  );
}
