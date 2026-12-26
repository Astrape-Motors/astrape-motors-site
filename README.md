# Astrapē Motors — deployable site (`/site/`)

The compiled marketing site for `astrapemotors.com` runs on Cloudflare Pages project `astrape-motors-git` from `main`. See the release notes below before rebuilding.

## Architecture — lean + clean URLs
Pages are **lean**: each is just its own markup (8–40 KB) that links the **shared** design
system from `/ds/`, instead of inlining a ~450 KB copy of the bundle + fonts into every page.

```
site/
  index.html              → /                     (homepage)
  about/index.html        → /about/
  capabilities/index.html → /capabilities/
  systems-engineering/    → /systems-engineering/  (the "Process" nav target)
  engagements/index.html  → /engagements/          (ways to work with us)
  integration/ controls/ electrification/ automation/ rnd/   (services)
  automotive/ marine/ industrial/ agricultural/ energy/ government/  (6 sectors)
  bench/
  404.html                (self-contained)
  ds/                     ← SHARED, cached across every page
    support.js   (DC runtime)
    _bundle.js   (component bundle — copy of _ds_bundle.js, marker stripped; the underscore
                  name keeps the design-system compiler from re-ingesting it — see step 1)
    styles.css   (+ tokens/ + patterns/ — the one stylesheet, @imports the rest)
  favicon.svg  og-image.png  assets/
```

**Clean URLs:** every page is `<slug>/index.html`, served at `/<slug>/`. Internal nav links
use clean paths (`/about/`, `/bench/`, `/#sectors`).

**Shared assets are referenced *relatively*** (`ds/…` from the homepage, `../ds/…` from a
`<slug>/` page) — not root-absolute `/ds/…`. Relative survives any mount point and works in
preview; root-absolute would 404 under the preview's `…/serve/site/` prefix. The bundle is
named **`_bundle.js`** and a **`.nojekyll`** file sits at the site root: the underscore name
is what stops the design-system compiler from re-ingesting the bundle (see step 1), and
`.nojekyll` stops GitHub Pages/Jekyll from dropping underscore-prefixed paths. Shared asset
URLs carry a `?v=YYYYMMDD` cache-buster — bump it whenever `ds/` contents change, or browsers
keep serving the previous deploy's runtime against the new pages.

Each page carries its own `<title>`, description, canonical, Open Graph + Twitter card,
theme-color and favicon in static `<head>` (crawler/OG facing — no JS needed). Fonts load from
Google Fonts CDN (via `ds/styles.css`).

