import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// `next build` leaves these out of .next/standalone; without .next/static the
// standalone server returns 404 for every script and stylesheet.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
for (const dir of ['public', path.join('.next', 'static')]) {
  fs.cpSync(path.join(root, dir), path.join(root, '.next', 'standalone', dir), { recursive: true });
}

console.log('Copied public and .next/static into .next/standalone');
