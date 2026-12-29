import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Small WebP copy of a photo in public/ if scripts/make-thumbs.mjs made one, otherwise the original. */
export function thumb(src: string): string {
  const small = `/thumbs${src.replace(/\.(jpe?g|png)$/i, '.webp')}`;
  return existsSync(join(process.cwd(), 'public', small)) ? small : src;
}
