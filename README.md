# Keach Studio website (prototype)

Prototype of the rebuilt keachstudio.com: homepage hero, four buyer pages, the page-wipe transition and one studio demonstration (an exploded 3D pump). It is not the launch build and is marked `noindex`.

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
| `docs/superpowers/plans/2026-12-01-prototype.md` | The plan this prototype was built from |
| `docs/research/` | Competitor, buyer-group and animation-library research |
| `src/content/doors.ts` | Draft copy for the four buyer pages |
| `src/content/site.ts` | Phone, email, address, starting price |
| `src/lib/fronds.ts` | Geometry of the palm burst, redrawn from the logo |
| `src/components/canvas/` | The shared 3D canvas, the palm burst and the pump |
| `src/components/transition/` | The page wipe |

## Before launch

- Replace the redrawn logo in `src/components/Logo.tsx` with the official vector file.
- Remove `robots: { index: false, follow: false }` from `src/app/layout.tsx`.
- All copy is a first draft and needs the client's approval. The legal page should be read by a Texas litigator.
