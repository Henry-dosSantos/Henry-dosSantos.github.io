# Portfolio site

Astro static site deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Commands

- `npm run dev`: local preview at http://localhost:4321
- `npm run build`: production build into `dist/`
- `npm run check`: Astro and TypeScript diagnostics. Run before pushing.

## Structure

- `src/site.config.mjs`: identity, links, GPA and resume switches.
- `src/data/profile.ts`: experience, education, skills, side builds.
- `src/content/projects/*.mdx`: one file per project. Generates the home page tile and the project page. `headerImage` sets the image beside the page title and defaults to the cover. Schema in `src/content.config.ts`.
- `src/assets/projects/<id>/`: figures, looked up by file name by `<Figure>`. Missing files render a labeled placeholder. `ASSETS.md` lists what is outstanding.
- `src/components/`: `Figure`, `Callout`, and `Finding` are available in every project file without an import. `PowerChart` (one measured value against heater power) and `RangeChart` (CubeSat temperature ranges) are imported in the page that uses them. Charts are static SVG, one series, one axis, with the numbers also in a table on the page.

## Content rules

- Never invent data, results, metrics, awards, or affiliations. Use a labeled placeholder for anything missing.
- ITherm 2027: nothing beyond problem, constraints, role, approach, and tools until after the Jan 4, 2027 submission and team approval.
- No unpublished METTL lab data, no coursework solutions, no phone number.
- `gpa` in `src/site.config.mjs` is the Georgia Tech GPA, confirmed by Henry in December 2026. Change it only when he confirms a new value. Do not write the value anywhere else in the repository, and do not publish any other GPA.
- Testbed: do not restore the "98 to 105%" energy balance claim. It came from an offset found by assuming the balance closes. It needs a zero-power null test first.
- Direct, technical voice. Keep in-progress work labeled as in progress.

## Conventions

- Styling is plain CSS with custom properties in `src/styles/global.css`. No CSS framework.
- Motion must respect `prefers-reduced-motion`. Page transitions use native cross-document view transitions, not a client router.
- Dependencies are pinned to exact versions at least 7 days old.
