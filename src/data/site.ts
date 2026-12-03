// Einstellungen, die nur du änderst: Entwurf, Name, Kontakt und Rechtliches.
// Die Texte, die Chris später selbst ändern soll, stehen NICHT hier, sondern in src/content
// (Seiten, Formate, Termine). Das Redaktionssystem kann nur diese Markdown Dateien bearbeiten.

export const site = {
	// Auf false setzen, sobald alle Inhalte da sind. Dann verschwinden Entwurfsbanner,
	// Platzhalter, Beispieltermine und die Vorschaufotos aus dem PDF.
	entwurf: false,
	stand: 'Dezember 2026',

	// Aussehen der Seite: 'hell', 'gemischt' (Kopf, Startbereich, Formate und Fuß schwarz) oder 'dunkel' (alles schwarz)
	design: 'dunkel' as 'hell' | 'gemischt' | 'dunkel', // seit 20.11.2026 dunkel für alle (Wunsch von Chris), Besucher können oben auf hell umschalten

	// Wörterbuch unter dem wechselnden Wort auf der Startseite (Idee von Chris, 17.11.2026, kostenlos).
	// Die Erklärungen stehen in src/content/seiten/start.md bei den Worten. Chris hat am 20.11.2026 Variante B gewählt.
	woerterbuch: true,

	// Aus § 7 der AGB: muss vor der Buchung beim Termin stehen, sonst darf Chris nicht absagen.
	mindestTeams: { anzahl: 4, absageTage: 14, formate: ['travel-journey', 'short-trips', 'workshops'] },
	// Nur mit Wörterbuch: Wort und Erklärung füllen allein den ersten Bildschirm (dunkel, Pfeil nach unten),
	// Begrüßung, Text und Foto kommen beim Scrollen. Idee von Chris (schwarzer Bildschirm), 19.11.2026.
	startBuehne: true,

	// Name und Domain legt Chris erst später fest (Mantrailing Unit oder Chris Boysen). Hier nur austauschen.
	name: 'Chris Boysen',
	inhaber: 'Christopher Boysen', // voller Name für Impressum und Datenschutz (so steht er in Chris' AGB Entwurf)
	marke: 'Mantrailing Unit',
	version: '2.0',
	slogan: 'Old Roots. New Routes.',
	rolle: 'Hundetrainer',
	ort: 'Alveslohe',

	// Unterschrift unter seinen Texten. Später am besten durch Chris' echte Unterschrift ersetzen.
	gruss: 'Chris',
	grussZusatz: 'Wir sehen uns auf dem Trail,',

	// Ohne + und ohne Leerzeichen. Bestätigt (Chris schreibt von dieser Nummer).
	whatsapp: '491721803361',

	// Zweites Standbein.
	// Direkter Link zu Chris' Terminbuchung (meetergo) für das Infogespräch. Leer = kein Knopf.
	terminLink: 'https://cal.meetergo.com/chris-boysen/dein-beratungsgesprach',
	partner: 'Reico', // Partnerunternehmen. Die Marke Heimat + Glück darf NICHT auf Bildern zu sehen sein (im Text hat Chris sie selbst genannt).
	// Bildnachweis im Impressum. Nur Fotografen eintragen, deren Fotos wirklich auf der Seite sind.
	bildnachweis: [
		{ name: 'Inken Jaacks', was: 'Mantrailing Fotos' },
		{ name: 'Tim Haltermann', was: 'Fotos von Chris und Clooney in Kappeln', link: 'https://canimago.com' },
		{ name: 'Emily Alterbaum', was: 'Fotos von Woody und Chris auf Messen', link: 'https://chebo-vom-huntetal.de' },
		{ name: 'Claudia Gödke', was: 'Food Fotos auf der Hundenahrung Seite', link: 'https://www.claudiagoedke.com' },
	] as { name: string; was: string; link?: string }[],
	bildnachweisOffen: '',
	shopLink: 'https://reico-vital.com/de/vp/chrisboysen', // Chris' Partnershop

	// Nur eintragen, wenn Chris die Links auf der Seite haben möchte.
	instagram: '',
	facebook: '',

	// Für Kontakt, Impressum und Datenschutz. Alles vor dem Livegang mit Chris bestätigen.
	kontakt: {
		strasse: 'Peterstraße 22',
		plz: '25486',
		ort: 'Alveslohe',
		telefon: '+49 172 1803361', // gleiche Nummer wie WhatsApp
		email: 'kynolizer@gmail.com', // Chris' private Adresse, sein Wunsch. Später evtl. Domain Adresse mit Weiterleitung
	},

	// Chris ist vorsteuerabzugsberechtigt (kein Kleinunternehmer). Preise für Privatkunden müssen deshalb inkl. MwSt. angegeben sein.
	umsatzsteuer: 'Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: DE232346617',

	// Wer Hunde für andere ausbildet oder Halter dabei anleitet, braucht eine Erlaubnis nach § 11 TierSchG.
	// Dann gehört die Behörde ins Impressum. Beispiel:
	// 'Erlaubnis nach § 11 Abs. 1 Satz 1 Nr. 8 Buchst. f TierSchG, erteilt durch: Name und Anschrift der Behörde'
	// Angabe von Chris (05.11.2026). Für die Richtigkeit ist Chris als Betreiber verantwortlich.
	erlaubnis: 'Erlaubnis nach § 11 Abs. 1 Satz 1 Nr. 8 Buchst. f Tierschutzgesetz, erteilt durch das Amt Auenland Südholstein.',

	// Zuständig ist das Bundesland, in dem Chris seinen Sitz hat. Hier Schleswig-Holstein.
	aufsicht: 'Unabhängiges Landeszentrum für Datenschutz Schleswig-Holstein, Holstenstraße 98, 24103 Kiel',
};

export const whatsappLink = `https://wa.me/${site.whatsapp}`;
