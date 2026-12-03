# Keach Studio website: handover

Written 1 December 2026 for the studio and its developer. The site is built and tested but not live. This says what exists and, in the to-do list below, what is needed to launch it.

## What is built

| Area | Pages |
|---|---|
| Home | `/`: hero, four buyer doors, disciplines, demonstration, process, studio and team, cost, questions, closing brief question |
| Buyer pages | `/explainer-videos`, `/agency-partners`, `/industrial-3d-animation`, `/legal-animation` |
| Discipline pages | `/services`, `/2d-animation`, `/3d-animation`, `/motion-graphics`, `/character-and-cel-animation`, `/product-animation` |
| Studio | `/animation-studio-houston` |
| Journal | `/journal` and four articles |
| Brief | `/start-a-project`: four-step form, posting to `/api/brief` |

Four studio demonstrations, each labelled "Studio demonstration" and made in code for this site:

| Demonstration | Where |
|---|---|
| Exploded pump (3D) | Industrial page |
| Two-vehicle scenario (3D) | Legal page |
| Three-line explainer (2D, scroll-driven) | Explainer page |
| Bouncing-ball loop (drawn frames) | Agency and cel pages |

## To-do list before the site goes live

Updated 4 December 2026. The site is built and tested (163 browser tests, 56 unit tests) and runs as a private preview at https://studio-website.vercel.app/. Everything below needs the studio, its accounts or its decision. Tick items off here as they are done.

### Must be done before launch

- [ ] **Hosting.** Decided direction: Vercel, on the Pro plan (the free plan does not allow business sites). One Pro seat can also hold the studio's other custom-built sites. Move this project from the free preview account to the Pro one. Any other host must run Next.js 16 on Node 22 or later; ordinary shared hosting cannot.
- [ ] **Brief form email (not working yet: checked 3 December 2026, the live form answers "not configured", so no enquiry is delivered and visitors see the email fallback).** Create a Resend account, verify keachstudio.com as the sending domain, and set these on the host:
  - `RESEND_API_KEY`
  - `BRIEF_FROM`, for example `Keach Studio website <briefs@keachstudio.com>`
  - Optional: `BRIEF_RECIPIENTS`, a comma-separated list. Without it, briefs go to the addresses in `src/content/site.ts`.

  Until these are set the form shows "The brief did not send" and gives the visitor a ready-written email instead. **Send a real test brief afterwards: delivery has never been tested end to end.**
- [ ] **Privacy policy and terms.** Neither page exists, and the brief form collects personal details. Supply the text; the pages and footer links are then added.
- [ ] **A lawyer's read of the legal page and the legal article** (`/legal-animation`, `/journal/how-legal-animation-is-prepared`). They make no admissibility or outcome claims, but nobody qualified has read them.
- [ ] **Final phone number.** The 866 number is interim (`phone` in `src/content/site.ts`). Every listing made later must match it exactly, so settle it first.
- [ ] **Confirm the wording written on the studio's behalf:**
  - Supplied CAD is "converted and cleaned up, not rebuilt".
  - The agency page calls the studio a "white-label animation studio".
  - The film titles in `src/content/work.ts` are descriptive guesses, as is the service each film is filed under.
  - The process steps on each page, including "Shot list" on the legal page and "Timed boards" on the agency page.
- [ ] **Check the preview on real phones** (one iPhone, one Android). It has only been tested in emulated browsers.
- [ ] **Point keachstudio.com at the host**, replacing the WordPress site. Old addresses are redirected by `src/content/redirects.ts`.
- [ ] **Flip the launch switch** the same day: set `launched: true` in `src/content/site.ts`. This removes "noindex" from every page and adds the sitemap to `robots.txt`. Then check `https://keachstudio.com/robots.txt` lists the sitemap.

### Launch week

- [ ] **Google Search Console and Bing Webmaster Tools:** verify the domain, submit `https://keachstudio.com/sitemap.xml`, and check the "Pages" report for old addresses that were missed.
- [ ] **Google Business Profile.** First decide whether clients can visit 5906 Jessamine St; if not, make it a service-area listing with the address hidden. Then Bing Places (import from Google) and Apple Business Connect.
- [ ] **Social profiles:** a LinkedIn company page and a YouTube or Vimeo channel carrying the films. Their addresses then go in the footer and as `sameAs` on `organizationSchema` in `src/lib/seo.ts`, with `geo` coordinates from the verified Google pin.
- [ ] **Directory listings**, which hold most of page one for broad terms such as "explainer video company": Clutch first, then DesignRush, The Manifest, Sortlist, GoodFirms.

### Makes the site stronger, not blocking

- [ ] **Official logo as a vector file.** `src/components/Logo.tsx` holds a mark redrawn by eye.
- [ ] **Team photographs and short biographies**, and who wrote each journal article (`team` in `src/content/site.ts`).
- [x] **Calendar booking link** (`bookingUrl` in `src/content/site.ts`). Set on 3 December 2026 to the Calendly 30-minute link; every "Book a call" button, the footer, the brief page and the "Brief sent" screen open it in a new tab. Open the link once to confirm it is the right calendar. If emptied, "Book a call" dials the phone.
- [ ] **Client names and testimonials**, only with permission. None are shown.
- [ ] **The date each film was first released**, if known. Until then each carries the date it went up on this site (`WORK_PUBLISHED` in `src/content/work.ts`).
- [ ] **Industrial or legal films that may be shown.** The legal page shows none.
- [ ] **Real publish dates for the four journal articles.** All say 1 December 2026.

