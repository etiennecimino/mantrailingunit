// Sitemap für Google: eine Liste aller Seiten. Danke und 404 fehlen absichtlich.
// Braucht die Domain aus astro.config.mjs. Solange sie fehlt, ist die Liste leer.
// Neue Seite angelegt? Dann hier in die Liste eintragen.
import type { APIRoute } from 'astro';

const seiten = ['/', '/mantrailing/', '/four-seasons/', '/mentoring/', '/ueber-mich/', '/geschichte/', '/hundenahrung/', '/business-chance/', '/kontakt/', '/impressum/', '/datenschutz/', '/agb/'];

export const GET: APIRoute = ({ site: domain }) => {
	const eintraege = domain ? seiten.map((pfad) => `\t<url><loc>${new URL(pfad, domain).href}</loc></url>`).join('\n') : '';

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${eintraege}
</urlset>
`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
