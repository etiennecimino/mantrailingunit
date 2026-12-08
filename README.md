# Webseite Chris Boysen (Mantrailing Unit 2.0)

Astro Projekt mit Redaktionssystem (Decap CMS). Domain: www.mantrailingunit.de. Stand: Dezember 2026, kurz vor dem Livegang.

## Starten

```
npm install      (nur beim ersten Mal)
npm run dev      dann http://localhost:4321 öffnen
```

## Wo steht was?

Stell dir die Seite wie ein Magazin vor: Das Layout ist das Papier, die Komponenten sind die Seitenvorlagen, und die Texte liegen getrennt davon in eigenen Dateien.

| Was | Wo | Wer ändert es später |
| --- | --- | --- |
| Entwurf an/aus, Name, Kontakt, WhatsApp, Impressum Angaben | `src/data/site.ts` | du |
| Texte der Seiten (Startseite, Über mich, Kontakt ...) | `src/content/seiten/*.md` | Chris, über das Redaktionssystem |
| Die fünf buchbaren Formate (First Trail bis Travel Journey) | `src/content/formate/*.md` | Chris |
| Termine | `src/content/termine/*.md` | Chris |
| Magazin als PDF | `public/downloads` | Chris (Startseite, Feld „Programm als PDF“) |
| Welche Felder es gibt | `src/content.config.ts` und `public/admin/config.yml` | du |
| Farben und Schriften | `src/layouts/Layout.astro` (oberster Block) | du |

Warum nicht alles in `site.ts`? Weil das Redaktionssystem nur Markdown Dateien bearbeiten kann, keine `.ts` Dateien. Alles, was Chris selbst ändern soll, liegt deshalb in `src/content`.

Wichtig: Ein neues Feld braucht immer **zwei** Einträge, in `src/content.config.ts` (damit Astro es kennt) und in `public/admin/config.yml` (damit Chris es im Redaktionssystem sieht).

## Die acht Wege auf der Mantrailing Seite

01 bis 05 sind die Formate aus `src/content/formate`, 06 „Hol mich zu euch“ steht in `src/content/seiten/mantrailing.md`, 07 und 08 sind kurze Anrisse mit Link auf die eigenen Seiten Trail Pass und Mentoring.

Sprunglinks: `/mantrailing#first-trail`, `#trail-check`, `#workshops`, `#short-trips`, `#travel-journey`, `#individuell`, `#trail-pass`, `#mentoring`.
Eine Anfrage mit vorausgewähltem Format: `/mantrailing?format=workshops#anmeldung`.

## Programmseiten Mentoring und Trail Pass

`/mentoring` und `/trail-pass` nutzen dieselbe Vorlage `src/components/ProgrammSeite.astro`. Die Seiten selbst (`src/pages/mentoring.astro`, `trail-pass.astro`) sind nur eine Zeile (`four-seasons.astro` leitet die alte Adresse weiter, die Texte stehen weiter in `four-seasons.md`). Alle Texte, Module und der Buchungslink stehen in `src/content/seiten/mentoring.md` und `four-seasons.md`.

Regeln für die Textfelder (stehen auch als Hinweis im Redaktionssystem):
* Leerzeile = neuer Absatz
* Zeilen, die mit „- “ anfangen = Liste
* Ein Absatz ganz in `**Sternchen**` = groß und fett (zum Beispiel der Preis)

Termine in mehreren Gruppen (zum Beispiel Trail Pass Nord und Süd): Feld `gruppe` bei jedem Modul, gleiche Gruppe = gemeinsame Liste mit Überschrift. PDFs wie Ausschreibung und Leistungsübersicht (Liste `downloads`, Dateien in `public/downloads`) erscheinen als Downloads unter dem Kasten, über `src/components/PdfLink.astro`. Geht der Buchungslink auf WhatsApp (`https://wa.me/...`), fällt der zweite WhatsApp Knopf unten weg.

Eine dritte Programmseite wäre: Markdown Datei kopieren, eine Seite in `src/pages` mit `<ProgrammSeite id="..." bild="..." />`, Eintrag in `config.yml` mit `fields: *programm`, Seite in `sitemap.xml.ts` ergänzen.

## Kasten mit den Eckdaten

`src/components/Fakten.astro` zeigt Dauer, Preis, Gruppe, Ort, Voraussetzungen und Inklusive. Ein leeres Feld steht im Entwurf als „folgt“ da und verschwindet live. Genutzt bei den Formaten und auf den Programmseiten.

## Magazin als PDF

`src/components/ProgrammDownload.astro` (nutzt `PdfLink.astro`) verlinkt das PDF auf der Startseite (unter der Formatliste) und auf der Mantrailing Seite, mit Dateigröße. Chris tauscht es im Redaktionssystem bei der Startseite aus. Das PDF vorher verkleinern (unter 3 MB), sonst lädt es am Handy lange.

## Termin anlegen

