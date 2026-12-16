/**
 * Site footer with brand info, contact details, links and copyright.
 *
 * @module
 */

import { VERTICAL_LINE_CLASS } from "@/lib/letterhead";
import { SITE } from "@/lib/site-config";
import Link from "next/link";
import { type ReactElement } from "react";

/** Shared Tailwind class string for the footer column headings. */
const headingClass = "font-semibold text-neutral-900 dark:text-white";
/** Shared Tailwind class string for the footer links. */
const linkClass = "link-text inline-block py-1";

/**
 * Site footer with name and claim, contact details, legal links, the copyright
 * line and the red letterhead lines.
 */
export default function Footer(): ReactElement {
  return (
    <footer
      id="kontakt"
      className="relative scroll-mt-24 border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900"
    >
      {/* Vertical letterhead line over the full footer height, on the hero's axis */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="container-page grid h-full gap-12 md:grid-cols-5">
          <div className="relative hidden md:col-start-4 md:block">
            <span className={`${VERTICAL_LINE_CLASS} inset-y-0`} />
          </div>
        </div>
      </div>
      <div className="container-page py-10 text-sm text-neutral-600 dark:text-neutral-400">
        <div className="grid gap-8 md:grid-cols-5 md:gap-12">
          <div className="grid gap-8 sm:grid-cols-2 md:col-span-3">
            <div>
              <p className={headingClass}>{SITE.legalName}</p>
              <p className="mt-2">{SITE.claim}</p>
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
          </div>
          <div className="md:col-span-2">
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
      </div>
      {/* Letterhead line between footer and copyright, full width like the header's */}
      <div className="border-t-2 border-accent">
        <div className="container-page py-6 text-xs text-neutral-500">
          © {new Date().getFullYear()} {SITE.owner}
        </div>
      </div>
    </footer>
  );
}
