# Keach Studio website: handover

Written 1 December 2026 for the studio and its developer. The site is built and tested but not live. This says what exists, what is needed to launch it, and what the studio still has to supply.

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

## To launch (developer)

1. **Host it.** Any host that runs Next.js 16 on Node 22 or later (`engines` in `package.json`). Vercel is the simplest.
2. **Turn on email for the brief form.** Create a Resend account, verify a sending domain, then set two environment variables:
   - `RESEND_API_KEY`
   - `BRIEF_FROM`, for example `Keach Studio website <briefs@keachstudio.com>`
   - Optional: `BRIEF_RECIPIENTS`, a comma-separated list. Without it, briefs go to `info@keachstudio.com` and `khalid@keachstudio.com` (`src/content/site.ts`).
   Until these are set the form shows "The brief did not send" and gives the visitor a ready-written email and a copy of their brief instead. **Send a real test brief after setting them: delivery has never been tested end to end.**
3. **Replace the logo.** `src/components/Logo.tsx` holds a mark redrawn by eye and a wordmark set in the site's text face. Swap in the official vector file.
4. **Flip the launch switch.** Set `launched: true` in `src/content/site.ts`. This removes "noindex" from every page and response, and adds the sitemap to `robots.txt`. Do it on the day the domain points at the new site, not before.
5. **Point the domain** at the host. Old WordPress addresses are redirected by `src/content/redirects.ts`.
6. **After launch:** submit `https://keachstudio.com/sitemap.xml` in Google Search Console, and check its "Pages" report for old addresses that were missed. The old site's sitemap was incomplete, so the redirect list was built from its navigation too.

## Still needed from the studio

| Item | Where it goes | Until then |
|---|---|---|
| Real projects: films, client names, permission to show | A Work page (not built), discipline pages, Houston page | Demonstrations and process carry the site |
| Team photographs | `team` in `src/content/site.ts`, Studio section | Names and roles only |
| Calendar booking link | `bookingUrl` in `src/content/site.ts` | "Book a call" dials the phone number |
| Social profile links | Footer | No social links are shown |
| A dedicated studio phone number | `phone` in `src/content/site.ts` | The current 866 number is used |
| Approval of all copy | `src/content/*.ts` | Everything is a first draft |
| A Texas litigator's read of the legal page and the legal article | `/legal-animation`, `/journal/how-legal-animation-is-prepared` | Published, by the client's decision, without that review |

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

To do at launch, in this order:

1. Settle the final phone number (the 866 number is interim) and business hours. Every listing must match the site exactly.
2. Decide whether clients can visit 5906 Jessamine St. If not, the Google Business Profile must be a service-area listing with the address hidden.
3. Set `launched: true`, deploy on keachstudio.com, and check `https://keachstudio.com/robots.txt` lists the sitemap.
4. Google Search Console and Bing Webmaster Tools: verify the domain and submit `/sitemap.xml`.
5. Google Business Profile, then Bing Places (import from Google), then Apple Business Connect.
6. Profiles: LinkedIn company page, YouTube or Vimeo channel carrying the films. Then add their addresses as `sameAs` on `organizationSchema` in `src/lib/seo.ts`, with `geo` coordinates from the verified Google pin.
7. Directory listings, which hold most of page one for broad terms such as "explainer video company": Clutch first, then DesignRush, The Manifest, Sortlist, GoodFirms.

Still needed from the studio (nothing was invented to fill these):

- A privacy policy and terms. The brief form collects personal details, and neither page exists yet.
- Team photographs and short biographies, and who wrote each journal article.
- The date each film was first released, if known. Until then each film carries the date it went up on this site (`WORK_PUBLISHED` in `src/content/work.ts`).
- Industrial or legal films that may be shown, and client names or testimonials where permission exists.
