# Animation stack research for the studio site

Researched 1 December 2026. Versions, publish dates, licences and peer dependencies come from `npm view` against the live registry on that date. Bundle sizes marked "measured" are gzip -9 of the minified bundle shipped inside the npm tarball (so an upper bound before tree-shaking). Anything I could not check against a primary source is marked **unverified**.

Baseline the stack sits on (registry, 1 Dec 2026): `next` 16.4.6, `react` 19.3.1, `tailwindcss` 4.3.5, `shadcn` CLI 4.23.1.

---

## 1. Recommended stack (one pick per job)

| Job | Pick | Why | Runner-up |
|---|---|---|---|
| Timeline, scroll and text animation | `gsap` 3.15.1 + ScrollTrigger, SplitText, Flip, CustomEase, via `@gsap/react` 2.1.2 (`useGSAP`) | Whole library including former Club plugins is free for commercial client sites; best scroll/timeline control; 28 KB gz core | `motion` 14.14.0 (MIT) |
| React presence/layout micro-interactions and copied components that need it | `motion` 14.14.0, imported as `motion/react`, behind `LazyMotion` | Most copy-paste collections depend on it; MIT; layout animation is its strength | GSAP Flip |
| Smooth scroll | `lenis` 1.3.29 (MIT, 6 KB gz), driven from `gsap.ticker` | Keeps native scroll position, so sticky, anchors and ScrollTrigger keep working | GSAP ScrollSmoother (now free) |
| Page transitions | React `<ViewTransition>` (stable in React 19.3, no flag in Next 16.4) | Native, no library, shared-element morph from grid thumbnail to case-study hero | Hand-rolled GSAP overlay (or `next-transition-router` 0.2.11) when a transition must wait on a JS/WebGL timeline |
| 3D renderer | `three` 0.187.0 with `WebGLRenderer`, through `@react-three/fiber` 9.8.2 + `@react-three/drei` 10.7.9 | The pmndrs post-processing, custom-shader-material and most of drei are still WebGL/GLSL | `WebGPURenderer` + TSL (has automatic WebGL 2 fallback) if shaders are written from scratch |
| Post-processing | `@react-three/postprocessing` 3.2.2 over `postprocessing` 6.39.6 | Merged effect passes, cheapest way to get grain, bloom, halftone | three's own TSL post nodes (WebGPU path) |
| 2D shader backgrounds without three | `ogl` 1.0.11 (Unlicense) | Tiny, enough for a full-screen quad shader; what React Bits backgrounds use | `@paper-design/shaders-react` 0.0.82 (Apache-2.0) |
| Interactive vector / character animation | Rive, `@rive-app/react-webgl2` 4.41.0 (MIT runtime) | State machines, one file, small assets | `@lottiefiles/dotlottie-react` 0.22.3 |
| Hand-drawn cel sequences on scroll | Canvas image sequence (WebP/AVIF frames) scrubbed by ScrollTrigger | Frame-exact, works everywhere, video scrubbing stutters on mobile | WebCodecs decode via `mediabunny` 1.66.5 (MPL-2.0) |
| UI primitives | shadcn/ui (MIT) | Owns the code, Tailwind 4 native | coss ui (ex Origin UI, MIT) |
| Animated effect components | React Bits, cherry-picked (MIT + Commons Clause, fine for a client site) | Largest set, GSAP/OGL based so it matches this stack | Fancy Components (MIT) |
| Showreel and case-study video | Mux, `@mux/mux-player-react` 3.14.1 | Adaptive HLS, free tier 100k delivery minutes/month, lazy player | Cloudflare Stream ($5 per 1,000 min stored, $1 per 1,000 min delivered) |
| Hover previews and ambient loops | Self-hosted short muted MP4 (H.264) + WebM/AV1, `preload="none"`, poster | No player JS at all | Mux with `@mux/mux-video-react` 0.31.6 |
| Device tiering | drei `PerformanceMonitor` + `AdaptiveDpr` (runtime measurement) plus `prefers-reduced-motion`, `saveData`, `deviceMemory` checks | Measures the actual device; no stale benchmark table | `detect-gpu` 5.0.70 (last published Feb 2025) |
| 3D asset pipeline | `@gltf-transform/cli` 4.5.1 with Meshopt + KTX2, then `gltfjsx` 6.5.3 | One CLI does dedupe, resize, meshopt, KTX2 | Draco geometry compression |

Not recommended: Theatre.js (stalled, see 3), lamina (archived), Barba.js (fights the React router), Spline runtime (multi-MB), `next-view-transitions` (superseded by native support).

---

## 2. Per-library facts

### 2.1 Core motion

| Package | Version | Last publish | Licence | React 19 / Next 16 | Size (gz) | Best for |
|---|---|---|---|---|---|---|
| `gsap` | 3.15.1 (a `4.0.0-beta.5` exists on the `beta` tag, published 30 Nov 2026) | 4 Nov 2026 | GSAP Standard "no charge" licence | Framework-agnostic | core 28.4 KB measured | Timelines, scroll, text, SVG |
| `@gsap/react` | 2.1.2 | 30 Nov 2026 | GSAP Standard licence | peer `react >=17` | under 2 KB | `useGSAP` hook with automatic cleanup |
| `motion` | 14.14.0 | 13 Nov 2026 | MIT | peer `react ^18 || ^19` | full UMD 64.5 KB measured; `m` + `LazyMotion` is a few KB (**unverified** for v14) | Declarative React animation, layout, presence |
| `framer-motion` | 14.14.0 | 13 Nov 2026 | MIT | same | same code | Legacy name, still published; use `motion` |
| `animejs` | 4.5.0 | 2 Nov 2026 | MIT | Framework-agnostic; optional `three` peer | full bundle 40.6 KB measured, modular imports smaller | Lightweight timelines, SVG, its own scroll observer and text splitter |
| `lenis` | 1.3.29 | 27 Nov 2026 | MIT | peer `react >=17`; React wrapper is `lenis/react` | 6.1 KB measured | Smooth scroll |
| `tempus` | 1.0.0 | 29 Jul 2026 | MIT | peer `react >=17` | 3.2 KB measured | Single shared rAF loop with priorities |
| `hamo` | 1.0.4 | 10 Nov 2026 | MIT | peer `react >=17`, `lenis ^1.1` | small | Hooks: resize observer, window size, scroll trigger |