## Page content
The six **sector pages** are generated from the one `templates/industry-page/` master by
substituting each market's name / label / lede / intro / focus / specs. Per-sector copy is the
single source of truth in `templates/industry-page/industries.data.js` (Automotive is the
master's own content).

**Placeholders never ship.** Any element marked `data-placeholder` in a template (e.g. the
homepage `#testimonials` block with demo quotes) is stripped from the built site but kept in
the template as a design reference — re-add real content there and it flows through on the next
build. The About bench panel shows the four disciplines on call (real content), not headshot
placeholders.

## How it's built (to regenerate)
These are **generated artifacts — never hand-edit them.** Rebuild from the templates:
1. Copy the shared design system into `site/ds/`: `support.js`, `styles.css`, `tokens.css`, `tokens/`,
   `patterns/`, and `components/bundle.js` → **renamed `_bundle.js`** (keep a leading underscore).
   - **CRITICAL — the compiler ingests any non-underscore `.js` in the project as a source
     file.** A deployed copy named `bundle.js` (even markerless) gets swallowed into the next
     `_ds_bundle.js` compile, nesting a stale copy of every component inside the fresh one —
     the stale definitions can shadow the fresh ones at runtime (this once shipped a broken
     `Marquee`). Underscore-prefixed names are ignored by the compiler, and the site's
     `.nojekyll` makes them servable on GitHub Pages.
   - Still **strip the leading `/* @ds-bundle: … */` marker comment** when copying —
     markerless + underscored, the copy is fully inert.
   - If a previous compile already ingested a bundle copy, excise the `// site/ds/bundle.js`
     block from the output when copying, and confirm `function Marquee` appears exactly once
     in `_bundle.js`.
2. For each template, in the page markup: swap `./support.js` → relative
   `ds/support.js?v=YYYYMMDD` (`../ds/…` for `<slug>/` pages), and replace the helmet's
   `./ds-base.js` line with a static `<link rel="stylesheet" href="…ds/styles.css?v=YYYYMMDD">`
   + `<script src="…ds/_bundle.js?v=YYYYMMDD">`.
3. Strip the `<template id="__bundler_thumbnail">` and any `data-placeholder` element.
4. Rewrite cross-page links (`../<slug>/<File>.dc.html` → clean `/<slug>/`, home → `/`,
   flat `automotive.html` → `/automotive/`).
5. Inject the per-page `<head>` block (title/description/canonical/OG/Twitter/favicon).
6. Sectors: substitute each `industries.data.js` entry into the industry master. Keep the `#indProduct` section (E4, compact) only for entries with a `product` — marine and government — setting the ProductFeature `eyebrow` from `product.eyebrow`; drop it from the others.
7. E4 subsite → `/site-e4/` (its own deploy root for e4.astrapemotors.com, with its own `ds/`, `CNAME`, `.nojekyll`, sitemap): `e4-home` → `/`, `e4-studies` → `/studies/`, `e4-early-access` → `/early-access/`; one `/<key>/` page per `e4-audiences.data.js` entry from the `e4-audience` master (ids `audLabel` / `audTitle` / `audLede` / `audS0..3` / `audKeep`), and one `/studies/<key>/` page per `e4-studies.data.js` entry from the `e4-study` master (ids `st*`). The nav marks the current section with `aria-current`.
8. Designer subsite → `/site-designer/` (its own deploy root for designer.astrapemotors.com, with its own `ds/`, `.nojekyll`, sitemap): `designer-home` → `/`, `designer-evidence` → `/evidence/`, `designer-investigator` → `/investigator/`, `designer-early-access` → `/early-access/`. Same head-block and link rewriting as the E4 subsite; the nav marks the current section with `aria-current`.
9. Eurybia family site → `/site-eurybia/` (its own deploy root for eurybia.astrapemotors.com, with its own `ds/`, `.nojekyll`, sitemap): `eurybia-home` → `/`, one `/<key>/` page per `eurybia-handoffs.data.js` entry from the `eurybia-handoff` master (ids `ho*`). In the E4 and Designer builds, rewrite `../eurybia-home/EurybiaHome.dc.html` (and its `#meet`) to `https://eurybia.astrapemotors.com/`. Rewrite `#pose-sweep` before `#pose`.
10. Structured data: on each site's home page (`site/`, `site-eurybia/`, `site-e4/`, `site-designer/`) add one `application/ld+json` block before `</head>` — an `Organization` with `@id` `https://astrapemotors.com/#org`, `name` "Astrapē Motors" and `alternateName` ["Astrape Motors", "Astrapē"], plus a `WebSite` for that site whose `publisher` points at the organization's `@id`. Search and AI systems then read one brand name, accented or not, and tie the product sites to the firm.
11. `llms.txt` at each site root: a markdown map for AI readers. An H1 with the site's name, a one-paragraph `>` summary, a "Pages" list (each page's own `<title>` and meta description, in sitemap order) and a "Related sites" list linking the other three sites and their `llms.txt`.
12. **Last: bake the rendered page into the static HTML.** Most AI crawlers, link previews and quick fetchers don't run JavaScript, and without it a template page shows only its static text: the homepage read as 579 words with no Eurybia, no sector names, no process stages and no section 04. So render every page in headless Chrome (1280 wide, reduced motion), take `#dc-root`'s markup, drop the `data-dc-tpl` attributes, and put it in `<div id="dc-prerender">…</div><!--/dc-prerender-->` just before the template. The template itself becomes `<x-dc hidden>` inside `<template id="dc-src">`, followed by a one-line `#dc-src-unwrap` script that puts it back into the document during parsing, before the runtime looks for it (the helmet's bundle and scripts still run then). No reader treats `<template>` as page text, so each page has one H1, not the baked one plus the template's. Copy the helmet's stylesheet `<link>` and `<style>` rules into `<head>` (marked `data-dc-helmet-copy`) so the baked copy keeps its full and responsive styling without JavaScript. Before `</body>` add the small `#dc-prerender-swap` script. It keeps `#dc-root` hidden on top of the baked copy until the live render holds about as much text (or 6 s pass), then removes the baked copy and restores the scroll position, all before the next paint. The baked markup must contain no `<x-dc`, `</x-dc>` or `</script` (the runtime finds its template by the first `<x-dc` and the last `</x-dc>`). Check: each page's text with scripts and `<template>` stripped matches the live render's text and has exactly one `<h1>`; with JavaScript on, the page ends with no `#dc-prerender` and no duplicate ids; and with JavaScript off it looks identical to the live page, on desktop and phone. Bonus: if React's CDN fails, visitors still get the full page.

## E4 product screenshots
The E4 pages show real interface captures from `assets/e4/` in the design system (source PNGs and captions from the E4 screenshot brief). Each capture ships as the lossless original plus `-1400` and `-800` WebPs; pages use explicit width and height, lazy loading, and high priority only for each page's first showcase. Placement and captions live in one place (`e4media.py` in the build tools): the home showcase (01 with a Plan/Profile switch to 20, and 21 on phones), the three "one engine" cards (19, the Agent view 26, 11), the "What it covers" explorer (08, 05, 03, 10, 12, 07), study previews (22, 16, 17), and per-audience and per-study slots (Firms & agents leads with the product's own Engineer / Agent / JSON-RPC views, 25–27, then 28, 11 and 13; `<!--slot:name-->` in the masters, filled by the site build). Click any capture for the full-resolution original (arrow keys, Escape, actual pixels, pinch zoom on phones). Captions keep synthetic signals, model predictions, teaching data and simulations distinct from tank measurements and installed hardware; the waterjet panels imply no supplier. On x-imports pass the capture as `file`, never `src` (the runtime treats `src` as a module to load). For AI readers, the E4 home page's `SoftwareApplication` JSON-LD lists ten captures as `screenshot` ImageObjects, `llms.txt` has a "Screenshots" section with every capture, its label and caption, and E4's share card is `og-e4.jpg` (the workbench capture on the site background, 1200×630).

