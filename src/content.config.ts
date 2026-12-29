// Hier steht, welche Felder Seiten, Formate und Termine haben.
// Wie ein Formular: Jede Markdown Datei in src/content muss zu diesen Feldern passen,
// sonst bricht Astro beim Start mit einer Fehlermeldung ab und sagt dir, welches Feld fehlt.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { kartenPunkt } from './data/karte';

// Texte der einzelnen Seiten. Der Dateiname ist der Name der Seite (start, mantrailing, ueber-mich ...).
const seiten = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/seiten' }),
	schema: ({ image }) => z.object({
		titel: z.string(), // große Überschrift
		markierung: z.string().optional(), // Teil hinter dem Titel, gelb hinterlegt (wie 2.0 im Magazin)
		rubrik: z.string().optional(), // kleine graue Zeile über der Überschrift
		oben: z.string().optional(), // Zeile in Großbuchstaben unter der Überschrift
		einleitung: z.string().optional(),
		kurz: z.string().optional(), // Kurztext, den die Startseite für ihren Abschnitt benutzt
		beschreibung: z.string(), // Text für Google, ein bis zwei Sätze
		termineLeer: z.string().optional(),
		formularTitel: z.string().optional(),
		formularText: z.string().optional(),
		// Nur Mantrailing: individuelle Buchungen für Gruppen, Vereine und Hundeschulen
		individuellTitel: z.string().optional(),
		individuellRubrik: z.string().optional(),
		individuellText: z.string().optional(),
		// Nur Startseite: kurzer Text zur Geschichte mit Link auf /geschichte
		geschichteTitel: z.string().optional(),
		geschichteText: z.string().optional(),
		// Kasten unter der Geschichte, zum Beispiel „Warum eigentlich Schwarz-Gelb?“ (Absätze mit Leerzeile)
		stand: z.string().optional(), // AGB: Stand der Fassung
		exkursTitel: z.string().optional(),
		exkursText: z.string().optional(),
		// Nur Startseite: wechselnde Wörter im Kopf, zum Beispiel „Mantrailing für Einsteiger“
		wechselVorne: z.string().optional(),
		// Jedes Wort mit optionaler Wörterbuch Erklärung (aus Chris' Folien). Ein reines Wort ohne Erklärung geht auch.
		wechsel: z
			.array(
				z.union([
					z.string(),
					z.object({
						wort: z.string(),
						silben: z.string().optional(), // zum Beispiel Neu·gier
						art: z.string().optional(), // zum Beispiel Substantiv, Femininum, die
						erklaerung: z.string().optional(),
					}),
				]),
			)
			.optional(),
		// Nur Startseite: Zahlen, die beim Scrollen hochzählen. Ohne wert erscheint im Entwurf ein Platzhalter.
		zahlenTitel: z.string().optional(),
		zahlenHinweis: z.string().optional(), // kleine Fußnote unter den Zahlen
		zahlen: z
			.array(z.object({ wert: z.number().optional(), zusatz: z.string().optional(), text: z.string() }))
			.optional(),
		// Nur Startseite: Fotogalerie „Momente“. Bis Chris seine Fotos aussucht, zeigt der Entwurf Platzhalter.
		galerieTitel: z.string().optional(),
		galerie: z.array(z.object({ bild: image(), alt: z.string() })).optional(),
		// Nur Startseite: Stimmen von Teilnehmern. Nur echte Texte mit Einverständnis der Verfasser.
		stimmenTitel: z.string().optional(),
		googleBewertung: z.string().url().optional(), // Link zu den Google Rezensionen, Knopf unter den Stimmen
		googleBewertungText: z.string().optional(),
		stimmen: z.array(z.object({ text: z.string(), langtext: z.string().optional(), name: z.string().optional(), rolle: z.string().optional(), bild: image().optional() })).optional(), // langtext: ganze Stimme, wenn text gekürzt ist
		// Nur Jahresprogramme (Mentoring seit 29.11.2026, Trail Pass seit 01.12.2026): eigene Seite mit Kasten wie bei den Formaten, Textabschnitten und Modulterminen.
		// Absätze in den Texten mit Leerzeile trennen, Zeilen mit „- “ am Anfang werden zur Liste.
		bildAlt: z.string().optional(),
		// Startseite: Magazin zum Herunterladen (Datei in public/downloads, seit 01.12.2026)
		programmPdf: z.string().optional(),
		programmPdfText: z.string().optional(),
		kurzOben: z.string().optional(), // kleine Zeile über dem Titel in der Liste auf Start und Mantrailing Seite
		fakten: z
			.object({
				dauer: z.string().optional(),
				preis: z.string().optional(),
				gruppe: z.string().optional(),
				ort: z.string().optional(),
				voraussetzungen: z.string().optional(),
				inklusive: z.string().optional(),
			})
			.optional(),
		abschnitte: z.array(z.object({ titel: z.string(), text: z.string() })).optional(),
		termineTitel: z.string().optional(),
		module: z.array(z.object({ titel: z.string(), von: z.coerce.date(), bis: z.coerce.date().optional(), ort: z.string().optional(), gruppe: z.string().optional() })).optional(),
		abschluss: z.array(z.object({ titel: z.string(), text: z.string() })).optional(),
		knopf: z.string().optional(),
		knopfKurz: z.string().optional(), // kurzer Knopf oben neben dem Kasten
		buchungLink: z.string().url().optional(),
		// Hundenahrung: Knopf zum Futterrechner (Beta, seit 29.12.2026)
		futterrechner: z.boolean().optional(),
		futterrechnerTitel: z.string().optional(),
		futterrechnerText: z.string().optional(), // kurze Zeile unter dem Titel, z. B. „Tagesration ermitteln“
		downloads: z.array(z.object({ datei: z.string(), text: z.string() })).optional(), // PDFs auf den Programmseiten (Ausschreibung, Leistungen)
	}),
});

