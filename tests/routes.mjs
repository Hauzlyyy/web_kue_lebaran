import assert from 'node:assert/strict';
import { load } from './load.mjs';

const { products, productImage } = load('src/lib/products.ts');

export async function auditRoutes({ origin, send, evaluate, go, record }) {
  const pages = new Set(['/', '/demo', ...['products','cart','wishlist','checkout','result',
    'history','admin','login','register'].map(p => '/demo/' + p),
    ...products.map(p => '/demo/products/' + p.slug)]);
  const links = new Set();
  const assets = new Set(products.map(productImage));
  await send('Emulation.setDeviceMetricsOverride', {width: 390, height: 844, deviceScaleFactor: 1, mobile: true});
  for (const path of pages) {
    const res = await fetch(origin + path, {redirect:'manual'});
    assert.equal(res.status, 200, path);
    await res.arrayBuffer();
    await go(path);
    const data = await evaluate(`(async () => {
      await Promise.all(Array.from(document.images, async img => {
        img.loading = 'eager';
        await img.decode();
      }));
      const anchors = [...document.links].map(a => new URL(a.href));
      return {
        path: location.pathname,
        urls: anchors.map(a => a.href),
        broken: anchors.filter(a => a.hash && !document.getElementById(a.hash.slice(1))).map(a => a.href),
        images: Array.from(document.images, i => [new URL(i.currentSrc).pathname, i.naturalWidth]),
        overflow: document.documentElement.scrollWidth > innerWidth,
        icon: document.querySelector('link[rel="icon"]')?.href
      };
    })()`);
    assert.equal(data.path, path);
    assert.deepEqual(data.broken, []);
    assert.equal(data.overflow, false, path);
    for (const href of data.urls) {
      const url = new URL(href);
      assert.equal(url.origin, origin);
      assert.ok(pages.has(url.pathname), href);
      links.add(url.pathname);
    }
    for (const [src, width] of data.images) {
      assert.ok(assets.has(src) && width > 0, path + ' ' + src);
    }
    if (path === '/demo/products') assert.deepEqual(new Set(data.images.map(([url]) => url)), assets);
    if (path.startsWith('/demo/products/')) assert.equal(data.images[0][0], '/media/' + path.split('/').at(-1) + '.svg');
    const icon = new URL(data.icon);
    assert.equal(icon.origin, origin);
    assert.equal(icon.pathname, '/icon.svg');
  }
  record(pages.size + ' pages, ' + links.size + ' linked paths and local anchors verified');
  for (const asset of [...assets, '/icon.svg']) {
    const res = await fetch(origin + asset, {redirect:'manual'});
    assert.equal(res.status, 200, asset);
    assert.match(res.headers.get('content-type'), /^image\/svg\+xml/);
    assert.match(await res.text(), /<svg\s/);
  }
  record('10 product placeholders and favicon respond with SVG content');
  const redirects = [['products','products'], ['cart','cart'], ['checkout','checkout'], ['login','login'],
    ['register','register'], ['profile','login'], ['admin','admin'], ['orders','history'],
    ...products.map(p => ['products/' + p.slug, 'products/' + p.slug])];
  for (const [source,target] of redirects) {
    const res = await fetch(origin + '/' + source, {redirect:'manual'});
    assert.equal(res.status, 307);
    assert.equal(new URL(res.headers.get('location'), origin).href, origin + '/demo/' + target);
    await res.arrayBuffer();
  }
  record(redirects.length + ' redirects resolve to valid local destinations');
}