GSAP licence (gsap.com/community/standard-license, effective 30 Apr 2025, last modified 30 May 2025). The page says: "All of GSAP including the plugins that were formerly 'members-only' like SplitText and MorphSVG can be used in commercial projects at no charge." The 3.15.1 tarball ships ScrollTrigger, SplitText, Flip, MorphSVGPlugin, DrawSVGPlugin, ScrollSmoother, Observer, CustomEase, plus Draggable, InertiaPlugin, MotionPathPlugin, ScrambleTextPlugin, CustomBounce, CustomWiggle, Physics2D and GSDevTools, so all eight plugins asked about are in the free public package. The one restriction is "Prohibited Uses": using GSAP in a tool that lets users build visual animations without code in competition with Webflow. A studio marketing site is unaffected. It is not an OSI open-source licence.

Measured plugin sizes (gz): ScrollTrigger 18.0 KB, Flip 9.7, MorphSVG 9.6, ScrollSmoother 5.5, Observer 4.3, SplitText 3.7, CustomEase 3.7, DrawSVG 2.2.

GSAP 4 is in beta. I could not find an official announcement page, only a third-party video, so what it changes is **unverified**. Build on 3.15.x.

Studio Freight / darkroom.engineering: `@studio-freight/lenis` is deprecated on npm with a rename notice to `lenis`. The scoped `@darkroom.engineering/tempus` (0.0.46) and `@darkroom.engineering/hamo` (0.6.46) were last published January 2025; the live packages are the unscoped `tempus` and `hamo` above. `react-lenis` does not exist on the registry.

### 2.2 Page transitions in the App Router

- **React `<ViewTransition>` and `addTransitionType` are stable in React 19.3** and work in Next.js 16.4 with no config. The Next 16 upgrade guide lists `experimental.viewTransition` as "Introduced in 15.2.0 and removed in 16.3.0 ... View transitions work in the App Router without configuration."
- Navigations through `<Link>`, `router.push()` and `router.replace()` are transitions, so they animate automatically. `<Link>` and the router methods accept a `transitionTypes` prop for directional variants.
- Shared-element morphs: wrap both elements in `<ViewTransition name="...">` with the same name.
- Documented caveats (nextjs.org/docs/app/guides/view-transitions): browser back/forward, history swipe, `router.back()` and `router.forward()` do **not** animate; the `::view-transition` overlay swallows clicks unless given `pointer-events: none`; without `default="none"` every named boundary animates on any transition. Browser support is stated as "Chromium 125+ and recent Safari and Firefox versions"; unsupported browsers just navigate.
- Reduced motion: zero the durations on `::view-transition-old/new/group(*)` under `prefers-reduced-motion: reduce`.
- Whether gesture-driven transitions, `<Activity>` interplay or Fragment refs are stable is **unverified**.
- `next-view-transitions` 0.3.5 (MIT, last publish 5 Dec 2025, peer `next >=14`). It predates native support; no reason to add it now.
- `next-transition-router` 0.2.11 (MIT, last publish 2 Jun 2025, peer `next >=14`, `react >=18.2`). Gives `leave`/`enter` callbacks to run GSAP timelines around a navigation. Eighteen months without a release; still used in 2026 tutorials, but behaviour on Next 16.4 is **unverified**. The same thing is roughly 60 lines of your own code: a context with a `navigate(href)` that plays an exit timeline, awaits it, calls `router.push`, then plays the enter timeline when `usePathname()` changes.
- **Barba.js** (`@barba/core` 2.10.3, MIT, last publish Aug 2024): not applicable. It works by fetching HTML and swapping a container itself, which conflicts with React's ownership of the DOM and the App Router's client navigation. It is for multi-page non-SPA sites.
- **Persistent WebGL canvas**: mount one `<Canvas>` in the root `app/layout.tsx` (a client component, `position: fixed`, `pointer-events: none`, `eventSource` set to the document body) so it never unmounts on navigation. Pages render their 3D content into it through a tunnel (drei `<View>` bound to a DOM placeholder, or `tunnel-rat`) so each page declares its scene where its markup lives. The transition then animates a uniform on a full-screen plane in that canvas while the route swaps underneath. `@14islands/r3f-scroll-rig` 8.15.0 packages this pattern but was last published Dec 2024 with R3F 8-era peers, so treat it as reference code. A view-transition snapshot of a live canvas is a static bitmap, so give the canvas its own `view-transition-name` or exclude it. This pattern is standard practice but I did not find a current primary-source write-up for Next 16, so the specifics are **unverified**.

### 2.3 3D / WebGL

