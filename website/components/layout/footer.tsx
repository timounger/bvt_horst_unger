/**
 * Site footer with brand info, contact details, links and copyright.
 *
 * @module
 */

import { SERVICES, SITE } from "@/lib/site-config";
import Link from "next/link";
import { type ReactElement } from "react";

/** Shared Tailwind class string for the footer column headings. */
const headingClass = "font-semibold text-slate-900 dark:text-white";
/** Shared Tailwind class string for the footer links. */
const linkClass = "inline-block py-1 hover:text-brand-600 dark:hover:text-brand-400";

/** Site footer with services, contact details, legal links and the copyright line. */
export default function Footer(): ReactElement {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
      <div className="container-page py-10 text-sm text-slate-600 dark:text-slate-400">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className={headingClass}>{SITE.legalName}</p>
            <ul className="mt-2 space-y-1">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/#${s.id}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headingClass}>Kontakt</p>
            <p className="mt-2">{SITE.owner}</p>
            <p>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {SITE.addressLine}
              </a>
            </p>
            <p className="mt-2">
              Tel.{" "}
              <a href={SITE.phoneHref} className={linkClass}>
                {SITE.phone}
              </a>
            </p>
            <p>
              Mobil{" "}
              <a href={SITE.mobileHref} className={linkClass}>
                {SITE.mobile}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className={linkClass}>
                {SITE.email}
              </a>
            </p>
          </div>
          <div>
            <p className={headingClass}>Rechtliches</p>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/impressum" className={linkClass}>
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className={linkClass}>
                  Datenschutz
                </Link>
              </li>
            </ul>
            <p className={`${headingClass} mt-4`}>Über</p>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/zur-person" className={linkClass}>
                  Zur Person
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
          © {new Date().getFullYear()} {SITE.legalName} - {SITE.owner}
        </div>
      </div>
    </footer>
  );
}
