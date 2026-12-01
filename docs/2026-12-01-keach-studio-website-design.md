# Keach Studio website rebuild: design

Date: 1 December 2026
Status: approved by the client on 1 December 2026. Launch target: as soon as possible. Demonstration art is made in code for now; the studio may supply art later. Repository, hosting, WordPress and Search Console access are deferred to the client's developer.

## 1. Intent

Replace keachstudio.com with a new site, built from scratch, that does three jobs:

1. **Proves the studio can animate**, by being a piece of animation itself: 2D, 3D, cel-style and motion graphics, with transitions between every page.
2. **Turns four kinds of B2B buyer into enquiries**, each through a page written for them.
3. **Can be found in search**, which the current site cannot: its homepage carries a `noindex, nofollow` tag and the title "Home - keachstudio".

### Who it is for (as stated by the client)

| Buyer | What they want | What convinces them |
|---|---|---|
| Startups and product companies | A product or process explained | Clear thinking, a visible process, a price they can plan around |
| Advertisers and agencies | A partner to produce animation for them: 2D, 3D, cel, motion graphics (no stop motion) | Craft, range, reliability, confidentiality |
| Manufacturers and heavy industry | Products modelled and animated in 3D | Technical accuracy, working from CAD, NDA |
| Law firms | Scenarios animated to support a case | Accuracy, working from the record and experts, discretion, deadlines |

Reach is global. Houston is stated as where the studio is based, not as the main selling point.

### The constraint that shapes everything

The studio has little finished work on hand to show today. More is being gathered. The client chose a mix: **the site demonstrates the craft itself, and leads with process**, with real projects added as they arrive.

## 2. Goals, non-goals, anti-goals

**Goals**
- A visitor from any of the four groups reaches a page about their problem within one click of the homepage.
- One primary action everywhere: **Start a project** (a short brief form). One secondary: **Book a call**.
- Every page is readable by search engines as text, with its own title, description and structured data.
- The site stays fast on a mid-range phone and usable with animation turned off.
- Real work can be added later without redesign.

**Non-goals**
- Stop-motion services.
- A full public price list. Only a starting figure and budget bands (see section 7).
- City pages for places the studio is not based in.
- A new logo. The logo stays; the colours around it are extended.
- Online payment, client login, or a project portal.

**Anti-goals (these make it a failure even if it works)**
- Invented proof: client logos, testimonials, case studies, metrics or awards that are not real. The current site's two testimonials ("David M.", "Rachel L.") and its marketing-tool logo strip do not carry over unless the client confirms them with full names and companies.
- Demo pieces that a visitor could mistake for client work.
- Animation that hides the content, blocks scrolling, or makes the page slow.
- A homepage that reads like the current one: 25 thin service cards and generic claims.

## 3. Approaches considered

| Approach | For | Against |
|---|---|---|
| **A. Custom-coded site (Next.js, Three.js, GSAP)** | No ceiling on 3D, scroll animation or page transitions; fast; full control of SEO markup; content in plain files | Content edits are made in files (or by asking for them) until a visual editor is added |
| B. Rebuild on WordPress with a custom theme | Keeps the editor the team knows | Elementor and plugin weight fight animation performance; 3D and page transitions are awkward; this is how the current site got where it is |
| C. Webflow or Framer | Visual editing; good built-in interactions | Custom 3D and frame-level control are limited; monthly platform cost and lock-in; cannot be built or tested from this workspace |
| D. Astro static site with interactive islands | Very light pages; the top Houston competitor uses it | A 3D canvas that persists across page changes, and heavy interactivity, are simpler in Next.js |

**Chosen: A.** The client left the choice to the builder. The brief asks for heavy animation of every kind, which is exactly where B and C run out of room.

## 4. Creative direction

**The idea: one subject, every medium.** The logo is a burst of coloured palm fronds. That burst becomes the site's recurring subject, shown passing through the studio's pipeline: pencil rough, cel line, flat 2D shape, 3D form. Each frond colour is assigned to one discipline, so colour tells the visitor where they are.

| Element | Decision | Reason |
|---|---|---|
| Logo | Kept as is. A light-on-dark version of the wordmark is added | Client instruction; dark sections need it |
| Palette | Built from the logo: teal `#20B4A1` (existing primary), blue `#2A92C9`, plus the logo's pink, orange and yellow as discipline accents, on an ink-black and paper-white base | Client allowed experimenting with the logo colours |
| Light and dark | Dark "screening room" for work and craft sections; paper-white for reading, legal and industrial pages | Moving images read best on dark; sober buyers need a calm page |
| Type | A characterful display face for headings with a plain sans for text. The current site uses Degular and Inter; final faces chosen at the prototype stage | Licences must be checked before committing |
| Tone of copy | Plain and specific. Says what is made, for whom, how long it takes | The current copy is generic and repeats "connects and converts" |