| Package | Version | Last publish | Licence | Compatibility | Size | Best for |
|---|---|---|---|---|---|---|
| `three` | 0.187.0 (r187) | 30 Oct 2026 | MIT | n/a | about 170-200 KB gz minified for a typical WebGL import (**unverified**; the tarball ships unminified ESM: `three.core.js` 290 KB gz + `three.module.js` 129 KB gz) | The renderer |
| `@react-three/fiber` | 9.8.2 | 21 Oct 2026 | MIT | peer `react >=19 <19.4`, `three >=0.156` | tens of KB | React renderer for three |
| `@react-three/drei` | 10.7.9 | 25 Sep 2026 | MIT | peer `react ^19`, fiber `^9`, `three >=0.159` | tree-shakes per helper | Helpers: View, ScrollControls, Environment, Text, PerformanceMonitor |
| `@react-three/postprocessing` | 3.2.2 | 21 Oct 2026 | MIT | peer `react ^19`, fiber `>=9.7`, `postprocessing ^6.36` | small wrapper | Effect composer in JSX |
| `postprocessing` | 6.39.6 | 1 Nov 2026 | Zlib | peer `three >=0.168 <0.188` | 157 KB gz unminified, tree-shakable | Merged effect passes |
| `@react-three/rapier` | 2.2.0 | 7 Aug 2026 | MIT (per repo; registry licence field empty) | peer `react ^19`, fiber `^9.0.4` | WASM, roughly 1 MB+ (**unverified**) | Physics; lazy-load only |
| `maath` | 0.10.8 | 17 Aug 2026 | MIT | peer `three >=0.134` | small | Damping/easing and random distributions |
| `three-custom-shader-material` | 6.4.0 | 12 Oct 2025 | MIT | peer fiber `>=8`, `three >=0.159` | small | Extending standard materials with GLSL (WebGLRenderer only) |
| `ogl` | 1.0.11 | 27 Jan 2025 | Unlicense | n/a | 246 KB of unminified source in total; a quad shader uses a small part | Minimal WebGL for 2D shader effects |
| `lamina` | 1.2.2 | 21 Jun 2025 | MIT | n/a | n/a | **Archived**: repo says "archived by the owner on Jun 22, 2025". Do not use |
| `gltfjsx` | 6.5.3 | 4 Nov 2024 | MIT | CLI | n/a | Turn a GLB into a typed JSX component |
| `meshoptimizer` | 1.3.0 | 25 Sep 2026 | MIT | n/a | small WASM decoder | Geometry and animation compression |
| `@gltf-transform/cli` | 4.5.1 | 28 Sep 2026 | MIT | CLI | n/a | `optimize` with meshopt + KTX2 |
| `@theatre/core` | 0.7.2 | 19 May 2024 | Apache-2.0 | n/a | n/a | See below |
| `@theatre/r3f` | 0.7.2 | 19 May 2024 | Apache-2.0 | peer fiber `^8.13.6` | n/a | Not compatible with R3F 9 |

Note the two tight peer ranges: fiber caps React below 19.4, and `postprocessing` caps three below 0.188. Pin `three` and upgrade these together.

**WebGPU and TSL.** r187 is current. `WebGPURenderer` (import from `three/webgpu`) falls back to WebGL 2 automatically and TSL compiles to both WGSL and GLSL. Since r184, TSL and node materials also run on `WebGLRenderer` through a compatibility layer. Third-party 2026 write-ups (Utsubo, threejsresources) call WebGPU production-ready for most projects: Chrome/Edge 113+, Chrome on Android 12+, Safari 26, Firefox on Windows and Apple Silicon; Linux partial, Firefox Android behind a flag. New engine features land in TSL first. R3F 9 supports it via an async `gl` factory that awaits `renderer.init()`. `@react-three/tsl` is alpha only (10.0.0-alpha.6). The catch for this project is that the pmndrs `postprocessing` package and `three-custom-shader-material` are GLSL/WebGLRenderer libraries, which is why the table picks WebGL. How much of drei works under WebGPURenderer is **unverified**.

**Theatre.js.** Not maintained in public. Last npm release 0.7.2 on 19 May 2024; last commit on the public repo 11 Apr 2024. The README says 1.0 "is around the corner" and that development "temporarily moved to a private repo". `@theatre/r3f` still peers on fiber `^8`, and `@theatre/studio` is AGPL-3.0. Use GSAP timelines scrubbing a baked glTF animation (`AnimationMixer.setTime`) instead.

**Compression.** Meshopt for geometry and animation, KTX2/Basis (UASTC for normals, ETC1S for colour) for textures, via `gltf-transform optimize`. Draco gives slightly smaller geometry but a heavier decoder; choose one. Self-host the Basis transcoder and Draco decoder files, since drei defaults to a Google-hosted CDN path (**unverified** for drei 10).

### 2.4 2D, vector and cel-style

