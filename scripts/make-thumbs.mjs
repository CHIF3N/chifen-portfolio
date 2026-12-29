/**
 * Makes 480px WebP copies of the photos in public/archive and public/work, for
 * places that show them small (homepage contact sheet, journey photo strips).
 * Existing copies are skipped unless the original is newer.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

let made = 0;
for (const dir of ['archive', 'work']) {
  for (const file of await readdir(join('public', dir), { recursive: true })) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const from = join('public', dir, file);
    const to = join('public', 'thumbs', dir, file.replace(/\.[^.]+$/, '.webp'));
    const [a, b] = await Promise.all([stat(from), stat(to).catch(() => null)]);
    if (b && b.mtimeMs >= a.mtimeMs) continue;
    await mkdir(dirname(to), { recursive: true });
    await sharp(from).rotate().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 72 }).toFile(to);
    made++;
  }
}
console.log(`thumbs: ${made} made`);
