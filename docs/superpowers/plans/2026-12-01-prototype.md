# Keach Studio Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A running prototype of the new Keach Studio site (hero, four buyer doors, one studio demonstration, page transition) that the client can watch and react to before the rest of the site is built.

**Architecture:** Next.js App Router site. One WebGL canvas lives in the root layout and persists across routes; pages register 3D scenes into it. Scroll and timeline animation run on GSAP, driven by Lenis. All copy is server-rendered HTML; canvases are decoration layered behind or beside it.

**Tech Stack:** next 16.4.6, react 19.3.1, typescript, tailwindcss 4.3.5, three 0.187.0 (pinned exactly), @react-three/fiber 9.8.2, @react-three/drei 10.7.9, gsap 3.15.1, @gsap/react 2.1.2, lenis 1.3.29, vitest, @playwright/test 1.63.0 (pinned to the pre-installed browser).

**Spec:** `docs/2026-12-01-keach-studio-website-design.md`. This plan covers step 1 of its section 10 only. Later steps get their own plans after the client reacts to the prototype.

## Global Constraints

- Palette tokens: teal `#20B4A1`, blue `#2A92C9`, plus pink, orange and yellow taken from the logo fronds; ink-black and paper-white bases. Colours are used only through CSS custom properties.
- Discipline colours: 3D = teal, motion graphics = blue, cel = pink, 2D = orange, explainer = yellow.
- No invented proof anywhere: no client logos, testimonials, metrics, awards, timelines or guarantees.
- Every demonstration shows the visible label "Studio demonstration".
- Primary action label is exactly "Start a project"; secondary is "Book a call".
- All copy is DOM text. Nothing a visitor must read is drawn only inside a canvas.
- With `prefers-reduced-motion: reduce`, all content is visible with no scroll-pinned or autoplaying motion; the canvas shows a still frame.
- Under 768px wide, or when the frame rate drops, 3D falls back to a lighter scene or a still.
- The prototype is `noindex` (it is not the launch build). Launch removes it.
- Avoided effects: gradient-blob or aurora backgrounds, beams, spotlight or tilt cards, sparkles, typewriter headlines, glowing bento grids.
- Plain, specific copy. No "connects and converts" style filler.

## Review Focus

1. **WebGL unavailable or context lost:** the page must still show headline, doors and buttons, with a still image in place of the canvas.
2. **Reduced motion:** every section's content is reachable without animation finishing.
3. **Narrow screens (390px):** no horizontal scroll; the exploded-machine labels do not overlap the copy.
4. **Navigation during a transition:** clicking a second link mid-wipe must not leave the overlay stuck over the page.
5. **Browser back/forward:** arriving without a transition still lands on a fully revealed page at the right scroll position.

---

## File structure

| Path | Responsibility |
|---|---|
| `src/app/layout.tsx` | Fonts, metadata, `<SiteCanvas>`, `<SmoothScroll>`, `<TransitionProvider>`, nav, footer |
| `src/app/page.tsx` | Homepage: hero, four doors |
| `src/app/[door]/page.tsx` | Four buyer pages from `content/doors.ts` (`explainer-videos`, `agency-partners`, `industrial-3d-animation`, `legal-animation`) |
| `src/app/start-a-project/page.tsx` | Placeholder with the heading and contact details |
| `src/content/doors.ts` | `Door` records: slug, title, colour token, headline, summary, sections |
| `src/styles/tokens.css` | Colour, type and spacing tokens |
| `src/lib/fronds.ts` | Pure geometry for the palm burst |
| `src/lib/explode.ts` | Pure maths for exploded-view part offsets |
| `src/lib/motion.ts` | `prefersReducedMotion()`, GSAP plugin registration |
| `src/components/canvas/SiteCanvas.tsx` | The single persistent R3F canvas and scene registry |
| `src/components/canvas/PalmBurst.tsx` | The burst in four media: pencil, cel, flat, solid |
| `src/components/canvas/ExplodedMachine.tsx` | Procedural pump assembly driven by scroll progress |
| `src/components/SmoothScroll.tsx` | Lenis on `gsap.ticker` |
| `src/components/transition/*` | Frond wipe overlay, `TransitionLink`, provider |
| `src/components/home/Hero.tsx`, `Doors.tsx` | Homepage sections |
| `src/components/ui/*` | Button, MagneticButton, RevealText, DemoLabel |
| `tests/unit/*.test.ts` | vitest for `fronds`, `explode` |
| `tests/e2e/*.spec.ts` | Playwright smoke, reduced-motion, mobile, transition |