| Package | Version | Last publish | Licence | Compatibility | Size (gz) | Best for |
|---|---|---|---|---|---|---|
| `@rive-app/react-canvas` / `react-webgl2` | 4.41.0 | 21 Nov 2026 | MIT | peer `react ^16.8 ... ^19` | wrapper small; `@rive-app/canvas` 2.55.1 `rive.wasm` is 0.98 MB gz measured; `@rive-app/canvas-lite` exists and is smaller (not measured) | Interactive vector animation with state machines |
| `lottie-web` | 5.13.0 | 21 May 2025 | MIT | n/a | 76 KB full, 46 KB light, measured | Legacy After Effects exports; effectively frozen |
| `@lottiefiles/dotlottie-react` | 0.22.3 | 18 Nov 2026 | MIT | peer `react ^17 ... ^19` | WASM player 492 KB gz measured | Maintained Lottie player (canvas, worker, WebGL/WebGPU variants) |
| `pixi.js` | 8.23.0 | 30 Nov 2026 | MIT | `@pixi/react` 9.0.0 peers `react >=19` | 255 KB full bundle measured, tree-shakable | 2D sprite scenes, filters, sprite sheets at scale |
| `flubber` | 0.4.2 | Jun 2022 | MIT | n/a | about 15 KB (**unverified**) | Shape morph between arbitrary paths, unmaintained |
| `d3-interpolate-path` | 2.3.0 | Aug 2022 | BSD-3-Clause | n/a | small | Path interpolation |

Rive: runtimes are MIT with no royalties or runtime fees. The free editor plan can ship but exports "play a Rive splash screen"; paid plans (Cadet $9/seat/month and up) remove it. Budget one Cadet seat.

SVG morphing: GSAP MorphSVGPlugin is now free and is the best option (handles differing point counts, `shapeIndex`, canvas rendering). Motion can only tween `d` between paths with matching commands. Flubber is the non-GSAP fallback. anime.js v4 has `svg.morphTo`.

**Cel animation playback.**
- Scroll-scrubbed: decode frames to `ImageBitmap` and draw to a `<canvas>` from a ScrollTrigger `onUpdate`. GSAP documents an `imageSequenceScrub` helper. The Zajno/OPTIKKA case study on Codrops abandoned `<video>.currentTime` scrubbing because of stutter on mobile and moved to WebP frames extracted with FFmpeg at quality 80: 1,182 frames desktop, 880 mobile, first 10 frames loaded immediately, the rest in a parallel queue, plus 5 frames of look-ahead in the scroll direction.
- For hand-drawn work animated on twos at 12 fps, a 4-second shot is about 48 drawings, far fewer than the video-derived sequences above. Pack them into a few sprite atlases (WebP or AVIF, one decode each) and blit sub-rectangles.
- WebCodecs: `VideoDecoder` gives frame-exact access to a single all-intra encoded video file with far better compression than loose images. `mediabunny` 1.66.5 (MPL-2.0) and `mp4box` 2.6.0 (BSD-3) handle demuxing. Keep the image-sequence path as fallback. Browser coverage of WebCodecs in late 2026 is **unverified**.
- Video scrubbing only works acceptably with every-frame-a-keyframe encodes (`-g 1`), which inflates the file; desktop only.
- Non-scrubbed loops with transparency: WebM VP9 alpha plus an HEVC-with-alpha `.mov` source for Safari.
- Timed, not scrubbed: CSS `animation-timing-function: steps(n)` on a sprite strip gives authentic stepped playback with zero JS.

**Hand-drawn look.**
- Line boil: an SVG filter of `feTurbulence` into `feDisplacementMap` on vector or DOM content, changing the turbulence `seed` at 8-12 fps with a stepped timer (not every frame). Keep `scale` small (2-4) and the filtered area small; large filter regions are expensive in Safari.
- Paper: a tiled paper texture multiplied in a final post pass or with CSS `mix-blend-mode: multiply`, plus stepped grain that changes on twos.
- In WebGL: sample a noise texture offset by `floor(time * 12.0)` to displace UVs or outline edges; toon ramp shading with an inverted-hull or Sobel outline; then a halftone or Kuwahara pass for a painted feel. drei ships `<Outlines>`; `postprocessing` has dot-screen, noise and ASCII effects.
- Wet ink reveal: threshold an animated noise mask (smoothstep on noise plus progress) to wipe images in.
These are techniques rather than packages, so there is no version to verify.

### 2.5 Component collections

| Collection | Licence | Cost | Client-site use | Engine | Notes |
|---|---|---|---|---|---|
| shadcn/ui | MIT | Free | Yes | Radix/Base UI, Tailwind | Base primitives; CLI 4.23.1 |
| React Bits (reactbits.dev) | MIT + Commons Clause | Free; Pro from $129 one-time (third-party source) | Yes: "any commercial purpose, so long as you do not sell, sublicense, or redistribute the components themselves" | GSAP, Motion, three or OGL per component | About 180 components in four groups |
| Aceternity UI | Free components: licence **unverified** (the /licence page covers Pro only). Pro: own licence, unlimited end products for self or clients, no redistribution or templates | Pro from $169 one-time (third-party source) | Pro yes | Motion | |
| Magic UI | MIT | Free; Pro $199 one-time (third-party source) | Yes | Motion, some CSS-only | Actively committed (Nov 2026) |
| Motion Primitives | MIT | Free; separate Pro | Yes | Motion | Described as beta |
| Animate UI | MIT + Commons Clause | Free | Yes | Motion | Animated drop-ins for Radix/Base UI primitives |
| Cult UI | MIT | Free | Yes | Motion | 150+ components |
| Origin UI | MIT | Free | Yes | n/a | Now "coss ui" (Cal.com); Origin UI itself gets "limited support and maintenance" |
| Hover.dev | Proprietary | One-time purchase unlocks all | Yes, "commercial and non-commercial" | Motion | Free tier scope **unverified** |
| 21st.dev | Per-component; marketplace of community components | Free tier limits copies per day; paid membership | Check each component; the site's terms were not read, **unverified** | Mixed | Quality varies widely |
| Skiper UI | Proprietary free + Pro | Pro $129 one-time | Free-tier licence wording **unverified** | Motion, some GSAP | 73-106 components depending on source |
| Fancy Components | MIT | Free | Yes | Motion, some matter-js and SVG filters | Last commit 23 Nov 2026 |
| Eldora UI | MIT per repo (**unverified**, licence file not read) | Free | Likely | Motion | Largely overlaps Magic UI |
| Codrops demos | MIT "if not specifically mentioned otherwise" | Free | Yes for code; demo images, fonts and video are not covered | Mostly GSAP, three, OGL | Vanilla JS, needs porting to React |
| Unicorn Studio | SaaS; `unicornstudio-react` wrapper is MIT | Free publishes with logo; Legend $14/month billed yearly ($168) adds commercial licence, JSON export for self-hosting | Needs Legend | curtains.js WebGL | Wrapper bundle 237 KB gz measured |
| Spline | SaaS | Free has watermark; Hobby $12/seat/month list removes it from web exports; code export from Pro ($25); self-hosted export Enterprise only | Needs paid plan | Own runtime | `@splinetool/runtime` 2.0.225: standalone build 2.3-3.4 MB raw, WASM extras up to 3.4 MB; no licence field on npm |

