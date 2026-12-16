# Website BVT Horst Unger

Statische Next.js-Website für **BVT Büro für Bau- und Vermessungstechnik - Horst Unger**
(Nachfolger von <https://www.bvt-unger.de/>). Deploy auf GitHub Pages, kein Backend.

## Stack

- **Next.js** mit static export (`output: "export"`) → reines HTML+CSS+JS
- **TypeScript** (strict), **Tailwind CSS**, **lucide-react** für Icons
- Hell/Dunkel-Modus über `next-themes`
- Reichweitenmessung optional über GoatCounter (cookiefrei, siehe Repo-README)

## Erste Schritte

```powershell
cd website
npm install
npm run dev
```

Oder per `start.bat` im Repo-Root (Doppelklick). Site läuft auf <http://localhost:3000>.

Production-Build: `npm run build` → fertiger statischer Output in `website/out/`.

## Inhalte ändern

**Alle Stammdaten stehen an einer Stelle:** [lib/site-config.ts](lib/site-config.ts)

- Name, Inhaber, Anschrift, Telefon, Mobil, E-Mail, Steuernummer
- Domain (`SITE_URL`) für Canonical-Links, Sitemap und robots.txt
- Liste der Dienstleistungen (Titel + Beschreibung)
- Kennzahlen im Abschnitt „Erfahrung"

Header, Footer, Startseite, Impressum, Datenschutz und die strukturierten Daten für
Google (JSON-LD) lesen von dort. Der Werdegang steht in
[app/zur-person/page.tsx](app/zur-person/page.tsx).

## Projektstruktur

```text
website/
├── app/                      # Routen + Metadaten
│   ├── layout.tsx            # Root-Layout (Metadaten, Theme, JSON-LD)
│   ├── page.tsx              # Startseite
│   ├── zur-person/           # Werdegang
│   ├── impressum/            # Impressum
│   ├── datenschutz/          # Datenschutzerklärung
│   ├── manifest.ts, robots.ts, sitemap.ts
│   └── not-found.tsx         # 404-Seite
├── components/
│   ├── home/                 # Startseiten-Abschnitte (Hero, Leistungen, Erfahrung, Kontakt)
│   ├── layout/               # Header, Footer, Logo, Hintergrund
│   ├── analytics/            # GoatCounter
│   ├── seo/                  # JSON-LD
│   ├── theme/                # Hell/Dunkel
│   └── util/                 # kleine Helfer
├── lib/                      # Stammdaten + Hilfsfunktionen (mit Tests)
└── public/img/               # Icon (SVG) + Favicon
```

## Deployment

GitHub Actions ([github-ci.yml](../.github/workflows/github-ci.yml)) baut bei jedem Push
auf `working` und deployt nach GitHub Pages. Unter **Settings → Pages → Source** muss
**„GitHub Actions"** ausgewählt sein.

Für die eigene Domain `www.bvt-unger.de`: unter **Settings → Pages → Custom domain**
eintragen und beim Domain-Anbieter den DNS-Eintrag (CNAME auf GitHub Pages) setzen.

## Lokale Tools

- `npm run dev` - Dev-Server
- `npm run format` / `format:check` - Prettier
- `npm run lint` / `lint:fix` - ESLint (inkl. JSDoc-Pflicht)
- `npm run typecheck` - TypeScript prüfen
- `npm run test` - Unit-Tests (Vitest)
- `npm run spell` - Rechtschreibprüfung (DE+EN)
- `npm run knip` - ungenutzte Dateien/Exports/Pakete finden
- `npm run check` - lint + format:check + spell + typecheck + test
- `npm run docs` - API-Doku (TypeDoc)

Code-Konventionen siehe [../docs/coding-rules.md](../docs/coding-rules.md).
