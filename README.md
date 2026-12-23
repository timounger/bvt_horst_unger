# BVT Horst Unger - Website

Website von **BVT Büro für Bau- und Vermessungstechnik - Horst Unger** (Nachfolger von
<https://www.bvt-unger.de/>), gehostet auf GitHub Pages.

## Struktur

```text
bvt_horst_unger/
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

- Ziel-Domain: <https://www.bvt-unger.de/> (nach Umstellung der DNS, siehe unten)
- GitHub Pages (Vorschau): <https://timounger.github.io/bvt_horst_unger/>

Jeder Push auf `working` baut die Seite und veröffentlicht sie über GitHub Pages
(Workflow `.github/workflows/github-ci.yml`). Der Unterordner `/bvt_horst_unger` wird
dabei automatisch berücksichtigt; sobald eine eigene Domain eingetragen ist, baut die
Seite von selbst ohne Unterordner.

**Einmalig in GitHub einrichten:**

1. **Settings → Pages → Build and deployment → Source:** „GitHub Actions" wählen.
2. **Settings → Environments → github-pages → Deployment branches and tags:**
   Regel für den Zweig `working` hinzufügen (sonst wird das Deploy mit „The deployment
   was rejected or didn't satisfy other protection rules" abgelehnt).

## Domain von Wix auf GitHub Pages umstellen

Die Domain `bvt-unger.de` ist bei Wix registriert und zeigt dort aktuell auf die alte
Wix-Seite. Die Domain kann bei Wix bleiben; umgestellt wird nur, **wohin sie zeigt**
(DNS-Einträge). Gehostet wird die Seite weiter kostenlos auf GitHub Pages.

> **Warum nicht direkt bei Wix bzw. Wix Studio hosten?** Wix und Wix Studio hosten nur
> Seiten, die im Wix-Editor gebaut sind. Eine eigene, fertig gebaute Website (wie diese
> Next.js-Seite) lässt sich dort nicht hochladen. Deshalb: Domain bei Wix lassen, Seite
> bei GitHub Pages.

**Kosten:** GitHub Pages ist kostenlos. Bei Wix fällt danach nur noch die
Domain-Verlängerung an (bei `.de` etwa 15-25 € im Jahr); das Wix-Website-Paket wird
nicht mehr gebraucht. Website-Paket und Domain sind bei Wix **getrennte Abos**.

### Schritt 1: Domain bei GitHub eintragen

Zuerst bei GitHub, damit niemand sonst die Domain bei GitHub Pages belegen kann:

1. Repository → **Settings → Pages → Custom domain**: `www.bvt-unger.de` eintragen,
   **Save**.
2. Noch **nicht** „Enforce HTTPS" anhaken (geht erst nach Schritt 3).

### Schritt 2: DNS-Einträge bei Wix ändern

1. Bei Wix anmelden → **Domains** → bei `bvt-unger.de` auf **⋯** →
   **DNS-Einträge verwalten**.
2. Die vorhandenen Wix-Einträge für `www` (CNAME) und für die Domain ohne `www`
   (A-Einträge, Host `@`) durch diese ersetzen:

   | Typ   | Host / Name | Wert                  |
   | ----- | ----------- | --------------------- |
   | CNAME | `www`       | `timounger.github.io` |
   | A     | `@`         | `185.199.108.153`     |
   | A     | `@`         | `185.199.109.153`     |
   | A     | `@`         | `185.199.110.153`     |
   | A     | `@`         | `185.199.111.153`     |

   Die vier A-Einträge sorgen dafür, dass auch `bvt-unger.de` ohne `www` funktioniert;
   GitHub leitet dann auf `www.bvt-unger.de` weiter.

3. Andere Einträge (z. B. TXT- oder MX-Einträge) **nicht** löschen. E-Mail läuft
   aktuell über GMX und ist von der Umstellung nicht betroffen.
4. Speichern.

Die GitHub-Adressen bitte vor dem Eintragen mit der offiziellen Anleitung abgleichen:
<https://docs.github.com/de/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>

### Schritt 3: Warten, prüfen, HTTPS einschalten

1. Die Umstellung braucht einige Minuten bis zu 48 Stunden. Stand prüfen:
   <https://www.whatsmydns.net/#CNAME/www.bvt-unger.de> (soll `timounger.github.io`
   zeigen).
2. Bei GitHub unter **Settings → Pages** erscheint ein grüner Haken („DNS check
   successful"). Dann **Enforce HTTPS** anhaken. Das Zertifikat stellt GitHub kostenlos
   aus; auch das kann etwas dauern.
3. Unter **Actions** den letzten Lauf mit **Re-run all jobs** neu starten (oder neu auf
   `working` pushen). Ab jetzt baut die Seite ohne Unterordner für
   `https://www.bvt-unger.de/`.
4. Seite im Browser öffnen und prüfen (Startseite, Zur Person, Impressum, Bilder).

### Schritt 4: Wix aufräumen

- **Erst wenn die neue Seite unter `www.bvt-unger.de` läuft**, beim Wix-Website-Paket die
  automatische Verlängerung abschalten (Wix-Konto → Premium-Abonnements). Das Paket
  läuft bis zum Ende der bezahlten Zeit weiter. Wix bucht die Verlängerung bis zu
  3 Wochen vor Ablauf ab, also rechtzeitig vorher abschalten.
- Die **Domain-Verlängerung eingeschaltet lassen**, sonst ist die Domain weg.
- Am besten umstellen, solange das Website-Paket noch läuft. Ob sich die DNS-Einträge
  ohne aktives Website-Paket noch bearbeiten lassen, ist nicht sicher; einmal
  eingetragen, bleiben sie bestehen.

### Zurück, falls etwas schiefgeht

Bei Wix unter **DNS-Einträge verwalten** die Einträge auf die Wix-Standardwerte
zurücksetzen (Wix-Hilfe: „Den A-Eintrag und CNAME-Eintrag zurücksetzen"). Dann zeigt die
Domain wieder auf die alte Wix-Seite, solange das Wix-Paket noch aktiv ist.

### Nach dem Umzug

- Google Search Console (<https://search.google.com/search-console>): Domain anmelden
  und `https://www.bvt-unger.de/sitemap.xml` einreichen.
- Google-Unternehmensprofil prüfen: Website-Link `https://www.bvt-unger.de/`, Adresse
  und Telefon genau wie auf der Seite.

## Statistiken (GoatCounter)

Datenschutzfreundliche Reichweitenmessung - cookiefrei, ohne IP-Speicherung, kein
Consent-Banner nötig.

**Werte ansehen:**

- Dashboard (Login nötig): <https://bvt_horst_unger.goatcounter.com>
- Direkt auf der Seite (nur für dich): <https://www.bvt-unger.de/?stats> - zeigt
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
stehen in der [Datenschutzerklärung](https://www.bvt-unger.de/datenschutz/).

## Nützliche Tools

### Bilder für Web komprimieren

Format: **WebP** (Qualität ~80, max. 1200-1600 px lange Seite)

- <https://squoosh.app/editor>

### Performance & SEO prüfen

- <https://pagespeed.web.dev/> - Lighthouse-Score (Performance, SEO, A11y)
- <https://search.google.com/test/rich-results> - JSON-LD validieren
- <https://opengraph.xyz/> - Social-Sharing-Preview
- <https://validator.w3.org/> - HTML-Validierung
