// Run after `npm run build`: npm test
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { after, before, test } from 'node:test';

const base = 'http://127.0.0.1:3117';
let server;

before(async () => {
  // Same command as app-config.json.
  server = spawn(process.execPath, ['.next/standalone/server.js'], {
    env: { ...process.env, PORT: '3117', HOSTNAME: '127.0.0.1' },
    stdio: 'inherit',
  });
  for (let i = 0; i < 60; i++) {
    if (await fetch(base).then((r) => r.ok, () => false)) return;
    await new Promise((done) => setTimeout(done, 500));
  }
  throw new Error('server did not start');
});
after(() => server.kill());

test('home page renders the three worlds', async () => {
  const html = await (await fetch(base)).text();
  assert.match(html, /<title>EduNova/);
  for (const world of ['PULSE', 'FLUX', 'MOTION']) assert.ok(html.includes(world), world);
});

test('scripts and styles are served', async () => {
  const html = await (await fetch(base)).text();
  const assets = new Set(html.match(/\/_next\/static\/[^"\\]+?\.(?:css|js)/g));
  assert.ok(assets.size > 0);
  for (const url of assets) assert.equal((await fetch(base + url)).status, 200, url);
});

test('unknown routes return 404', async () => {
  assert.equal((await fetch(`${base}/no-such-page`)).status, 404);
});

const sources = readdirSync('src', { recursive: true })
  .filter((file) => /\.tsx?$/.test(file))
  .map((file) => readFileSync(`src/${file}`, 'utf8'))
  .join('\n');

test('every referenced media file exists', () => {
  const media = new Set(sources.match(/\/media\/[\w/-]+\.\w+/g));
  assert.ok(media.size > 0);
  for (const file of media) assert.ok(existsSync(`public${file}`), file);
});

test('every quiz answer points at a real option', () => {
  const quizzes = [...sources.matchAll(/options: (\[[^\]]*\]),\s*correctAnswer: (\d+)/g)];
  assert.equal(quizzes.length, sources.match(/correctAnswer: \d/g).length);
  for (const [, options, answer] of quizzes) {
    const count = Function(`return ${options}`)().length;
    assert.ok(Number(answer) < count, options);
  }
});