---

### Task 1: Project shell

**Files:** Create the Next.js project in the repo root (`package.json`, `next.config.ts`, `tsconfig.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/styles/tokens.css`, `src/lib/motion.ts`, `src/components/SmoothScroll.tsx`, `src/components/ui/Button.tsx`, `vitest.config.ts`, `playwright.config.ts`, `tests/e2e/smoke.spec.ts`).

**Interfaces:**
- Produces: CSS tokens `--ink`, `--paper`, `--teal`, `--blue`, `--pink`, `--orange`, `--yellow`, `--font-display`, `--font-text`; `prefersReducedMotion(): boolean`; `<Button href variant="primary" | "secondary">`; npm scripts `dev`, `build`, `test`, `e2e`.

- [ ] **Step 1:** Scaffold with `create-next-app` (TypeScript, App Router, Tailwind, `src/`), then pin the versions from Tech Stack. `git init`.
- [ ] **Step 2:** Write `tests/e2e/smoke.spec.ts`: home returns 200; exactly one `h1`; a link named "Start a project" is visible; `meta[name=robots]` contains `noindex`; no console errors.
- [ ] **Step 3:** Run `npm run e2e`. Expected: FAIL (default template has no such link).
- [ ] **Step 4:** Implement tokens, fonts via `next/font`, layout with nav (logo, four door links, "Start a project") and footer (Houston address, phone, email from the current site), `SmoothScroll`, `Button`.
- [ ] **Step 5:** Run `npm run e2e` and `npm run build`. Expected: PASS, build succeeds.
- [ ] **Step 6:** Commit.

### Task 2: Palm burst and the persistent canvas

**Files:** `src/lib/fronds.ts`, `tests/unit/fronds.test.ts`, `src/components/canvas/SiteCanvas.tsx`, `src/components/canvas/PalmBurst.tsx`.

**Interfaces:**
- Produces: `type Frond = { angle: number; length: number; curl: number; color: string }`; `buildFronds(count?: number): Frond[]` (default 7, deterministic); `frondPath(f: Frond, segments: number): [number, number][]`; `<SiteCanvas>`; `<PalmBurst medium="pencil" | "cel" | "flat" | "solid" progress={number} />`.

- [ ] **Step 1:** Write unit tests: `buildFronds()` returns 7 fronds; the same call twice is deep-equal; angles span an upward fan (all between 20° and 160°); every `color` is one of the five token names; `frondPath(f, 16)` returns 17 points starting at `[0, 0]`.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement `fronds.ts`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Implement `SiteCanvas` (fixed, full-viewport, behind content, `pointer-events: none`, lazy-mounted on the client, capped device pixel ratio, drei `PerformanceMonitor`; on WebGL failure or context loss it unmounts and sets `data-canvas="off"` on `<html>`). Implement `PalmBurst` with four looks: pencil (thin wobbling lines stepped at 12 fps), cel (flat fill with ink outline), flat (2D vector shapes), solid (lit, toon-shaded 3D with outlines). `progress` blends between neighbouring looks.
- [ ] **Step 6:** Add e2e test: with WebGL disabled by launch flag, the `h1` and "Start a project" are still visible and `html[data-canvas="off"]` is set. Run. Expected: PASS.
- [ ] **Step 7:** Commit.

### Task 3: Hero

**Files:** `src/components/home/Hero.tsx`, `src/components/ui/RevealText.tsx`, `src/components/ui/MagneticButton.tsx`, modify `src/app/page.tsx`, `tests/e2e/reduced-motion.spec.ts`.

**Interfaces:**
- Consumes: `PalmBurst`, `SiteCanvas`, `Button`, `prefersReducedMotion`.
- Produces: `<RevealText as="h1" | "h2" | "p">` (masked line-by-line reveal using SplitText); `<MagneticButton>`.

- [ ] **Step 1:** Write `reduced-motion.spec.ts`: with `reducedMotion: 'reduce'`, the `h1` has opacity 1 within 500 ms of load and the page has no element with `position: fixed` pinning the scroll.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement the hero. Headline and sub-line are final-quality draft copy stating what the studio makes and for whom. The burst shifts medium as the visitor scrolls the first screen (pencil → cel → flat → solid) and leans toward the pointer. Buttons: "Start a project" and "See what we make". Headline, one sentence and both buttons are visible at 1280×800 without scrolling.
- [ ] **Step 4:** Run e2e. Expected: PASS.
- [ ] **Step 5:** Commit.