## E4 Blocksworld page
`/blocksworld/` (template `e4-blocksworld`, in the E4 nav after Studies) shows E4's spatial study with captures 29–52 from the Planner, Blocksworld, Access, Fit and Righting packs: loading and righting, equipment fit (forward vs overhead service switch), continuous travel (as drawn vs reversed route switch, narrow hatch, turning corner), the route planner (found route, no route vs quarter turn switch, internal turn), and the MCP / `eurybia run blocksworld` interface with exit codes, plus a "what a pass does not cover" note. Section 05 is a short teaser for the lifts page. `/blocksworld/lifts/` (template `e4-lifts`, nav highlights Blocksworld) holds lifting and rigging (53–58), suspended motion (59–64) lifting in waves and wind (65–69, from the Seaway pack) and the coupled vessel, crane and load simulation (70–75, from the Coupled pack, including case 11 marked unknown outside the linear immersion range), with tall captures shown as detail crops that open the full capture, plus its own limits note. Section 06 adds captures 45–52 of the main_hull v002 reference hull, intentionally shared with Designer: planner case 08 withholding a route for missing geometry, the day-tank fit (original, raised, trial gaps), righting with the original and raised tank, and removal at 15 mm vs 10 mm allowances. Every one is labelled a reference-hull example, not vessel certification. Sections come from `bw_sections()` in `e4media.py`; the home explorer's seventh tab and the Naval architects and Firms & agents pages link to it.

## Social share card
`og-image.png` (1200×630, `twitter:card = summary_large_image`) and `favicon.svg` are the
bolt-over-hero-gradient mark — regenerate `og-image.png` from `assets/og-card.html`. The
`og:image` / `og:url` / canonical URLs are absolute to `astrapemotors.com`; on a staging
domain, swap the host or previews won't resolve.

## December 26, 2026 release

The December release adds the Omphalos operator console at `/rnd/#operator` and the Eris and Pandora test rack concepts at `/automation/#test-racks`. Preserve their concept labels. The marine, government and home pages connect the work to Eurybia.

The December 26 design system export predates parts of this release. Merge the current `#dc-src` templates and assets into the source project before regenerating the site. Check the rendered `#dc-prerender` copies with scripts disabled, then verify the live controls, sitemap and `llms.txt`.
