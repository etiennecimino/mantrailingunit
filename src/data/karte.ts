// Liest einen Kartenpunkt, so wie ihn das Redaktionssystem (Decap) speichert:
// '{"type":"Point","coordinates":[8.5683,54.6929]}'
// Achtung: In diesem Format steht der Längengrad (lng) VOR dem Breitengrad (lat).
// Die Kartenbibliothek Leaflet will es genau andersherum. Diese Funktion dreht es richtig herum.

export interface Punkt {
	lat: number; // Breitengrad, für Deutschland etwa 47 bis 55
	lng: number; // Längengrad, für Deutschland etwa 6 bis 15
}

export function kartenPunkt(wert?: string): Punkt | undefined {
	if (!wert) return undefined;
	try {
		const geo = JSON.parse(wert);
		const [lng, lat] = geo?.coordinates ?? [];
		const gueltig =
			geo?.type === 'Point' &&
			typeof lat === 'number' &&
			typeof lng === 'number' &&
			Math.abs(lat) <= 90 &&
			Math.abs(lng) <= 180;
		return gueltig ? { lat, lng } : undefined;
	} catch {
		return undefined;
	}
}
