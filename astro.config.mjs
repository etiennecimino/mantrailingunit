// @ts-check
import { defineConfig } from 'astro/config';

// Die Domain der Seite (mit https://, ohne Schrägstrich am Ende). Davon hängen ab:
// die Sitemap für Google, das Vorschaubild beim Teilen auf WhatsApp und Facebook, und der Hinweis in robots.txt.
const domain = 'https://www.mantrailingunit.de';

// https://astro.build/config
export default defineConfig({
	site: domain,
});
