# Web Kue Lebaran — Modern Cookie Shop Demo

[Bahasa Indonesia](README.md) · [English](README.en.md) · [简体中文](README.zh-CN.md)

![Next.js](https://img.shields.io/badge/Next.js-16.4.5-7dd3fc?labelColor=0c4a6e) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-7dd3fc?labelColor=0c4a6e) ![React](https://img.shields.io/badge/React-19.3.0-7dd3fc?labelColor=0c4a6e) ![ESLint](https://img.shields.io/badge/ESLint-9.39.5-7dd3fc?labelColor=0c4a6e) ![License](https://img.shields.io/badge/License-MIT-7dd3fc?labelColor=0c4a6e) ![Status](https://img.shields.io/badge/Status-Portfolio%20demo-7dd3fc?labelColor=0c4a6e)

A responsive cookie shop demo built with Next.js and TypeScript, featuring product catalogs, shopping cart, wishlist, simulated checkout, and local storage.

**Demo Kue** is an Informatics student portfolio project. It models an Indonesian holiday cookie shop, from browsing a collection to reviewing a simulated order.

## Try the shopping flow

Search for **Nastar**, save it to your wishlist, then add two jars to your cart. The subtotal should be **Rp170,000**. Refresh the page to check that the cart persists. Use a fictional alias, confirm the simulation at checkout, and find the new receipt in your history.

| Area | What to try |
| --- | --- |
| Catalog | Browse ten products in three categories, search by name, and sort by name or price. |
| Cart and wishlist | Save favorites, adjust quantities, remove items, and check subtotals in Indonesian rupiah. |
| Account and checkout | Simulate sign-up, sign-in, sign-out, and checkout. Aliases must be 2–40 characters after trimming surrounding whitespace. |
| History and admin | Review the latest eight simulated receipts and explore a read-only dashboard. |
| Accessibility | Try keyboard navigation, the mobile menu, the skip link, and reduced motion. |

## Technology and structure

Next.js App Router handles routing. React and TypeScript power the interface and shopping logic. Responsive CSS adapts the layout. Tests use the Node.js test runner and headless Chrome.

```text
src/app/          Pages, metadata, favicon, and CSS
src/components/   Navigation, catalog, forms, and shopping controls
src/lib/          Product data, validation, subtotals, and localStorage
public/media/     SVG product placeholders
scripts/          Local server launcher
tests/            Unit tests, browser tests, and synthetic fixtures
third-party/      Icon sources and license notices
```

## Installation and development

Use Node.js 22.18 or later, npm, and Git. No environment file, database, or API key is required.

```sh
git clone https://github.com/Hauzlyyy/web_kue_lebaran.git
cd web_kue_lebaran
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser. Keep port 3000 available. Stop the development server with Ctrl+C before building for production.

### Local production build

```sh
npm run build
npm start
```

### Testing

Stop the server before rebuilding. The browser suite starts its own local server with an isolated Chrome or Chromium profile. If browser detection fails, set `CHROME_BIN` to the browser executable.

```sh
npm test
npm run typecheck
npm run lint
npm audit
npm run build
npm run test:browser
```

To test an existing server at `http://localhost:3000`, run `npm start` after building. In a second terminal, run `npm run test:canonical`. The suite checks the Demo Kue response header before opening pages and leaves the server running when it finishes.

Both modes write successful test reports to `.qa/browser-<id>/report.json`. Git ignores the `.qa/` directory.

## Quality assurance

The following checks ran locally on Windows with Node.js 24 and headless Chrome for this demo version.

| Check | Result |
| --- | --- |
| Unit and browser tests | 67/67 and 59/59 passed |
| Type checks, ESLint, production build | Passed, 24/24 pages generated |
| Navigation and media | 21 pages, 18 redirects, ten product SVGs, and the favicon verified |
| Regression tests | Receipt and history scroll position, Back navigation, and alias validation passed |
| Links, assets, console, runtime | 0 broken internal links, missing assets, console errors, or runtime errors |

Emulated viewport widths were 320, 375, 390, 430, 768, 1024, 1365, and 1920 px. Physical devices, Safari, and Firefox were outside the test scope.

## Limitations and privacy

- No real orders, payments, or deliveries occur. Prices, weights, and stock are sample data.
- Account state lives in tab memory. Aliases are never stored or transmitted. Use fictional names.
- The cart, wishlist, and history use the current browser’s `localStorage`. If storage is blocked, data remains in memory only. Resetting demo data requires confirmation.
- The product cards are neutral SVG placeholders. Demo Kue is not affiliated with any store brand.

## License and developer

Original application code is available under the [MIT License](LICENSE). Lucide icons, Feather-derived elements, Next.js, React, React DOM, and other dependencies retain their own licenses. See [asset credits](ASSET-CREDITS.md) and [third-party notices](THIRD-PARTY-NOTICES.md).

**Ega Maulana Arda Saputra** · Informatics student · [GitHub @Hauzlyyy](https://github.com/Hauzlyyy)