## Copy: what is confirmed and what is not

Stated because the client confirmed it: projects start at $5,000; a fixed price before work starts; an NDA before files are sent; the agency terms (no contact with the end client, source files handed over, no portfolio use without permission); most projects take one to three months; the studio has animated vehicle collisions, injuries and workplace incidents; the three named team members; the address.

Stated on the strength of the old site and the client's wish to sell globally, and worth a second look: "works with clients across the United States and abroad".

Draft process descriptions the client has not reviewed line by line: the four "How it runs" steps on each buyer page, the process section on the homepage, and all four journal articles. The cost and time articles describe working in approved stages; the legal article describes working from the record with the retained expert and keeping a list of what each element is based on. Check that each describes how the studio really works.

Nothing on the site claims past clients, results, awards, review ratings, guarantees or admissibility. Keep it that way: add proof only when it is real.

## Known limits

- **Not yet seen on a real phone.** On 1 December 2026 the 3D scenes were checked on a desktop graphics card (AMD Radeon RX 6800 XT, Chrome, 240 Hz screen). The checks covered the home hero, the disciplines section and the pump, collision, explainer and bouncing-ball demonstrations, in a 1440×900 window and a 390×844 phone-sized window. All of them held 240 frames a second, with no flicker. Layout faults found in that check were fixed. Check smoothness on a real phone, and on a laptop with built-in graphics, before launch.
- **The brief form's rate limit is a brake, not a wall.** It allows 5 briefs per address in 10 minutes, is held in memory per server instance, and relies on the address the host's proxy reports (`x-real-ip` or `x-forwarded-for`), which a determined sender can forge. If the host reports no address, nobody is limited. For a hard limit use a shared store, or put the endpoint behind a bot check.
- **Journal dates are fixed at 1 December 2026** in `src/content/journal.ts`. Update them to the real publication date at launch.
- **With scripts turned off** the site shows still artwork and all its text, with no 3D or scroll animation.
- **No Work or Lab page.** Old `/portfolio` links go to the homepage as a temporary redirect.
- **The old blog's one article was not carried over.** Its three addresses redirect to the journal temporarily.
- **Old addresses with a trailing slash take two hops** to reach their new page.
- **The email link in the form's fallback always uses the built-in recipients**, even if `BRIEF_RECIPIENTS` is set.
- **The sharing image uses a standard typeface**, not the site's headline face.
- **No analytics.** Add the studio's analytics, with a conversion event on a sent brief, when an account exists.

## Checks

```bash
npm test
```

```bash
npm run e2e
```

Unit tests cover the geometry, the brief validation and email, and the demonstration maths. Browser tests cover every page, the form, redirects, search settings, reduced motion, phones, and browsers without 3D. Three independent code reviews were carried out, covering everything in the repository, and their findings were fixed.

## Documents

- `docs/2026-12-01-keach-studio-website-design.md`: the approved design
- `docs/research/`: competitor, buyer-group and animation-library research
- `README.md`: how to run the project

## Work page

The Work page (`/work`), a strip of films on the homepage and a row of films on each
discipline page show 27 films from the studio's "Animation Portfolio" Drive folder.

- The studio cleared them on 2 December 2026 with this rule: any film carrying another
  studio's watermark or credit is not ours; the rest may be shown. Three were left out under
  that rule (see the note in `src/content/work.ts`). The films show client brands; no client
  is named in the site's own text, because none has been asked.
- A film shows only when its entry in `src/content/work.ts` has `cleared: true`. Set it to
  false to take one down. With none cleared, `/work` is a 404 and nothing links to it.
- Add a film: `node scripts/work-media.mjs <source file> <slug>` (needs ffmpeg) writes a
  still, a six-second silent loop and a 720p film to `public/work/<slug>/`; add the entry
  it prints to `src/content/work.ts`.
- The films live in the repository (about 150 MB). If the collection grows, move the full
  films to a video host (Mux or similar) and keep only stills and loops here.
- Preview uncleared films locally with `NEXT_PUBLIC_WORK_PREVIEW=1 npm run dev`. Never set
  that variable on the live site.

## Search and AI visibility (audited 3 December 2026)

Built into the site:

- Every page has its own title, description, canonical address, sharing image and site icon.
- Structured data on every page: the studio (organisation and local business as one entity, with the team), the website, the page and its breadcrumb trail; a `Service` on each service and buyer page; an `Article` on each journal piece; a `VideoObject` for every film shown on a page.
- `robots.txt` (after launch) welcomes every crawler and names the AI search and training crawlers. `/llms.txt` is generated from the site's own content.
- Each service and buyer page opens with an "In brief" statement written to be quoted on its own, with links to related pages and articles.
- Film stills load only as they near the screen, and the 3D library loads only on pages that have a 3D scene.

Nothing is indexed until `launched` is set to `true` in `src/content/site.ts`.

What is left to do at launch, and what the studio still has to supply, is in the to-do list at the top of this document. Nothing was invented to fill the gaps.