Worth taking for a studio site:

- React Bits: **Split Text**, **Scroll Reveal**, **Scroll Velocity** (speed-reactive marquee), **Variable Proximity**, **Masked Heading**, **Magnet** (magnetic button), **Image Trail**, **Pixel Transition**, **Halftone Reveal**, **Dither** and **Dither Veil**, **Grainient**, **Meta Balls**, **Particle Text**, **Circular Gallery**, **Dome Gallery**, **Infinite Menu**, **Flowing Menu**, **Staggered Menu**, **Sticker Peel**, **Scroll Expand**, **Logo Loop**, **Noise**, **Gradual Blur**.
- Magic UI: **Marquee**, **Dither** (new in Nov 2026), plus (names from memory, **unverified** against the current registry) Hero Video Dialog and Scroll Based Velocity.
- Fancy Components (names from memory, **unverified** against the current site): Pixel Trail, Image Trail, Gooey SVG Filter, Variable Font Hover By Position, Text Along Path, Marquee Along SVG Path, Media Between Text, Gravity, Parallax Floating.
- Motion Primitives (names from memory, **unverified**): Text Effect, Morphing Dialog, Animated Group, In View.
- Codrops: image-grid-to-fullscreen Flip transitions, WebGL distortion sliders, on-scroll typography layouts. Take the technique and rewrite it.

Overused, avoid: Aurora and gradient-blob backgrounds, Beams, Spotlight cards, Sparkles, 3D tilt cards with glare, Meteors, Border Beam and Shine Border, animated-gradient text, Text Generate/typewriter headlines, Bento grids with glow, Splash Cursor and Blob Cursor, Globe, Lamp, Dock, Hyperspeed, Ballpit, Lanyard, Liquid Glass, Glitch/Decrypted text. These read as SaaS-template defaults and work against a studio whose pitch is original craft.

### 2.6 Video

| Option | Facts (1 Dec 2026) |
|---|---|
| Self-hosted | No vendor. Encode H.264 MP4 (universal) plus AV1 or VP9 WebM, list the modern source first. `poster`, `preload="none"` or `metadata`, start playback from an IntersectionObserver. Fine for clips under about 15 s; no adaptive bitrate, so a 2-minute showreel will buffer on mobile. |
| Mux | `@mux/mux-player-react` 3.14.1 (MIT, React 17-19). Usage-based: basic-quality input free, storage from $0.0024/min/month and delivery from $0.0008/min at up to 720p (1080p 1.25x, 1440p 2x, 4K 4x), 100k delivery minutes free each month. Free plan caps at 10 stored videos; pay-as-you-go includes a $20 monthly credit; Launch $20/month for $100 credit. Player bundle 328 KB gz measured (includes hls.js), so use the `/lazy` import. `next-video` 2.8.3 wraps this for Next. |
| Cloudflare Stream | $5 per 1,000 minutes stored per month, $1 per 1,000 minutes delivered; ingest and encoding free. `@cloudflare/stream-react` 1.9.3 (BSD-3). Iframe-based player, less control. |
| Vimeo | `@vimeo/player` 2.30.4 (MIT). Iframe embed with Vimeo's own JS; plan names and prices conflicted between sources (Starter $12/month on the pricing page; Free/Creator/Core/Professional/Studio in the help centre), so current tiers are **unverified**. Bandwidth threshold 1-2 TB/month on self-serve plans. Weakest for custom motion around the player. |

`@vidstack/react` is deprecated on npm (security fixes only until January 2028, points to Video.js 10). Do not start on it.

Practice:
- Autoplay needs `muted`, `playsInline`, and usually `loop`; without `playsInline` iOS goes fullscreen.
- Never autoplay under `prefers-reduced-motion`; show the poster with a play button. Provide a visible pause control for anything that loops longer than five seconds (WCAG 2.2.2).
- Hover previews: keep `preload="none"`, set `src` and call `play()` on `pointerenter` after a short delay (about 100 ms), `pause()` and reset on leave. Use 3-6 s, 480-720p, no audio track, about 300-800 KB each. On touch devices play the one clip nearest the viewport centre instead.
- Pause off-screen videos with an IntersectionObserver, and cap concurrent decodes (roughly four on mobile).
- The hero poster is the LCP element: serve it as a real `<img>` with `fetchpriority="high"`, AVIF.
- HLS: Safari plays `.m3u8` natively in `<video>`; other browsers need MSE through `hls.js` 1.7.4 (Apache-2.0; 189 KB gz full, 120 KB light, measured). iPhone Safari gained Managed Media Source in 17.1, which hls.js can use, but native playback is the simpler path there (**unverified** for current versions). Mux Player handles this choice itself.

