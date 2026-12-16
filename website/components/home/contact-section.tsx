/**
 * Contact section with phone, email and address as direct links.
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import { Mail, MapPin, Phone, Smartphone, type LucideIcon } from "lucide-react";
import { type ReactElement } from "react";

/** A single way to get in touch, rendered as a linked card. */
interface ContactWay {
  /** Icon shown on the card. */
  icon: LucideIcon;
  /** Caption above the value. */
  label: string;
  /** Visible value (number, address, email). */
  value: string;
  /** Link target (tel:, mailto: or maps URL). */
  href: string;
  /** Whether the link leaves the site and opens in a new tab. */
  external?: boolean;
}

/** All contact options, built from the site master data. */
const contactWays: ContactWay[] = [
  { icon: Phone, label: "Telefon", value: SITE.phone, href: SITE.phoneHref },
  { icon: Smartphone, label: "Mobil", value: SITE.mobile, href: SITE.mobileHref },
  { icon: Mail, label: "E-Mail", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: MapPin, label: "Anschrift", value: SITE.addressLine, href: SITE.mapsUrl, external: true },
];

/** Renders the contact section; it is the "#kontakt" anchor target. */
export default function ContactSection(): ReactElement {
  return (
    <section
      id="kontakt"
      className="scroll-mt-24 bg-gradient-to-b from-white/40 to-brand-50/60 py-20 dark:from-slate-950/40 dark:to-slate-900/60"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Kontakt</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            Sie haben ein Projekt oder eine Frage zu Ihrer Immobilie? Rufen Sie mich an oder schreiben Sie mir. Ich
            freue mich auf Ihre Kontaktaufnahme.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {contactWays.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-center gap-4 rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-sm transition hover:border-brand-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-500"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                <Icon size={24} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-slate-500 dark:text-slate-400">{label}</span>
                <span className="block break-words font-semibold text-slate-900 dark:text-white">{value}</span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-8 text-center text-slate-600 dark:text-slate-300">
          {SITE.owner} - {SITE.legalName}
        </p>
      </div>
    </section>
  );
}