This is the builder's proposal. The client had no strong reference sites. **The first thing built is a homepage prototype for the client to react to (section 10), before the rest is made.**

## 5. Pages

### Launch set

| Page | Purpose | Main search target |
|---|---|---|
| Home | Show the craft, route the four buyers | Brand; "animation studio Houston" in support |
| Explainer videos | Door for startups and product companies | explainer video company / production |
| Agency partners | Door for advertisers and agencies (white-label production) | white label animation studio; animation production partner |
| Industrial 3D animation | Door for manufacturers and heavy industry | industrial animation; 3D product animation for manufacturers |
| Legal animation | Door for law firms | legal animation services; trial animation |
| Services hub | Short overview that links to the pages below | — |
| 2D animation | Discipline page | 2D animation services |
| 3D animation | Discipline page | 3D animation services |
| Motion graphics | Discipline page | motion graphics studio |
| Character and cel animation | Discipline page | cel animation studio (low competition) |
| Product animation | Discipline page | product animation services |
| Work | Index of projects and studio demonstrations, filterable | — |
| Case study template | Combines craft (styleframes, process, credits) and results (brief, quote, numbers). Published only when a real project exists | Project and client names |
| Lab | The studio demonstrations built for this site, clearly labelled | — |
| Process | How a project runs, in four stages | animation process questions |
| Studio | Who the studio is, tools (small), Houston | — |
| Animation studio in Houston | The one honest location page | animation studio Houston; animation company Houston |
| Start a project | Brief form and call booking | — |
| Journal | Articles answering buyer questions (cost, timelines, 2D vs 3D) | question searches |
| Privacy, Terms, 404 | Required pages; the 404 is animated | — |

The 25 service cards on the current site collapse into the five discipline pages. Steps such as blocking, rigging and rendering move into the Process page, where they belong.

Old URLs (`/services/2d-animation/`, `/about-us/`, `/portfolio/`, `/blogs/` and others) are redirected to their new equivalents.

### Homepage sections, in order

| # | Section | What the visitor sees | Why |
|---|---|---|---|
| 1 | Hero | The palm burst as a live 3D piece that changes medium as the visitor moves; a headline saying what the studio makes; **Start a project** and **See what we make** | Proves craft in the first second without needing a showreel. A reel replaces or joins it when one exists |
| 2 | Four doors | Startups, agencies, industry, law firms, each a card with its own motion | Gets each buyer to their page in one click |
| 3 | Disciplines | A pinned scroll sequence: the same subject as 2D, cel, motion graphics and 3D | Shows range, which is what agencies are buying |
| 4 | Work and demonstrations | Up to six tiles with video on hover. Demonstrations carry a visible "Studio demonstration" label | Honest substitute for a thin portfolio |
| 5 | Process | Four stages drawn on as the visitor scrolls: brief and script, storyboard and style, animation, sound and delivery | The process-led half of the chosen mix |
| 6 | Studio | Short paragraph, the team, Houston | Human proof that template competitors lack |
| 7 | Proof | Named testimonials and client logos. **Hidden until real ones are supplied** | No invented proof |
| 8 | What it costs | "Projects start at $5,000" and what moves the price | Qualifies leads; client-approved figure |
| 9 | Questions | Five or six real buyer questions | Captures question searches |
| 10 | Close | The brief form's first step, plus email and phone | Ends on the action |

### The four buyer pages