### 2.7 Performance and accessibility guardrails

What award sites actually do (dappasol.com measured 12 Awwwards winners live in 2026): the median winner loaded about 6.3 MB in the first eight seconds; several loaded 13-20 MB. The weight was media, not code: no site shipped more than 1.7 MB of JavaScript. The lightest (MindMarket, 1.4 MB) used Rive on a 2D canvas. Usability was the lowest jury score on every score sheet pulled. So award-level sites mostly do not have good Lighthouse scores; the ones that do keep the first screen as HTML and images and defer everything else.

Guardrails for this build:

1. **LCP.** The LCP element must be server-rendered HTML: the headline or a poster image, never the canvas. Render a static poster frame of the 3D hero as an `<img>` under the canvas, fade the canvas in over it when the first frame has drawn. Target under 2.5 s on a mid-range phone.
2. **Lazy-mount the canvas.** `next/dynamic(() => import('./Scene'), { ssr: false })`, mounted after first paint (`requestIdleCallback` or on intersection). three, fiber, drei and postprocessing stay out of the initial bundle. `frameloop="demand"` or pause with an IntersectionObserver when off-screen and on `visibilitychange`.
3. **INP.** No work in scroll event handlers. One rAF loop for everything: `lenis.raf` and ScrollTrigger updates driven from `gsap.ticker` (or Tempus), `gsap.ticker.lagSmoothing(0)`. Animate only `transform` and `opacity`; no layout reads inside tickers. Run SplitText after `document.fonts.ready`. Target under 200 ms.
4. **CLS.** Reserve dimensions for canvas, video and split text. Pinned ScrollTrigger sections need their spacer measured after fonts and images load, so call `ScrollTrigger.refresh()` then.
5. **Reduced motion.** One source of truth: `gsap.matchMedia()` with `(prefers-reduced-motion: reduce)`. Under it: no Lenis (native scroll), no pinning or scrubbing, reveals become opacity-only or instant, no autoplaying video, WebGL replaced by a still, view-transition durations zeroed. Motion has `<MotionConfig reducedMotion="user">`. Consider an on-page motion toggle as well.
6. **Device tiers.** Three tiers decided at runtime: full (WebGL plus post), lite (WebGL, DPR capped at 1-1.5, no post, fewer particles), static (image or video). Inputs: reduced-motion, `navigator.connection.saveData`, `deviceMemory`, `hardwareConcurrency`, `failIfMajorPerformanceCaveat` on context creation, then drei `PerformanceMonitor` to step down if frame rate falls. `detect-gpu` 5.0.70 (MIT, 3.3 KB gz plus benchmark JSON fetched at runtime) is the off-the-shelf option, but its last publish was 26 Feb 2025, so its benchmark tables miss recent GPUs, and by default it fetches those tables from a public CDN; self-host them if used.
7. **Canvas hygiene.** Cap `dpr` at `[1, 2]`, one canvas for the whole site, dispose on scene change, KTX2 textures, handle `webglcontextlost`. On mobile, the visual viewport resizes as the URL bar hides: size the canvas with `svh`/`lvh`, not `vh`.
8. **Lenis.** Leave native scrolling on touch devices (the default does not smooth touch), stop it when a modal opens, and reset scroll on route change explicitly.
9. **Fonts and media.** WOFF2 only, subset, `font-display: swap` with a metric-matched fallback. AVIF/WebP via `next/image`. Audio only after a user gesture.
10. **Accessibility beyond motion.** Canvas content is invisible to assistive tech: keep real headings, links and text in the DOM, `aria-hidden` on decorative canvases. SplitText: use its built-in `aria` handling so screen readers get the unsplit string. Custom cursors must not hide the focus ring; magnetic buttons still need a visible `:focus-visible` state. Nothing flashing more than three times per second.
11. **Budgets.** Initial route JS under about 200 KB gz excluding the lazy 3D chunk; each case-study page under about 3 MB before video; test on a throttled mid-range Android, not a desktop Lighthouse run.

### 2.8 Reference sites

Award data is from the Awwwards listing pages. "Stack" is the technology tags on the listing unless noted. I did not load the live sites, so motion notes are from the listing descriptions and jury categories, not my own inspection.