// Die fünf Formate. Der Dateiname ist gleichzeitig der Sprunglink, zum Beispiel /mantrailing#first-trail
const formate = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/formate' }),
	schema: ({ image }) =>
		z.object({
			titel: z.string(),
			edition: z.string(),
			reihenfolge: z.number(),
			neu: z.boolean().default(false),
			kurz: z.string(),
			oben: z.string(),
			untertitel: z.string().optional(),
			bild: image().optional(), // Foto, zum Beispiel ../../assets/bilder/workshops.jpg
			knopf: z.string().optional(), // Text auf dem Anfrage Knopf, sonst „<Titel> anfragen“
			bildAlt: z.string().default(''), // Bildbeschreibung für Blinde und Google
			bildFormat: z.enum(['quer', 'hoch', 'panorama']).default('quer'), // quer 3:2, hoch 4:5, panorama 21:9
			// Leere Felder erscheinen im Entwurf als Platzhalter und sind live unsichtbar.
			fakten: z.object({
				dauer: z.string().default(''),
				preis: z.string().default(''),
				gruppe: z.string().default(''),
				ort: z.string().default(''),
				voraussetzungen: z.string().default(''),
				inklusive: z.string().default(''),
			}),
			downloads: z.array(z.object({ datei: z.string(), text: z.string() })).optional(), // Infoblätter als PDF
		}),
});

// Termine. Pro Termin eine Datei, zum Beispiel 2027-05-workshop-hamburg.md
const termine = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/content/termine' }),
	schema: z.object({
		format: reference('formate'), // first-trail, trail-check, workshops, short-trips oder travel-journey
		ort: z.string(),
		teams: z.number().int().positive().optional(), // Anzahl Plätze (Mensch-Hund-Teams)
		preis: z.string().optional(), // zum Beispiel '799 € pro Team'
		zeit: z.string().optional(), // Uhrzeit, zum Beispiel '10 bis 17 Uhr'
		besonderheit: z.string().optional(), // was diesen Termin ausmacht, steht in der Liste (zum Beispiel „Mit Wandertag“)
		inklusive: z.array(z.string()).optional(), // aufklappbar „Was ist dabei?“
		von: z.coerce.date(),
		bis: z.coerce.date().optional(),
		plaetze: z.enum(['frei', 'wenige', 'ausgebucht']).default('frei'),
		hinweis: z.string().optional(),
		// Punkt auf der Tourkarte (die Karte selbst kommt nach dem Livegang). Optional.
		// Format wie im Redaktionssystem: '{"type":"Point","coordinates":[Längengrad,Breitengrad]}'
		karte: z
			.string()
			.optional()
			.refine((w) => w === undefined || kartenPunkt(w) !== undefined, {
				message: 'Kartenpunkt ungültig. Beispiel: \'{"type":"Point","coordinates":[8.5683,54.6929]}\' (erst Längengrad, dann Breitengrad)',
			}),
		beispiel: z.boolean().default(false), // Beispiele erscheinen nur im Entwurf
	}),
});

export const collections = { seiten, formate, termine };
