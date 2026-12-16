/**
 * Custom 404 (not found) page.
 *
 * @module
 */

import Link from "next/link";
import { type ReactElement } from "react";

/** Renders the branded 404 page with links back to the start and the contact section. */
export default function NotFound(): ReactElement {
  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <div className="container-page max-w-xl text-center">
        <p className="text-6xl font-bold tracking-tight text-brand-700 dark:text-brand-300 sm:text-7xl">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          Seite nicht gefunden
        </h1>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-300">
          Diese Seite gibt es leider nicht (mehr). Vielleicht hilft einer der folgenden Links weiter.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary px-5 py-2.5">
            Zur Startseite
          </Link>
          <Link href="#kontakt" className="btn-secondary px-5 py-2.5">
            Kontakt
          </Link>
        </div>
      </div>
    </section>
  );
}
