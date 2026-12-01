# Keach Studio website

The rebuilt keachstudio.com. It is complete on the build side but not live: every page is marked `noindex` until the launch switch is turned on. **Read `HANDOVER.md` first**: it lists what is built, the steps to launch, and what the studio still has to supply.

## Run it

Requires Node 22.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000.

## Check it

```bash
npm test
```

```bash
npm run e2e
```

`npm test` runs the unit tests. `npm run e2e` builds the site and runs the browser tests (Playwright 1.63 with its Chromium).

## Where things are

| Path | What |
|---|---|
| `docs/2026-12-01-keach-studio-website-design.md` | The approved design for the whole site |
| `HANDOVER.md` | What is built, how to launch, what is still needed |
| `docs/superpowers/plans/2026-12-01-prototype.md` | The plan the first prototype was built from |
| `docs/research/` | Competitor, buyer-group and animation-library research |
| `src/content/` | All copy: buyer pages, disciplines, journal, questions, redirects |
| `src/content/site.ts` | Phone, email, address, team, starting price and the launch switch |
| `src/lib/fronds.ts` | Geometry of the palm burst, redrawn from the logo |
| `src/components/canvas/` | The shared 3D canvas, the palm burst and the pump |
| `src/components/transition/` | The page wipe |

## Before launch

See `HANDOVER.md`.