Each follows the same skeleton (the problem in the buyer's words, a demonstration, how the work runs for them, what it costs to start, their questions, the form) but differs where the research says it must. Source: `keach-research/verticals.md`.

| Page | What is specific to it | What it must not say |
|---|---|---|
| Explainer videos | Script-first process; who writes the script; typical lengths; how many revision rounds | Invented results such as conversion uplifts |
| Agency partners | The promises agencies look for: no contact with the end client unless invited, unbranded review links, NDA before files, source files handed over, and no portfolio use without permission. **Each promise is published only if the client confirms the studio actually works that way** | A "partner rate" or capacity claim the studio has not agreed |
| Industrial 3D animation | Working from CAD (accepted file formats listed), review by the client's own engineer at storyboard and animatic, NDA and confidentiality, energy and manufacturing subjects that are hard to film. Houston's energy sector is the natural local angle | Named industrial clients that are not real; per-minute price competition with offshore vendors |
| Legal animation | Positioned as **a production studio that builds visuals from the case record and the retained expert's analysis**, not as a forensic firm. Explains what the visual is for (trial, mediation, demand package, deposition), how sources and assumptions are documented, and how revisions follow the expert. Long, plain answers to the questions lawyers ask: admissibility, animation versus simulation, whether an expert is needed, cost, timing | Admissibility rates, "court-admissible", "win your case", verdict or settlement figures, or the word "simulation" for illustrative work. Specialist competitors lead with billion-dollar results; a studio without that record should not imitate them |

The legal page should be read by a Texas litigator before launch. That review is outside this build.

The brief form changes with the buyer chosen in its first step: industrial enquiries are asked about CAD availability and file formats; legal enquiries are asked for the firm, the type of matter, what the visual is for and the date needed.

## 6. Studio demonstrations

Original pieces built in code for this site. Each is labelled "Studio demonstration", uses a fictional subject, and lives on its buyer page and in the Lab.

| Demonstration | For | What it is |
|---|---|---|
| Exploded machine | Industrial page | An interactive 3D assembly (for example a pump or valve) that comes apart on scroll, with cutaway and labelled parts |
| Product explainer | Explainer page | A short scroll-driven 2D sequence explaining a made-up software product |
| Line-boil loop | Cel page, agency page | A frame-by-frame styled character or object loop, drawn "on twos" with a hand-drawn line wobble |
| Scenario reconstruction | Legal page | A neutral top-down vehicle scenario with a timeline scrubber, speed and distance readouts and camera changes. Marked illustrative, not based on any case |
| Kinetic title | Motion graphics page, hero | The palm burst and type animated as a motion-graphics piece |

**Limit to be clear about:** these are web animation made in code. They show the kind of thinking and finish the studio sells, but they are not the studio's production work in After Effects, Toon Boom or Maya. True hand-drawn character animation in particular cannot be faked in code; the line-boil loop is a stylised stand-in. As real projects arrive they take priority over demonstrations on every page.

## 7. Conversion

- **Primary action:** Start a project. A short multi-step brief: which of the four buyers you are, what you need, timeline, budget band, contact details. Optional file upload and an NDA request tick-box.
- **Budget bands start at $5,000** (client decision). Proposed bands: $5,000–$10,000, $10,000–$25,000, $25,000–$50,000, $50,000+, "not sure yet". The bands above the first are the builder's proposal.
- **Secondary action:** Book a call, using the studio's calendar tool.
- A fixed **Start a project** button in the navigation on every page.
- Phone and email visible in the footer and on the contact page.
- Each buyer page ends with that buyer's most likely objection answered, then the form.
- No response-time promise, turnaround claim or guarantee is written unless the client supplies it.

## 8. Search

- Remove the `noindex` block; add a sitemap and robots file.
- A unique title, description and heading for every page, written from the keyword map in `keach-research/competitors.md` (and the follow-up research on legal, industrial and agency terms).
- Broad terms such as "animation studio" are not targeted; they belong to Pixar and Wikipedia. Targets are service-plus-qualifier phrases and the Houston phrases.
- Structured data: Organization and LocalBusiness (Houston address), Service on each service page, FAQPage where questions appear, VideoObject on every video, breadcrumbs.
- All copy is real page text, not text drawn inside a 3D canvas, so search engines and screen readers can read it.
- Video is self-hosted or on a professional player with poster images, not YouTube embeds.
- Social sharing images for every page; an `llms.txt` file for AI search tools.
- Speed targets: main content visible within 2.5 seconds on a mid-range phone; no layout jumps.

## 9. Motion and build

| Area | Decision |
|---|---|
| Framework | Next.js 16 with React 19, TypeScript and Tailwind CSS 4 |
| 3D | Three.js (WebGL renderer) through React Three Fiber and drei; one canvas shared across pages so 3D can carry through page transitions. `three` is pinned, because the 3D helper libraries only support a narrow version range |
| Scroll and timeline animation | GSAP 3 with ScrollTrigger, SplitText, Flip and MorphSVG (all now free for commercial sites); smooth scrolling with Lenis |
| 2D and cel-style | SVG, and canvas image sequences scrubbed by scroll for frame-by-frame work; a stepped SVG "line boil" filter at 12 frames a second for the hand-drawn look; toon-shaded outlines so 3D can look drawn. Lottie or Rive where the studio supplies its own exported animation |
| Page transitions | React's built-in view transitions for thumbnail-to-page morphs, plus a signature colour wipe built from the palm fronds, in the colour of the destination page. Browser back and forward do not animate; that is a platform limit |
| Small interactions | Masked line-by-line headline reveals, magnetic buttons, a cursor that becomes a "Play" or "View" label on desktop, video preview on hover, a filterable work grid that rearranges itself, halftone and paper-grain treatments |
| Effect components | UI basics from shadcn/ui; individual effects taken from React Bits and Fancy Components where they fit, restyled so they do not look off-the-shelf |
| Deliberately avoided | Gradient-blob and aurora backgrounds, beams, spotlight and tilt cards, sparkles, typewriter headlines, glowing bento grids. These are the marks of a template site |
| Video | Short muted loops and hover previews are self-hosted; long-form reel and case-study films use Mux (free up to 100,000 delivery minutes a month) once there are films to host |
| Content | Plain files in the project (pages, case studies, journal). A visual editor can be added later |
| Accessibility | Everything works with "reduce motion" switched on; keyboard and screen-reader usable; contrast checked |
| Low-power devices | Heavy 3D is swapped for a video or still on phones and weak GPUs |
| Hosting | Vercel proposed. Needs the client's account |
| Forms | Sent to the studio's inbox through an email service. Needs the client's choice of destination address |
| Analytics | Page and form-submission tracking. Needs the client's analytics account |

Exact library versions and the shortlist of effects come from the library survey in `keach-research/animation-stack.md`.

## 10. Order of work

1. **Prototype for sign-off:** homepage hero, the four doors, one demonstration, and the page transition. The client reacts to the look before anything else is built.
2. Design system, full homepage, Start a project form.
3. The four buyer pages and their demonstrations.
4. Discipline pages, Process, Studio, Houston, Work, Lab.
5. Search work: titles, structured data, redirects, sitemap, journal starter articles.
6. Launch checks: speed, accessibility, forms, redirects, then switch the domain.

## 11. What the builder needs from the client

| Needed | When | If missing |
|---|---|---|
| A GitHub repository (empty is fine). Deferred: the client's developer will handle it | Before launch | Work is kept as a local git repository and handed over as a zip file after each milestone |
| The logo as a vector file (SVG, AI or EPS) | Step 1 | The logo is traced from the website image, at lower quality |
| Real projects: video files, client names, permission to show | Ongoing | Demonstrations and process carry the site |
| Team names, roles, photos | Step 4 | Studio section stays brief |
| Whether the studio has done legal animation, and how it works with attorneys and experts | Step 3 | Legal page is written cautiously and makes no experience claims |
| Which agency-partner promises are true: NDA before files, source files handed over, no end-client contact, no portfolio use without permission | Step 3 | Only the ones confirmed are published |
| Which CAD formats the 3D team accepts, and whether a client engineer reviews work in progress | Step 3 | The industrial page describes the process in general terms |
| Typical timelines and revision rounds per type of project | Step 3 | No timeline or revision figures are stated |
| Calendar booking link; inbox for form submissions | Step 2 | Form shows a confirmation only |
| Hosting, domain and analytics access | Step 6 | Site cannot go live |
| A target launch date, if there is one | Now | Work proceeds in the order of section 10 with no deadline |
| Access to the current WordPress admin and Google Search Console | Step 5 | Redirects are planned from a crawl alone, without traffic or link data |
| Confirmation of phone, address and social links | Step 2 | Current footer details are reused; dead social links are dropped |

## 12. Calls made by the builder (correct any that are wrong)

| Topic | Call | Reason |
|---|---|---|
| Who makes the demonstration art | The builder makes it, in code: procedural 3D models, vector drawings, generated frames. Drawn frames or 3D models from the studio's own artists replace them whenever supplied | Nothing in the build waits on the studio. Studio-made art would look better and be truer to what is sold |
| Launch in stages | Stage one goes live with Home, the four buyer pages, Start a project, Privacy and Terms, the redirects and the search fixes. Discipline pages, Work, Lab, Process, Studio, Houston and Journal follow | Gets the `noindex` problem fixed and leads flowing sooner |
| File uploads | No upload in the form at launch. The form says files are requested afterwards by secure link. The NDA tick-box only flags that the enquirer wants one before sharing anything | Email cannot safely carry CAD files or case material, and private file storage is a project of its own |
| Legal page release | Built with its own on/off switch. **Client decision, 1 December 2026: the page stays on, including at launch.** A litigator's read is still recommended | The page carries the most risk of a wrong claim |
| Existing blog and portfolio | The current site's pages are inventoried by crawling it. Posts worth keeping are moved and tidied; the rest redirect to the nearest new page. Existing portfolio items are not carried over unless the client confirms they are the studio's own work and cleared to show | One portfolio image has a stock-library style filename |
| Copy | The builder drafts all copy; the client approves it page by page. Four journal articles at launch, on cost, timeline, 2D versus 3D, and how legal animation is prepared | Keeps content from becoming the bottleneck |

## 13. Left to the builder

Component structure, file layout, exact easing and timing values, which specific open-source effects are used, image and video compression, and test approach.
