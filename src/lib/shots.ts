// Ino Console screenshots, one set per language (demo firm "Harbor & Pine Rewards", fictional data).
// "<name>-tile" is the same screen without the menu, for small cards.
import type {ImageMetadata} from 'astro';
import type {Lang} from '../i18n';

const files = import.meta.glob<{default: ImageMetadata}>('../assets/console/*/*.jpg', {eager: true});

export function consoleShot(lang: Lang, name: string): ImageMetadata {
  const file = files[`../assets/console/${lang}/${name}.jpg`];
  if (!file) throw new Error(`No Ino Console screenshot "${name}" for ${lang}`);
  return file.default;
}