| Site | URL | Award | What to study | Stack |
|---|---|---|---|---|
| Preymaker | https://preymaker.com/ | Awwwards SOTD 14 Nov 2026 | VFX/animation studio portfolio: video-first project grid with WebGL treatment. Closest peer to this project | WebGL, React, Sanity |
| By-Kin | https://by-kin.com/ | Awwwards SOTD + Developer Award, FWA, CSSDA WOTD (per hontran.dev) | Studio site; weighted smooth scroll, page transitions that make the site feel like one continuous surface | Next.js, GSAP, Strapi |
| AUGE Experience | https://auge-xp.com/ | Awwwards SOTD 12 Nov 2026 | Digital studio portfolio, fullscreen transitions, filters and effects on media | Next.js, Prismic |
| Lama Lama | https://lamalama.com/ | Awwwards SOTD 20 Jul 2026, Site of the Month Jul 2026 | Agency site built on video plus light WebGL rather than heavy 3D (20.9 MB on load, so also a cautionary example) | WebGL, GSAP |
| Santioni Spirits | https://santionispirits.com/ | Awwwards SOTD 5 Oct 2026, Site of the Month Oct 2026 | Comic-book illustrated world in WebGL with sound; illustration-led storytelling | Active Theory's own WebGL 2 engine |
| Ponpon Mania | https://ponpon-mania.com/ | Awwwards SOTD 22 Oct 2025, Site of the Month | Interactive comic: hand-drawn illustration mixed with creative coding, parallax panels. Best reference for cel-style work on the web | WebGL, GSAP, Nuxt |
| Oryzo AI (Lusion) | https://oryzo.ai/ | Awwwards SOTD 13 Apr 2026, Site of the Month | Cinematic scroll-driven 3D product story, section transitions | three.js, GSAP |
| Bruno Simon | https://bruno-simon.com/ | Awwwards SOTD 21 Jan 2026, Site of the Month | Playable 3D world as portfolio | three.js, GSAP |
| Mat Voyce | https://matvoyce.tv/ | Awwwards SOTD (per hontran.dev) | Motion designer's site: kinetic type that stretches and recombines on scroll | GSAP |
| Siena Film Foundation | https://siena.film/ | Awwwards SOTD 18 Mar 2025, Site of the Month | Film production house: infinite scroll, menu and page transitions, editorial copy design. Just outside the 18-month window | Not listed |
| Lando Norris | https://landonorris.com/ | Awwwards SOTD 17 Nov 2025 + Developer Award, Site of the Year 2025 | Benchmark for interaction density with a working 3D hero | WebGL, GSAP, Webflow, three.js r174 |
| PSP Production | https://productionportugal.com/ | Awwwards SOTD 18 Nov 2026 | Film/commercial studio; gallery and parallax microinteractions without WebGL | GSAP, Webflow |

The pattern across them: GSAP is on nearly every listing; the studio portfolios lean on video and transitions more than real-time 3D.

---

## 3. Effects shortlist

| # | Effect | Source | Licence | Where it fits |
|---|---|---|---|---|
| 1 | Line-by-line masked headline reveal | GSAP SplitText (`mask: "lines"`) | GSAP Standard, free | Hero and every section heading |
| 2 | Shared-element morph, grid thumbnail to case-study hero | React `<ViewTransition name>` | Part of React (MIT) | Work index to project page |
| 3 | Signature wipe between routes (ink mask or frame-flip) | Own GSAP overlay; Codrops page-transition demos as reference | Own code; Codrops MIT | Route changes that are not thumbnail-to-hero |
| 4 | Speed-reactive marquee | React Bits Scroll Velocity, or Magic UI Marquee | MIT + Commons Clause; MIT | Client logos, discipline list (2D, 3D, cel, motion) |
| 5 | Magnetic button | React Bits Magnet | MIT + Commons Clause | Primary CTA, showreel play button |
| 6 | Cursor follower that becomes a "Play" / "View" label | Own code with `gsap.quickTo` | Own | Over project tiles and video |
| 7 | Image trail on pointer move | React Bits Image Trail (or Fancy Components) | MIT + Commons Clause; MIT | Hero or contact section, using stills or cel frames |
| 8 | Scroll-scrubbed cel sequence | GSAP `imageSequenceScrub` helper + ScrollTrigger | GSAP Standard | "Process" section showing rough to clean-up to colour |
| 9 | Line boil on logo and illustrations | SVG `feTurbulence` + `feDisplacementMap`, seed stepped at 12 fps | Own | Logo, section dividers, hand-drawn icons |
| 10 | Masked video reveal that expands to full bleed | React Bits Scroll Expand, or ScrollTrigger + `clip-path` | MIT + Commons Clause; own | Showreel block on the home page |
| 11 | Hover-to-play project tiles | Native `<video>` | Own | Work grid |
| 12 | Infinite draggable gallery | React Bits Circular Gallery or Dome Gallery (OGL) | MIT + Commons Clause | Stills archive, character sheets |
| 13 | Halftone / dither image treatment | React Bits Halftone Reveal, Dither; Magic UI Dither | MIT + Commons Clause; MIT | Team photos, image reveals, 2D-flavoured sections |
| 14 | Paper grain overlay stepped on twos | `postprocessing` Noise effect, or React Bits Noise | Zlib; MIT + Commons Clause | Global, very low opacity |
| 15 | Metaball / liquid blob | React Bits Meta Balls (OGL) | MIT + Commons Clause | Section transition or loader, used once |
| 16 | Particle text | React Bits Particle Text | MIT + Commons Clause | 3D discipline page headline or 404 |
| 17 | Flip grid filter | GSAP Flip | GSAP Standard | Filtering work by discipline |
| 18 | SVG shape morph | GSAP MorphSVGPlugin | GSAP Standard | Menu icon, discipline icons morphing into each other |
| 19 | Rive character with state machine | Rive runtime | MIT runtime; editor from $9/seat/month to drop splash | Mascot in nav or footer that reacts to hover and scroll |
| 20 | Toon-shaded 3D object with outline | drei `<Outlines>` + toon ramp material | MIT | 3D hero that still looks drawn |

---

## 4. Things to avoid

