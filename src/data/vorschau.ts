// Bilder nach Namen finden.
// 1. Echte, freigegebene Fotos liegen in src/assets/bilder (kommen ins Repo, werden veröffentlicht).
// 2. Vorschaufotos aus Chris' Programm PDF liegen in src/assets/vorschau. Nur für den Entwurf auf deinem PC,
//    der Ordner steht in .gitignore. Fehlt er oder ist site.entwurf false, erscheinen Platzhalter.
import { site } from './site';

const echte = import.meta.glob<{ default: ImageMetadata }>('../assets/bilder/*.jpg', { eager: true });
const vorschauen = import.meta.glob<{ default: ImageMetadata }>('../assets/vorschau/*.jpg', { eager: true });

export function echtesBild(name?: string): ImageMetadata | undefined {
	if (!name) return undefined;
	return echte[`../assets/bilder/${name}.jpg`]?.default;
}

export function vorschau(name?: string): ImageMetadata | undefined {
	if (!name || !site.entwurf) return undefined;
	return vorschauen[`../assets/vorschau/${name}.jpg`]?.default;
}