### Task 4: Four doors and buyer pages

**Files:** `src/content/doors.ts`, `src/components/home/Doors.tsx`, `src/app/[door]/page.tsx`, `tests/e2e/doors.spec.ts`.

**Interfaces:**
- Produces: `type Door = { slug: string; nav: string; colorToken: string; headline: string; summary: string; mustNotSay: string[] }`; `doors: Door[]` with the four slugs above; `getDoor(slug: string): Door | undefined`.

- [ ] **Step 1:** Write `doors.spec.ts`: home shows four door links; each navigates to its slug, returns 200, has one `h1`, a unique `<title>`, and a "Start a project" link; an unknown slug returns 404.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement content and components. Each door card has its own small motion in its discipline colour. Buyer pages render headline, summary and a placeholder "how it runs" section. Legal copy follows the spec's "must not say" list.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

### Task 5: Page transition

**Files:** `src/components/transition/TransitionProvider.tsx`, `FrondWipe.tsx`, `TransitionLink.tsx`, `tests/e2e/transition.spec.ts`.

**Interfaces:**
- Consumes: `buildFronds`, `doors`.
- Produces: `<TransitionLink href color?>` (drop-in for `next/link`); `useTransitionState(): "idle" | "covering" | "revealing"`.

- [ ] **Step 1:** Write `transition.spec.ts`: clicking a door link shows `[data-transition="covering"]`, then the new `h1`, then `[data-transition="idle"]` within 2 s; clicking two links 100 ms apart ends on the second page with state `idle`; `page.goBack()` shows the home `h1` with state `idle`; with reduced motion the navigation happens with no overlay.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement: fronds sweep up from the bottom in the destination's colour, route changes while covered, fronds retract. A new navigation during a wipe replaces the pending one.
- [ ] **Step 4:** Run. Expected: PASS.
- [ ] **Step 5:** Commit.

### Task 6: Exploded machine demonstration

**Files:** `src/lib/explode.ts`, `tests/unit/explode.test.ts`, `src/components/canvas/ExplodedMachine.tsx`, `src/components/ui/DemoLabel.tsx`, modify the industrial door page, `tests/e2e/demo.spec.ts`.

**Interfaces:**
- Produces: `type Part = { id: string; label: string; axisOrder: number }`; `partOffset(part: Part, progress: number, spread: number): number` (0 at progress 0; monotonic; equals `axisOrder * spread` at progress 1; clamps outside 0–1); `<ExplodedMachine progress={number} />`; `<DemoLabel />` rendering "Studio demonstration".

- [ ] **Step 1:** Unit tests for `partOffset`: the four properties above, plus `progress = NaN` returns 0.
- [ ] **Step 2:** Run `npm test`. Expected: FAIL. Implement. Run. Expected: PASS.
- [ ] **Step 3:** Write `demo.spec.ts`: the industrial page shows the text "Studio demonstration"; part labels are DOM text; at 390px width `document.documentElement.scrollWidth <= innerWidth`.
- [ ] **Step 4:** Implement a procedural centrifugal pump (casing, impeller, shaft, seal, bearing housing, motor coupling) from primitive and lathe geometry. Scroll pins the section, separates the parts along the shaft axis, then shows a cutaway. Labels are HTML positioned over the canvas. On narrow or slow devices it plays as three stepped states instead of a continuous scrub.
- [ ] **Step 5:** Run all tests. Expected: PASS.
- [ ] **Step 6:** Commit.

### Task 7: Review pass and hand-off

- [ ] **Step 1:** `npm run build`, `npm test`, `npm run e2e`. Expected: all pass.
- [ ] **Step 2:** Capture screenshots at 1440×900 and 390×844 of home and the industrial page, and look at each one. Fix anything broken or ugly before continuing.
- [ ] **Step 3:** Record a screen capture of: load, hero scroll, door hover, transition to the industrial page, the exploded machine, and back. Convert to MP4.
- [ ] **Step 4:** Zip the repository without `node_modules` and `.next`.
- [ ] **Step 5:** Send the client the recording, screenshots and zip, with the list of what is placeholder.
