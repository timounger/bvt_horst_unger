# BVT Horst Unger - Website

Website von **BVT Büro für Bau- und Vermessungstechnik - Horst Unger** (Nachfolger von
<https://www.bvt-unger.de/>), gehostet auf GitHub Pages.

## Struktur

```text
bvt_horst_unger.github.io/
├── .github/workflows/   # CI: Build & Deploy nach GitHub Pages
├── website/             # Next.js-Website
├── docs/                # Coding-Regeln & Anleitungen
├── install.bat          # Windows-Doppelklick: Dependencies installieren
├── start.bat            # Windows-Doppelklick: Dev-Server starten
└── README.md            # ← du bist hier
```

Details zur Website: siehe [website/README.md](./website/README.md).
Stammdaten (Adresse, Telefon, Leistungen ...) ändern: [website/lib/site-config.ts](./website/lib/site-config.ts).

## Schnellstart (Windows)

`install.bat` doppelklicken (einmalig), dann `start.bat` - öffnet den Dev-Server
im Browser. Plattformunabhängig: im `website/`-Ordner `npm install` und `npm run dev`.

## Live

- Ziel-Domain: <https://www.bvt-unger.de/> (nach Umstellung der DNS)
- GitHub Pages: <https://bvt_horst_unger.github.io/>

## Statistiken (GoatCounter)

Datenschutzfreundliche Reichweitenmessung - cookiefrei, ohne IP-Speicherung, kein
Consent-Banner nötig.

**Werte ansehen:**

- Dashboard (Login nötig): <https://bvt_horst_unger.goatcounter.com>
- Direkt auf der Seite (nur für dich): <https://bvt_horst_unger.github.io/?stats> - zeigt
  die Gesamt-Aufrufe oben im Header neben dem Logo. Ohne `?stats` ist der Zähler
  unsichtbar (normale Besucher sehen nichts).
- Als JSON abfragen (z. B. für eigene Skripte): <https://bvt_horst_unger.goatcounter.com/counter/TOTAL.json>
  liefert `{"count":"…","count_unique":"…"}` für die gesamte Seite. Für eine einzelne
  Seite den Pfad einsetzen, z. B. `…/counter/zur-person.json`. (Erfordert die unten genannte
  Endpoint-Freigabe.)

**Einrichten (einmalig):**

1. Auf <https://www.goatcounter.com> registrieren und einen Code/Subdomain wählen
   (aktuell: `bvt_horst_unger` → Dashboard `https://bvt_horst_unger.goatcounter.com`).
2. Repo-Variable setzen: **Settings → Secrets and variables → Actions → Reiter
   „Variables"** → `NEXT_PUBLIC_GOATCOUNTER` = `bvt_horst_unger`. Der Wert wird beim Build
   eingebettet - nach einer Änderung neu nach `working` pushen (Deploy baut neu).
3. Für den `?stats`-Zähler in GoatCounter **Settings → „Allow adding visitor counts
   to your website"** aktivieren (schaltet den öffentlichen `counter`-Endpoint frei).

**Was gemessen wird:** Seitenaufrufe, Herkunft (Referrer), Land, Browser/System -
anonym, ohne Cookies.

Ohne gesetzte Variable ist das Tracking aus (z. B. lokal). Hinweise zur Verarbeitung
stehen in der [Datenschutzerklärung](https://bvt_horst_unger.github.io/datenschutz).

## Nützliche Tools

### Bilder für Web komprimieren

Format: **WebP** (Qualität ~80, max. 1200-1600 px lange Seite)

- <https://squoosh.app/editor>

### Performance & SEO prüfen

- <https://pagespeed.web.dev/> - Lighthouse-Score (Performance, SEO, A11y)
- <https://search.google.com/test/rich-results> - JSON-LD validieren
- <https://opengraph.xyz/> - Social-Sharing-Preview
- <https://validator.w3.org/> - HTML-Validierung