- Theatre.js, lamina, Barba.js, `@studio-freight/*`, `@vidstack/react`, `next-view-transitions`: stalled, archived, inapplicable or superseded (details above).
- Spline or Unicorn Studio embeds for the hero: multi-hundred-KB to multi-MB runtimes, paid plans to remove watermarks, and a look many other sites share.
- Scrubbing `<video>.currentTime` on scroll for long sequences, especially on mobile.
- Running both GSAP and Motion on the same element, or Lenis together with ScrollSmoother or CSS `scroll-behavior: smooth`.
- Motion's `whileInView` and ScrollTrigger both observing the same sections; pick one scroll system (ScrollTrigger).
- A WebGL canvas as the LCP element, or a preloader that blocks content behind asset loading.
- Scroll-jacking that changes scroll distance or direction; horizontal pinned sections longer than about three screens.
- Custom cursors on touch devices, and cursors that hide the native pointer without a focus-visible equivalent.
- The template components listed in 2.5 (aurora, beams, spotlight, sparkles, tilt cards, bento glow, typewriter headlines).
- Installing whole component libraries. Copy the three or four components used, read their dependencies, and strip what is not needed (some React Bits components pull in three for a small effect).
- Letting `three` float: `postprocessing` 6.39.6 refuses three 0.188 and fiber 9.8.2 refuses React 19.4.
- Redistributing React Bits or Animate UI components as a kit or template (Commons Clause), or building a no-code animation tool on GSAP.

---

## 5. Unverified items

- GSAP 4 beta contents and release timing.
- Tree-shaken sizes for `motion` (LazyMotion), `three`, `flubber`, `@react-three/rapier`.
- `next-transition-router` behaviour on Next 16.4; stability of gesture transitions and related React APIs.
- The persistent-canvas pattern details on Next 16 (no current primary source found).
- drei helper coverage under `WebGPURenderer`; drei's default decoder CDN paths.
- WebCodecs browser coverage; iOS Managed Media Source behaviour.
- Licence of Aceternity's free components; free-tier licence wording for Skiper UI and Hover.dev; 21st.dev terms; Eldora UI licence file.
- Component names quoted from memory for Fancy Components, Motion Primitives and Magic UI (other than Marquee and Dither).
- Pro prices for React Bits, Aceternity and Magic UI (from a third-party comparison, not the vendors).
- Vimeo plan names and prices.
- Motion descriptions of the reference sites (from award listings, not inspection); By-Kin and Mat Voyce awards (from a third-party article).

---

## 6. Sources

Registry: `npm view <pkg> version time.modified license peerDependencies` for every package named, and `npm pack` tarballs for the measured sizes, 1 Dec 2026.

- GSAP licence: https://gsap.com/community/standard-license/
- GSAP image sequence helper: https://gsap.com/docs/v3/HelperFunctions/helpers/imageSequenceScrub/
- Next.js view transitions guide: https://nextjs.org/docs/app/guides/view-transitions
- Next.js 16 upgrade guide: https://nextjs.org/docs/app/guides/upgrading/version-16
- React View Transitions in Next 16.4 (third party): https://fabwaseem.com/blog/react-view-transitions
- R3F v9 migration guide: https://r3f.docs.pmnd.rs/next/tutorials/v9-migration-guide
- three.js 2026 releases (third party): https://www.utsubo.com/blog/threejs-2026-what-changed
- State of three.js 2026 (third party): https://threejsresources.com/state-of-threejs
- Theatre.js repo: https://github.com/theatre-js/theatre
- lamina repo: https://github.com/pmndrs/lamina
- Rive pricing: https://rive.app/pricing
- React Bits licence: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md
- React Bits index: https://reactbits.dev/get-started/index
- Aceternity licence: https://ui.aceternity.com/licence
- Magic UI repo: https://github.com/magicuidesign/magicui
- Fancy Components repo: https://github.com/danielpetho/fancy
- Cult UI repo: https://github.com/nolly-studio/cult-ui
- Animate UI repo: https://github.com/imskyleen/animate-ui
- Motion Primitives: https://motion-primitives.com/
- coss ui (Origin UI): https://github.com/cosscom/ui
- Hover.dev licence: https://www.hover.dev/license
- Skiper UI pricing: https://skiper-ui.com/pricing
- Eldora UI repo: https://github.com/karthikmudunuri/eldoraui
- Library comparison (third party): https://snapcn.dev/best-shadcn-animation-libraries
- Codrops licence: https://tympanus.net/codrops/licensing/
- Codrops OPTIKKA frame sequences: https://tympanus.net/codrops/2025/10/16/creating-smooth-scroll-synchronized-animation-for-optikka-from-html5-video-to-frame-sequences/
- Unicorn Studio pricing: https://www.unicorn.studio/pricing
- Spline pricing: https://spline.design/pricing
- Mux pricing: https://www.mux.com/pricing
- Cloudflare Stream pricing: https://developers.cloudflare.com/stream/pricing/
- Vimeo bandwidth: https://help.vimeo.com/hc/en-us/articles/12426275404305-Bandwidth-on-Vimeo
- Award winners measured (third party): https://dappasol.com/guides/award-winning-websites/
- Award-winning sites of 2026 (third party): https://www.hontran.dev/blog/best-award-winning-websites-2026
- Awwwards Sites of the Month: https://www.awwwards.com/websites/sites_of_the_month/
- Awwwards Sites of the Day: https://www.awwwards.com/websites/sites_of_the_day/
- Awwwards listings: /sites/preymaker, /sites/auge-experience, /sites/lama-lama-2, /sites/santioni-spirits, /sites/ponpon-mania, /sites/oryzo-ai, /sites/brunos-portfolio, /sites/siena-film-foundation, /sites/lando-norris, /sites/psp-production, /sites/why-zero, /sites/terminal-industries, /sites/the-renaissance-edition (all under https://www.awwwards.com)