`src/content/termine/beispiel.md` kopieren, umbenennen (zum Beispiel `2027-05-workshop-hamburg.md`), Angaben ändern, Zeile `beispiel: true` löschen. Vergangene Termine verschwinden von selbst. Chris macht das später im Redaktionssystem.

## Entwurf und Vorschaufotos

`entwurf: true` in `site.ts` zeigt das Entwurfsbanner, gestrichelte Platzhalter, den Beispieltermin und setzt noindex. Zum Livegang auf `false`.

Die Fotos in `src/assets/vorschau` stammen aus Chris' Programm PDF und sind **nur für die Vorschau auf deinem PC**. Der Ordner steht in `.gitignore` und kommt nie ins Repo. Echte Fotos liegen in `src/assets/bilder` (ohne Kameradaten, höchstens 2000 px).

## Kartenpunkt für die Tourkarte

Jeder Termin kann ein Feld `karte` haben, zum Beispiel `karte: '{"type":"Point","coordinates":[8.5683,54.6929]}'` (Wyk auf Föhr). Achtung: erst Längengrad, dann Breitengrad, so speichert es das Redaktionssystem. `src/data/karte.ts` dreht es für die Karte richtig herum. Die Karte selbst kommt nach dem Livegang.

## Redaktionssystem (Decap CMS)

Liegt in `public/admin` (`index.html` lädt Decap 3.17.3, `config.yml` beschreibt alle Felder auf Deutsch). Chris kann damit Termine anlegen, Formate, Seitentexte, Stimmen, Zahlen, Galerie, die wechselnden Worte und das PDF ändern und Fotos hochladen. `site.ts` und das Design kann er nicht ändern.

Lokal testen (Änderungen landen direkt in deinen Dateien):

```
npm run dev              erstes Terminal
npx decap-server         zweites Terminal
http://localhost:4321/admin/index.html
```

Login online: **Decap Turbo** (kostenlos für eine Seite und eine Person, Chris braucht kein GitHub Konto). Beim Livegang wird der Abschnitt `backend` in `config.yml` umgestellt, die fertigen Zeilen stehen dort als Kommentar.

Wichtig für Chris: Jedes Speichern ist ein Deploy (15 Credits), im kostenlosen Netlify Tarif (300 Credits) also etwa 20 pro Monat. Änderungen sammeln.

## Öffentliches Repo

Ab dem Livegang ist das Repo öffentlich. Grund: Im kostenlosen Netlify Tarif baut Netlify bei privaten Repos nur Änderungen vom Kontoinhaber. Deine Pushes und Chris' Speichern im Redaktionssystem würden sonst blockiert.

Das heißt:
* Keine Zugangsdaten, Rechnungen, Angebote oder internen Notizen ins Repo.
* Fotos nur ohne Kameradaten und Standort. Was Chris im Redaktionssystem hochlädt, liegt im Original im Repo. Darum Fotos vorher einmal über WhatsApp an sich selbst schicken, das entfernt den Standort.
* `src/assets/vorschau` bleibt in `.gitignore`.

## Wörterbuch unter dem wechselnden Wort

Schalter `woerterbuch` in `site.ts`. Silben, Wortart und Erklärung stehen bei den Worten in `src/content/seiten/start.md`. Ist es an, wechselt das Wort alle 6 statt 2,4 Sekunden, damit man die Erklärung lesen kann. Worte ohne Erklärung zeigen nur das Wort.

## Termine bei Google

`src/components/TermineGoogle.astro` gibt auf der Mantrailing Seite jeden kommenden Termin als Veranstaltung für Google aus (unsichtbar, schema.org Event). Mit Domain kommen Link und Bild dazu. Ob Google sie in der Suche hervorhebt, entscheidet Google.

## Domain, Sitemap und Vorschau beim Teilen

Die Domain steht **an einer Stelle**: `const domain` in `astro.config.mjs` (`'https://www.mantrailingunit.de'`, mit https://, ohne Schrägstrich am Ende). Damit gibt es automatisch:
* `/sitemap.xml` für Google (Liste der Seiten steht in `src/pages/sitemap.xml.ts`, neue Seite dort ergänzen)
* das Vorschaubild `public/teilen.png`, wenn jemand einen Link auf WhatsApp oder Facebook teilt
* den Hinweis auf die Sitemap in `/robots.txt`

Solange `entwurf: true` ist, sperrt `/robots.txt` alle Suchmaschinen aus.

## Formulare (Netlify Forms)

`anmeldung` (Mantrailing Seite), `infogespraech` (Business Chance), `kontakt` (Kontakt). Alle leiten auf `/danke` weiter. Formulare kosten laut Netlify keine Credits (Stand 18.11.2026). In Netlify muss die Formularerkennung einmal eingeschaltet werden (Forms, „Enable form detection“), danach einmal neu deployen und die Mail Benachrichtigung an Chris einrichten.

## Schriften

IBM Plex Serif und IBM Plex Sans wie im Magazin, dazu Mrs Saint Delafield als Ersatz für die Unterschrift. Alle lokal in `public/fonts`, Lizenz SIL OFL.
