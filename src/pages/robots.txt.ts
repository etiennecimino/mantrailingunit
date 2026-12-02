// Regeln für Suchmaschinen. Im Entwurf darf niemand die Seite durchsuchen,
// danach alle, mit Hinweis auf die Sitemap (sobald die Domain in astro.config.mjs steht).
import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = ({ site: domain }) => {
	const zeilen = ['User-agent: *', site.entwurf ? 'Disallow: /' : 'Allow: /'];
	if (!site.entwurf) zeilen.push('Disallow: /admin/'); // Redaktionssystem
	if (domain && !site.entwurf) zeilen.push('', `Sitemap: ${new URL('/sitemap.xml', domain).href}`);
	return new Response(zeilen.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
