// Holt die Texte einer Seite aus src/content/seiten. Fehlt die Datei, gibt es eine klare Fehlermeldung.
import { getEntry } from 'astro:content';

export async function seite(name: string) {
	const eintrag = await getEntry('seiten', name);
	if (!eintrag) throw new Error(`Die Datei src/content/seiten/${name}.md fehlt.`);
	return eintrag;
}
