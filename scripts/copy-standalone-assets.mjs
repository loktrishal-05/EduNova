import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const standaloneDir = path.join(rootDir, '.next', 'standalone');
const targetPublicDir = path.join(standaloneDir, 'public');

if (!fs.existsSync(publicDir)) {
  console.log('Public folder does not exist. Skipping asset copy.');
  process.exit(0);
}

if (!fs.existsSync(standaloneDir)) {
  fs.mkdirSync(standaloneDir, { recursive: true });
}

fs.cpSync(publicDir, targetPublicDir, { recursive: true });

console.log('Successfully copied public directory to .next/standalone/public');
