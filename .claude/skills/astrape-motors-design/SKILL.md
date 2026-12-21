---
name: astrape-motors-design
description: Use for any page, component, copy or asset on the Astrapē Motors sites (astrapemotors.com and the Eurybia product sites e4., designer., eurybia.), or anything else that must look like Astrapē. Points to the live Astrapē Motors Design System, which is the single source of truth, and carries the rules that keep these repos correct.
user-invocable: true
---

# Astrapē Motors — design system pointer

**This folder is not the design system.** The live, single source of truth is the
**Astrapē Motors Design System** artifact:
https://claude.ai/artifact/QdWC3EiuGMuc41eWjbcjMr (slug `bf5af43e-2b6d-4e62-bd08-190dabee3c39`).
Read it with the claude-artifacts tools (`list_files`, then `read_file` on `project/README.md`
and whatever you need). Never copy it into a repo again: a copy goes stale. Until 2026-12-20
this folder held a June 2026 snapshot that taught superseded patterns. It is in git history
(installed in 1fda2f1) if you ever need to see what changed.

## What lives where

- **The design system artifact:** brand book (`project/README.md`), `tokens.json`, components
  (`components/src/**`, compiled into `components/bundle.js`), page templates
  (`project/templates/*/*.dc.html`), and the build steps for every site (`project/site/README.md`).
- **This repo** (`Astrape-Motors/astrape-motors-site`, served at astrapemotors.com) is generated
  output: `index.html`, `<slug>/index.html`, `ds/`. Don't hand-edit pages. Change the template
  or component in the design system, rebuild, and commit the build here.
- **Sibling sites**, each its own repo and static root: `e4-site` → e4.astrapemotors.com,
  `designer-site` → designer.astrapemotors.com, `eurybia-site` → eurybia.astrapemotors.com.
  The design system holds their builds as `project/site-e4/`, `project/site-designer/` and
  `project/site-eurybia/`.

## Product structure (copy and links depend on it)

- **Eurybia** is the parent: Astrapē's family of watercraft engineering products, with its own
  site. **E4** (the engineering workbench) and **Eurybia Parametric Designer** are products in it.
  **Investigator** is planned. Always label it planned until it ships.
- On astrapemotors.com, the products appear as the Eurybia family through `ProductFeature`
  (Spine look): homepage section 04, and the `compact` version on Marine and Government & Defense.

## Rules that are easy to break

1. **Write the name in normal case.** In markup, write "Astrapē Motors" and set capitals with
   `text-transform: uppercase`. Never type "ASTRAPĒ": parsers read it as "ASTRA PE", and screen
   readers spell it out.
2. **Keep whitespace between side-by-side items** (menu links, footer links, pills, buttons, a
   mark and its wordmark), or search snippets glue them together. In templates, use a line
   break plus indent or a literal space. The template runtime drops a bare newline. The bundle
   spaces its own flex and grid rows already.
3. **`ds/_bundle.js` keeps its leading underscore**, and `.nojekyll` stays in each site root.
4. **Bump the `?v=YYYYMMDD` cache-buster** on every page whenever anything in `ds/` changes.
5. **Evidence figures come from current sources only.** For example, Designer's mutation numbers
   come from the newest row of its `docs/engineering_mutation_totals.csv`, not the July 2026
   root-level reports.
6. **One gradient per viewport.** Color means discipline. Products take a theme (Spine on the
   firm's pages, Sea on the product sites), never a discipline color.
