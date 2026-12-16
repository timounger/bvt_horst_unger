/**
 * Privacy policy (Datenschutzerklärung) page.
 *
 * @module
 */

import { SITE } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";
import { type ReactElement } from "react";

/** Page-specific metadata for the privacy policy page (noindex). */
export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Informationen zur Verarbeitung personenbezogener Daten auf dieser Webseite gemäß DSGVO.",
  alternates: { canonical: "/datenschutz/" },
  robots: { index: false, follow: true },
};

/** Shared Tailwind class string for the inline links on this page. */
const linkClass = "link-text inline-block py-1";
/** Shared Tailwind class string for section headings. */
const headingClass = "mt-10 text-2xl font-semibold text-neutral-900 dark:text-white";
/** Shared Tailwind class string for body paragraphs. */
const textClass = "mt-4 text-neutral-700 dark:text-neutral-300";

/** Renders the privacy policy (Datenschutzerklärung) page. */
export default function DatenschutzPage(): ReactElement {
  return (
    <section className="py-16">
      <div className="container-page max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
          Datenschutzerklärung
        </h1>
        <p className={textClass}>
          Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Nachfolgend informiere ich Sie gemäß der
          Datenschutz-Grundverordnung (DSGVO) über die Verarbeitung personenbezogener Daten beim Besuch dieser Webseite.
        </p>

        <h2 className={headingClass}>1. Verantwortlicher</h2>
        <p className={textClass}>
          {SITE.legalName}
          <br />
          Inhaber: {SITE.owner}
          <br />
          {SITE.addressLine}
          <br />
          E-Mail:{" "}
          <a href={`mailto:${SITE.email}`} className={linkClass}>
            {SITE.email}
          </a>
          <br />
          Telefon:{" "}
          <a href={SITE.phoneHref} className={linkClass}>
            {SITE.phone}
          </a>
        </p>

        <h2 className={headingClass}>2. Hosting (GitHub Pages)</h2>
        <p className={textClass}>
          Diese Webseite wird als statische Seite bei <strong>GitHub Pages</strong> gehostet. Anbieter ist die GitHub
          Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA. Beim Aufruf der Seite verarbeitet GitHub
          technisch notwendige Verbindungsdaten (insbesondere Ihre IP-Adresse), um die Seite ausliefern zu können.
          Rechtsgrundlage ist das berechtigte Interesse an einer sicheren und effizienten Bereitstellung der Webseite
          (Art. 6 Abs. 1 lit. f DSGVO). Für die Übermittlung in die USA stützt sich GitHub auf Standardvertragsklauseln.
          Weitere Informationen finden Sie in der{" "}
          <a
            href="https://docs.github.com/de/site-policy/privacy-policies"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub Privacy Policy
          </a>
          .
        </p>

        <h2 className={headingClass}>3. Server-Logfiles</h2>
        <p className={textClass}>
          Der Hosting-Anbieter erhebt und speichert automatisch Informationen in Server-Logfiles, die Ihr Browser
          übermittelt (z.&nbsp;B. IP-Adresse, Datum und Uhrzeit des Zugriffs, angeforderte Datei, Referrer, Browsertyp).
          Diese Daten dienen ausschließlich dem sicheren und stabilen Betrieb der Webseite und werden nicht mit anderen
          Datenquellen zusammengeführt.
        </p>

        <h2 className={headingClass}>4. Kontaktaufnahme</h2>
        <p className={textClass}>
          Diese Webseite enthält <strong>kein Kontaktformular</strong> und überträgt keine eingegebenen Daten an einen
          Server. Wenn Sie mich per E-Mail oder Telefon kontaktieren, verarbeite ich Ihre Angaben zur Bearbeitung Ihrer
          Anfrage (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO). Die Daten werden gelöscht, sobald sie für den Zweck nicht
          mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
        </p>
        <p className={textClass}>
          Über die Schaltfläche <strong>„Per WhatsApp anfragen&ldquo;</strong> können Sie mich auch per WhatsApp
          erreichen. Die Schaltfläche ist ein einfacher Link: Erst wenn Sie darauf klicken, wird WhatsApp geöffnet und
          eine Verbindung zu WhatsApp hergestellt. Anbieter ist die WhatsApp Ireland Limited, Merrion Road, Dublin 4,
          D04 X2K5, Irland. Für die dort verarbeiteten Daten gilt die{" "}
          <a
            href="https://www.whatsapp.com/legal/privacy-policy-eea"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Datenschutzrichtlinie von WhatsApp
          </a>
          . Wenn Sie vertrauliche Unterlagen senden möchten, nutzen Sie bitte E-Mail oder Telefon.
        </p>

        <h2 className={headingClass}>5. Reichweitenmessung (GoatCounter)</h2>
        <p className={textClass}>
          Zur anonymen Reichweitenmessung nutze ich <strong>GoatCounter</strong>. GoatCounter arbeitet{" "}
          <strong>ohne Cookies</strong> und <strong>ohne dauerhafte Speicherung Ihrer IP-Adresse</strong>; es werden
          lediglich anonyme Statistiken (z.&nbsp;B. aufgerufene Seiten, Referrer, Browser/Land) erhoben, die keinen
          Rückschluss auf einzelne Personen zulassen. Ein Consent-Banner ist daher nicht erforderlich. Rechtsgrundlage
          ist das berechtigte Interesse an einer bedarfsgerechten Gestaltung der Webseite (Art. 6 Abs. 1 lit. f DSGVO).
          Details finden Sie in der{" "}
          <a
            href="https://www.goatcounter.com/help/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GoatCounter-Datenschutzerklärung
          </a>
          .
        </p>
        <p className={textClass}>
          Die gewählte Darstellung (hell oder dunkel) wird nur lokal in Ihrem Browser (localStorage) gespeichert und
          nicht übertragen. Darüber hinaus setzt diese Webseite <strong>keine Marketing-Cookies</strong> und gibt keine
          personenbezogenen Daten zu Werbezwecken weiter.
        </p>

        <h2 className={headingClass}>6. Ihre Rechte</h2>
        <p className={textClass}>
          Sie haben im Rahmen der gesetzlichen Vorgaben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16),
          Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie ein
          Widerspruchsrecht (Art. 21). Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an die oben genannten
          Kontaktdaten.
        </p>

        <h2 className={headingClass}>7. Beschwerderecht bei der Aufsichtsbehörde</h2>
        <p className={textClass}>
          Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig ist der{" "}
          <a
            href="https://www.baden-wuerttemberg.datenschutz.de/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Landesbeauftragte für den Datenschutz Baden-Württemberg
          </a>
          .
        </p>

        <h2 className={headingClass}>8. Aktualität</h2>
        <p className={textClass}>
          Diese Datenschutzerklärung wird bei Bedarf angepasst, um sie an geänderte rechtliche Anforderungen oder
          Änderungen der Webseite anzupassen. Das Impressum finden Sie{" "}
          <Link href="/impressum" className={linkClass}>
            hier
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
