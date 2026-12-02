// @ts-check
import { defineConfig } from 'astro/config';

// Sobald Chris sich für eine Domain entschieden hat, hier eintragen, zum Beispiel 'https://www.chrisboysen.de'
// (mit https://, ohne Schrägstrich am Ende). Erst dann funktionieren:
// die Sitemap für Google, das Vorschaubild beim Teilen auf WhatsApp und Facebook, und der Hinweis in robots.txt.
const domain = undefined;

// https://astro.build/config
export default defineConfig({
	site: domain,
});
