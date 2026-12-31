import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { load } from './load.mjs';

const { products, productImage } = load('src/lib/products.ts');
const manifest = JSON.parse(await readFile(new URL('./fixtures/media.json', import.meta.url), 'utf8'));
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

function verify(entry, bytes) {
  assert.match(entry.slug, /^[a-z]+(?:-[a-z]+)*$/);
  assert.equal(entry.file, entry.slug === 'favicon' ? 'src/app/icon.svg' : 'public/media/' + entry.slug + '.svg');
  assert.ok(['gift', 'leaf', 'package'].includes(entry.icon));
  assert.equal(digest(bytes), entry.sha256);
  const svg = bytes.toString('utf8');
  assert.match(svg, /^<svg\s/);
  assert.doesNotMatch(svg, /<(?:script|foreignObject|image|use)\b|href=|\bon\w+=|url\s*\(/i);
}

test('synthetic provenance accepts matching bytes and rejects changed bytes or unsafe paths', () => {
  const bytes = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><circle r="1"/></svg>');
  const fixture = { slug: 'sample', file: 'public/media/sample.svg', icon: 'leaf', sha256: digest(bytes) };
  verify(fixture, bytes);
  assert.throws(() => verify(fixture, Buffer.from('changed')));
  assert.throws(() => verify({ ...fixture, file: '../sample.svg' }, bytes));
  assert.throws(() => verify({ ...fixture, icon: 'unknown' }, bytes));
});

test('every product has a bundled SVG and there are no extra media files', async () => {
  assert.equal(products.length, 10);
  assert.equal(manifest.length, products.length + 1);
  const files = products.map(p => p.slug + '.svg');
  assert.deepEqual((await readdir('public/media')).sort(), files.sort());
  for (const product of products) {
    const entry = manifest.find(e => e.slug === product.slug);
    assert.equal('public' + productImage(product), entry.file);
  }
  assert.ok(manifest.some(e => e.slug === 'favicon'));
});

test('all graphic cards and favicon match the manifest and pinned Lucide geometry', async () => {
  for (const entry of manifest) {
    const bytes = await readFile(entry.file);
    verify(entry, bytes);
    const source = await readFile('third-party/lucide/0.468.0/icons/' + entry.icon + '.svg', 'utf8');
    const geometry = source.slice(source.indexOf('>') + 1, source.indexOf('</svg>')).trim();
    assert.ok(bytes.toString('utf8').includes(geometry), entry.file);
  }
});

test('relative documentation references resolve within the source directory', async () => {
  for (const name of ['README.md', 'README.en.md', 'README.zh-CN.md', 'ASSET-CREDITS.md', 'THIRD-PARTY-NOTICES.md']) {
    const md = await readFile(name, 'utf8');
    for (const [,link] of md.matchAll(/\]\(([^)]+)\)/g)) {
      if (link.startsWith('https://')) continue;
      assert.match(link, /^[a-zA-Z0-9._/-]+$/);
      assert.ok(!link.startsWith('/') && !link.split('/').includes('..'));
      await readFile(link);
    }
  }
});
