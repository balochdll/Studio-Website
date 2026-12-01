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

1. **Host it.** Any Node 22 host that runs Next.js 16. Vercel is the simplest.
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

Draft process descriptions the client has not reviewed line by line: the four "How it runs" steps on each buyer page, the process section on the homepage, and the legal article's account of working from the record with the retained expert.

Nothing on the site claims past clients, results, awards, review ratings, guarantees or admissibility. Keep it that way: add proof only when it is real.

## Known limits

- **Not seen on a real graphics card.** Everything was checked in software rendering. Check the 3D scenes for smoothness on a real laptop and phone before launch.
- **The brief form's rate limit is per server instance** (5 briefs per address in 10 minutes, held in memory). It slows casual flooding. For a hard limit use a shared store, or put the endpoint behind a bot check.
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

Unit tests cover the geometry, the brief validation and email, and the demonstration maths. Browser tests cover every page, the form, redirects, search settings, reduced motion, phones, and browsers without 3D. Two independent code reviews were carried out and their findings fixed; the last pieces added after the second review (the journal and the final two demonstrations) have tests but were not part of either review.

## Documents

- `docs/2026-12-01-keach-studio-website-design.md`: the approved design
- `docs/research/`: competitor, buyer-group and animation-library research
- `README.md`: how to run the project
