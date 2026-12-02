// Holt die Termine, sortiert sie nach Datum und lässt vergangene weg.
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from './site';

export type Termin = CollectionEntry<'termine'>;

export async function kommendeTermine(formatId?: string): Promise<Termin[]> {
	const heute = new Date();
	heute.setHours(0, 0, 0, 0);

	const alle = await getCollection('termine', (t) => {
		if (t.data.beispiel && !site.entwurf) return false;
		if (formatId && t.data.format.id !== formatId) return false;
		return (t.data.bis ?? t.data.von) >= heute;
	});

	// Der Beispieltermin ist nur Vorlage: Sobald es echte Termine gibt, verschwindet er.
	const echte = alle.filter((t) => !t.data.beispiel);
	return (echte.length > 0 ? echte : alle).sort((a, b) => a.data.von.getTime() - b.data.von.getTime());
}

const tag = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const tagMonat = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'long', timeZone: 'UTC' });

// 13. März 2027, 13. bis 14. März 2027 oder 30. April bis 2. Mai 2027
export function datumText(von: Date, bis?: Date): string {
	if (!bis || bis.getTime() === von.getTime()) return tag.format(von);
	const gleichesJahr = von.getUTCFullYear() === bis.getUTCFullYear();
	if (gleichesJahr && von.getUTCMonth() === bis.getUTCMonth()) return `${von.getUTCDate()}. bis ${tag.format(bis)}`;
	if (gleichesJahr) return `${tagMonat.format(von)} bis ${tag.format(bis)}`;
	return `${tag.format(von)} bis ${tag.format(bis)}`;
}

// Für das kleine Skript, das vergangene Termine auch ohne neuen Build ausblendet
export function isoDatum(d: Date): string {
	return d.toISOString().slice(0, 10);
}

export const plaetzeText = {
	frei: 'Plätze frei',
	wenige: 'Nur noch wenige Plätze',
	ausgebucht: 'Ausgebucht',
} as const;
