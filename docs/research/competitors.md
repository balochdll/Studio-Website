# Competitor research: animation studio websites

Research date: 1 December 2026. Scope: 19 live sites in three tiers, plus 13 search queries.

**How this was gathered.** Every page was fetched with Firecrawl scrape (markdown plus raw rendered HTML). Titles, meta descriptions, H1s, headings, schema types and form field names were read from that HTML. Libraries were detected by pattern-matching the HTML (for example `gsap`, `_next/`, `lenis`), so a library loaded only inside a bundled script can be missed and a stray string can produce a false hit. Anything I did not see directly is marked **(inferred)**. I could not watch pages move, so hover, cursor and transition behaviour is inferred from markup unless stated. Search results came from Firecrawl web search with a US or Texas location set; it returns organic results only, with no map pack, ads or People-Also-Ask box.

---

## 1. Summary: the ten findings that matter most

1. **The strongest Houston competitor already runs the hybrid playbook, and it ranks first.** Motion Giraffx is position 1 for both "animation studio Houston" and "animation company Houston". Its site has a dedicated `/animation-studio-houston` page, a public pricing page with real figures ($15,000 to $45,000 typical, $60,000+ for larger work), a quote form with budget bands, Calendly booking, embedded Google reviews, and LocalBusiness, FAQPage, Service and VideoObject schema. It is built on Astro with GSAP and a canvas hero. This is the site to beat locally.
2. **Out-of-town companies win Houston searches with thin location pages.** Hatch Studios (Toronto), Infinity Animations, Cloud Animations, Split Arts and Nashbox all rank on page one for Houston queries with a templated city page. Hatch's Houston page shows Canadian client work. A real Houston studio with Houston clients, a Houston address and local case studies has an honest advantage none of them can copy.
3. **Service pages, not homepages, rank for service queries.** For "2D animation services", "3D animation services" and "product animation services", nine of ten organic results in each case are a dedicated service page, a marketplace (Fiverr, Upwork), a directory (Clutch, The Manifest) or a listicle. A homepage with 25 thin service cards cannot compete; a few deep service pages can.
4. **Head terms are not winnable and should not be targeted.** "Animation studio" and "animation company" return Wikipedia, Pixar, DreamWorks, Disney, Netflix Animation, Laika and Aardman. The realistic targets are service-plus-modifier and city-plus-service phrases.
5. **Craft studios lead with the work and almost nothing else.** BUCK, Giant Ant, Oddfellows, Ordinary Folk, Golden Wolf and The Line all open on a reel or full-bleed project films, follow with 7 to 24 featured projects, and end with an email address. None has a lead form, pricing, testimonials or review badges. Five of six have no FAQ.
6. **Conversion companies repeat one section order.** Demo Duck, Yum Yum, Wyzowl, Vidico and Explainify all run: outcome headline and two buttons, client logos, review rating, work or case studies with numbers, process, named testimonials, FAQ, final form or booking. Four of five put pricing or an estimate tool in the main navigation.
7. **Pricing transparency is now normal in the conversion tier and present in Houston.** Yum Yum's calculator returns ranges from $6,000–$15,000 up to $25,000–$62,000. Wyzowl states "from £2,000 ($2,700)". Vidico states plans from about $5,000 a month and per-minute ranges. Demo Duck and Motion Giraffx put budget bands in the contact form. Only the craft tier withholds numbers entirely.
8. **The case study page is where the two tiers differ most, and a hybrid can do both.** Craft case studies show credits by role, styleframes, process frames and making-of footage, with no results. Conversion case studies show the ask, the idea, a named client quote and metrics, with no credits or process art. No site studied combines the two.
9. **Video is self-hosted or on a professional stream, and it autoplays muted.** Mux (BUCK, Oddfellows, Giant Ant via FrameRate), self-hosted MP4/WebM (Ordinary Folk, The Line, Sandwich, Yum Yum, Vidico) and Wistia or Vimeo (Wyzowl, Demo Duck, Explainify). YouTube embeds appear mainly on the weaker local sites.
10. **The weak tier fails in the same few ways.** Keyword-stuffed headings, "best" and "top" claims in H1s, anonymous logo strips, AI-generated service illustrations, self-ranking listicles and stock templates. Austin Visuals' "Top 10 Animation Studios in Houston" lists itself first followed by names such as "Studio XYZ" and "Texan Toons" (I could not verify these are real studios), yet it ranks second. The bar for genuine, specific local content is low.

---

## 2. Per-site notes

### Tier 1: craft-led studios

#### BUCK — buck.co
| Field | Observed |
|---|---|
| Title / meta | `BUCK` / "BUCK is a global creative company that brings brands, stories, and experiences to life through art, design, and technology." |
| H1 / schema | No H1 on the homepage. No JSON-LD found. |
| Hero | No headline. The page opens on a full-width featured project film (muted autoplay; 2 of 3 `<video>` tags carry `autoplay`). No call-to-action button. |
| Homepage order | 1. Seven stacked featured project tiles, each with label "Work", title and one line. 2. Newsletter signup ("Sign up for our newsletter — all fam, no spam."). 3. Footer nav. |
| Navigation | Work, About, Contact, Careers, Games (separate site), Goods. |
| Work page | Filter row: Everything, 2D, 3D, Branding, Character, Event, Experience, Live Action, Social Good, Systems, Titles. Each item has a one-line descriptor and title. |
| Case study | H1 project name, long narrative intro, alternating films and titled text sections ("Strategy & Positioning"), then full credits under about 25 role headings. No metrics. |
| Trust / conversion | None in the usual sense. Contact page lists five offices, each with phone, a new-business email and a live local clock. No form. |
| Tech | Next.js, Sanity, Mux HLS video. Page transitions and hover previews: inferred, not observed. |

#### Giant Ant — giantant.ca
| Field | Observed |
|---|---|
| Title / meta | `Giant Ant` / "Hello, we're Giant Ant. A creative studio, a design shop, an animation house…" (duplicated in the tag). |
| H1 / schema | "Giant Ant is a creative studio. Art, design, animation & ideas." / WebSite only. |
| Hero | Static text H1, then project blocks. No reel button seen in markup. |
| Homepage order | 1. H1. 2. Ten alternating project blocks, each with a headline, a two-sentence blurb in the studio's voice and "See the project." 3. Footer: new-business email, address. |
| Navigation | Work, Play, About, Careers. |
| Case study | Title, one paragraph, the film, credits by role. Nothing else. |
| Trust / conversion | New-business email only. About page lists every team member by name. |
| Tech | Squarespace. Video through the FrameRate player (Mux stream). |

#### Oddfellows — oddfellows.tv
| Field | Observed |
|---|---|
| Title / meta | `Oddfellows - Builders of moving experiences` / the meta description is polluted by the video player's text. |
| H1 / schema | "Builders of moving experiences" / Organization, WebSite, WebPage, BreadcrumbList (Yoast). |
| Hero | Reel embedded with FrameRate. A "Reduce motion?" toggle, skip links and a jump-to-section menu sit at the very top of the page. |
| Homepage order | 1. H1 and reel. 2. Positioning statement ("We are a visual strategy and storytelling studio with over a decade of experience shaping ambitious brands."). 3. Work grid of 24 with filters All, Systems, Motion, Illustration, Storytelling; each tile has client, project name and one line. 4. Footer: "Learn our secret handshake", contact, jobs, newsletter. |
| Navigation | Work, Capabilities, Team, Community, About, Contact. |
| Service page | One Capabilities page: process ("Magic + Logic"), seven linked expertise areas, six linked industries. The capability and industry links filter the work. |
| Case study | Intro with one outcome sentence, eight embedded films, titled chapters each with an image carousel, capability tags, Credits, Related Work. |
| Trust / conversion | Client names carry it. Newsletter form (Mailchimp). No lead form. |
| Tech | WordPress with a custom theme, Lottie, Mux via FrameRate. |

#### Ordinary Folk — ordinaryfolk.co
| Field | Observed |
|---|---|
| Title / meta | `Ordinary Folk – Motion Design & Animation Studio, Vancouver` / "Vancouver motion design studio making motion graphics, explainer animation, brand videos, 2D and character animation for Google, Webflow and TED." |
| H1 / schema | "Hi. We are Ordinary Folk. We love good work." / Organization, WebSite, Service, OfferCatalog. Case studies add VideoObject. |
| Hero | Large text H1 with a "Play the reel" button. |
| Homepage order | 1. H1 and reel button. 2. Two links: Featured projects, Our motion design & animation process. 3. Eight featured projects. 4. "See all our projects". 5. Footer: email, phone, address, socials. |
| Navigation | Home, Work, Process, Play, About, Contact. |
| Work page | Grid of about 50 projects, client and title. No filters seen. |
| Case study | H1, "Play the animation", a fact row (Client, Year, Type, Duration), one paragraph, Credits by role, Styleframes & Process, Style Exploration, Next Project. |
| Process page | Four steps: Message, Design, Animation, Audio. |
| Trust / conversion | Contact page has no form. It names the executive producer for new business with a direct email, and describes what kind of client fits. |
| Tech | Webflow, Lottie, self-hosted MP4/WebM. Ten `<video>` tags on the homepage suggest hover previews (inferred). |
| Note | The best example in this tier of a craft site with search-aware titles and descriptions on every page. |

#### Golden Wolf — goldenwolf.tv
| Field | Observed |
|---|---|
| Title / meta | `Golden Wolf` / "Golden Wolf - Award-winning animation studio creating compelling content for global brands. Based in London and New York." |
| H1 / schema | H1 wraps the logo only. No JSON-LD. |
| Hero | Autoplay video, then "Golden Wolf. Multi-award-winning creative agency & animation studio, born in London and raised in New York." and "Fast food for your eyeballs." |
| Homepage order | 1. Hero film. 2. Two-sentence statement. 3. Featured Projects, 14 tiles with client and title. 4. Instagram marquee. 5. Footer with two offices. |
| Navigation | Work, Culture, Careers, About, Contact. |
| Tech | Next.js. A cursor class is present in markup (custom cursor, inferred). Homepage only was read. |

#### The Line — thelinestudio.com (thelineanimation.com redirects)
| Field | Observed |
|---|---|
| Title / meta | `Animation Studio London \| THE LINE Studio` / "We are a BAFTA-nominated animation studio based in London. We specialise in 2D animation, 3D animation, commercials, films, & games." |
| H1 / schema | "Highlights" / Corporation, PostalAddress. |
| Hero | Full-screen film with "Scroll to explore", a frame counter and safe-area overlays styled like an animation viewfinder. The header shows whether the studio is open right now. |
| Homepage order | 1. Three highlight projects. 2. The Studio: "The lowdown" paragraph. 3. Awards & Mentions (BAFTA, Annecy, Clio, D&AD, British Arrows and others, each linked to the awarding body). 4. Press list of 20 outlets. 5. A one-word pull quote from Guillermo del Toro. 6. Clients + Partners. 7. Showreel 2025 (1:26). 8. News. 9. "Let's Talk". 10. Footer with newsletter field. |
| Navigation | Home, Work, Entertainment, About, Feed, Podcast, Contact, Shop. |
| Work page | Titled "Index", 86 projects, Grid/List toggle, filters All, Branded, Entertainment. Each entry shows type, director, description and date. |
| Case study | Runtime and date, intro, director and client, the film, Overview, Behind the Scenes (a making-of film), Pre-production beatboards, Exploration concept art, The Crew (full credits), Next. |
| Trust / conversion | Awards, press and client lists. Contact page names a person per department, lists US reps, and has an FAQ including "How much for an animation?" (answered without figures). No form. |
| Tech | Nuxt, Lenis smooth scroll, custom cursor class, self-hosted and Vimeo video, `prefers-reduced-motion` handling. |

**Gunner — gunner.work.** Loads, but the homepage is now only a two-way split linking to a legacy studio archive and a school. Not useful as a model; not studied further.

### Tier 2: conversion-led explainer and commercial companies

#### Demo Duck — demoduck.com
| Field | Observed |
|---|---|
| Title / meta | `Animated Explainer Video Production Company - Demo Duck` / "Demo Duck is an explainer video company for animated video production, live action and mixed media, trusted by Rippling, GEICO and Google." |
| H1 / schema | "Your Video Production Partner" / Corporation, WebSite, WebPage, BreadcrumbList. |
| Hero | Text with three example films. Buttons: "See our work", "Meet the team". |
| Homepage order | 1. Hero. 2. Types of work: Animation, Live action, A bit of both. 3. Seven client partnership blocks (Rippling, GEICO and others), each linking to a long case study. 4. Explainer productions. 5. More to watch. 6. "Trusted by teams at leading brands", 12 logos. 7. "A few kind words", quotes with name, title and company. 8. Newsletter. 9. "Ready to make a video? Let's talk". |
| Navigation | Portfolio, Services, Company, Blog, Contact. |
| Architecture | `/capabilities/` (9 pages by video type), `/industries/` (3), partnership case studies, `/portfolio/` items, `/clients`, `/who-we-are`, `/partner` (contact), blog. |
| Work page | Two dropdown filters, Industry and Type. Each item tagged and linked with "View Work". |
| Case study | Organised around the client relationship over several years: who the client is, then one section per project with behind-the-scenes photos. |
| Lead form | First name, email, company, budget ($5,000–$15,000, $15,000–$30,000, $30,000–$50,000, $50,000+), details. Also an RFP email and a link to a "how to write a better RFP" guide. |
| Tech | WordPress, Yoast, Wistia and Vimeo, Lottie. |

#### Yum Yum Videos — yumyumvideos.com
| Field | Observed |
|---|---|
| Title / meta | `Animated Explainer Video Company \| Yum Yum Videos` / "Need an animated explainer video company that captivates audiences? Yum Yum Videos delivers engaging stories that make a strong impact. Start your project today!" |
| H1 / schema | "Animated Explainer Video Company That Delivers Results" / FAQPage, WebPage, WebSite, Person. Case studies use Article. |
| Hero | Headline, paragraph naming four clients, button "Get an Estimate in 1 Min", secondary "Watch Video". A top bar promotes the cost calculator. |
| Homepage order | 1. Hero. 2. Logo carousel. 3. Case studies (6). 4. Services across industries. 5. Awards (three Telly, MUSE Gold, NYX Gold). 6. Instant quote prompt. 7. "Meet Yum Yum Videos" with four reasons. 8. Client logos. 9. Testimonials: video plus eight named. 10. Press mentions. 11. "Tell Us About Your Project" form with a 30-minute call offer. 12. FAQ. |
| Navigation | Styles (4), Industries (8), Portfolio, Case Studies, Company (About, Process, Clients, Awards and Press), Get a Quote. |
| Work page | Industry tabs. Each tile shows length and industry. |
| Case study | Results-led H1 ("…During 36% YoY Growth and Its ~$6B Market Debut"), fact row (service, style, industry), History, a named quote linked to a Clutch verified review, Results in large numerals, Challenge, Solution, press coverage, Why It Worked, Approach. |
| Pricing | Multi-step calculator: goal, recommended video type, quantity, script needed, then email. Returns one of five ranges from $6,000–$15,000 to $25,000–$62,000. |
| Lead form | First name, last name, email, website, job position, goal, video count, script needed, budget, comments. Calendly booking. |
| Tech | WordPress, Rank Math, WP Rocket, HubSpot, YouTube embeds, self-hosted hero MP4. |

#### Wyzowl — wyzowl.com
| Field | Observed |
|---|---|
| Title / meta | `Animated Explainer Video Production Company \| Wyzowl` / "Wyzowl are one of the world's market leading animated video production companies. We've created 4,000+ videos for 2,000+ companies in 40+ countries." |
| H1 / schema | "The Explainer Video Company" / Organization, WebSite, WebPage. Service pages add Service, FAQPage, BreadcrumbList. |
| Hero | Headline, a sentence on fixed prices, fixed turnarounds and unlimited revisions, buttons "See Pricing" and "Watch Video", then "Rated 5 stars" with Clutch and Google badges. |
| Homepage order | 1. Hero. 2. 19 client logos. 3. What we make: Explainer, Demo, Testimonial. 4. "Explainer videos are our thing…". 5. "Peace of mind guarantee", five promises. 6. Customer quotes. 7. Pricing section with enquiry form. 8. Eight FAQs. |
| Navigation | Video types (mega menu: types, use cases, 11 industries), Tools, Data, Wall of love, Pricing. |
| Service page | What is it, styles, 13 examples, process (Script, Design, Sound, Animation), why choose us, resources, testimonials, FAQ, pricing form. |
| Pricing | The pricing page shows no figures and gates them behind a form. The explainer page FAQ states "from £2,000 ($2,700)". |
| Lead magnets | Annual video marketing statistics report, free sound-effects kit. |
| Tech | Astro, Wistia and Vimeo, Jotform. |

#### Vidico — vidico.com
| Field | Observed |
|---|---|
| Title / meta | `Explainer Video Company for SaaS & Tech \| Vidico` / "Vidico is an explainer video production company for SaaS and tech brands. 2,000+ campaigns. 1.5B+ views. 920+ brands. Monthly subscription plans." |
| H1 / schema | "The creative production team for growing tech brands." / Organization, FAQPage, Service, OfferCatalog, Product, Person. |
| Hero | Top banner: "Performance Guaranteed. Beat your last ad by 10%, or get your investment back." Headline, buttons "Get an estimate in 1-min" and "See our work →", then "4.9 stars out of 100+ reviews". Autoplay background film. |
| Homepage order | 1. Hero. 2. "Full-stack creative production that compounds in value", five points. 3. "Proven results", three named client quotes. 4. Video type list (13). 5. "Everything you need…". 6. Client logos. 7. FAQs. 8. "Start with a free video script" offer. |
| Navigation | Our videos, Services (mega menu in four groups, about 17 items), Expertise, Success stories, Blog, About, Pricing, Get in touch. |
| Architecture | About 20 service pages, 4 industry pages, 3 location pages, case studies, an explainer cluster (cost, examples, SaaS, website), pricing, quiz, annual report, newsletter, referral programme. |
| Work page | Filters for industry (30+ values) and video type (20+), plus search. |
| Case study | Client name, one-paragraph summary with the headline metric, named quote, The Ask, The Results (bulleted metrics), The Idea, Collaboration, related work, contact. |
| Pricing | No price table. A two-minute quiz returns a range. A service page states plans "start around $5,000 a month" and gives per-minute ranges. |
| Tech | WordPress, Rank Math, Calendly, Typeform, Hotjar, self-hosted and Vimeo video. |

#### Explainify — explainify.com
| Field | Observed |
|---|---|
| Title / meta | `Explainer Video Production Agency \| Explainify` / "Explainer video company creating animated informational videos, product explainers, and brand storytelling videos for top results." |
| H1 / schema | "Animated Videos for Hard-To-Explain Products" / ProfessionalService, Organization, FAQPage, GeoCoordinates. |
| Hero | Headline, one sentence, a film thumbnail, buttons "Book A Call" and "Get A Quote". |
| Homepage order | 1. Hero. 2. Named five-star reviews. 3. Value statement. 4. "14+ years". 5. Process promise. 6. "We get your tech". 7. Buyer's-journey video types. 8. Success stories with one number each (5x conversions, 23% lift, 311% ad click-through). 9. How it works in three steps, naming the person you will speak to. 10. Six video styles. 11. Project picker. 12. Free strategy call. 13. Six FAQs. 14. Inline calendar booking. 15. Blog posts. |
| Navigation | Solutions (5), Industries (4), Explore (Process, Blog, Portfolio), Get A Quote. |
| Lead form | First, last, email, company, website, project, notes, guests, inside a pick-a-time booking flow. HubSpot. |
| Tech | WordPress, Elementor, GSAP, Swiper, Vimeo, Hotjar. |

#### Sandwich — sandwich.co
| Field | Observed |
|---|---|
| Title / meta | `Sandwich: video production company for technology brands` / "Hello. We're Sandwich. We make commercials. The kind people like. We're a Los Angeles video production company making launch and explainer films for technology companies since 2009." |
| H1 / schema | "Hello. We're Sandwich." / Organization, WebSite, WebPage, BreadcrumbList. |
| Hero | Short text, then a film with "Click for sound". The page states its own search sentence and adds "That sentence is for the robots. Hi, robots." |
| Homepage order | 1. Hero. 2. "This should be simple." 3. Nine work tiles. 4. "We got numbers too." linking to case studies. 5. A section of off-brand work. 6. Footer. |
| Navigation | Work, Clients, About, Contact, Get in touch. Work categories: Featured, TV Spots, Explainers, Testimonial, Brand, Animation. |
| Case studies | A single "Numbers" page: per client a paragraph, the film, two or three large metrics and a named quote. |
| Contact | Email only, with a "What to expect" paragraph and FAQ links. |
| Tech | WordPress, self-hosted video (27 `<video>` tags on the homepage; hover previews inferred). |
| Note | The clearest example of a company that keeps a strong voice and still shows results. |

### Tier 3: Houston and Texas competitors in local search

#### Motion Giraffx — motiongiraffx.com (Houston)
| Field | Observed |
|---|---|
| Title / meta | `3D Animation & Motion Graphics Company \| Motion Giraffx` / "Motion Giraffx is a B2B animation studio producing 3D animation, 2D motion graphics, and video production for energy, industrial, and technology brands." |
| H1 / schema | "Marketing in Motion" / LocalBusiness, FAQPage, VideoObject, ItemList, BreadcrumbList, Person, OpeningHoursSpecification. |
| Hero | Animated headline over a canvas element. Buttons "Request a Quote" and "View Our Portfolio". Trust line: "Texas-based. Award-winning. Trusted by SLB, American National, and other industry leaders." with Telly and HBMA logos. |
| Homepage order | 1. Hero. 2. Featured Projects (reel plus five, tagged by service). 3. Design Philosophy. 4. Client logos. 5. "From Concept to Conversion", nine services and solutions. 6. "Measurable Results", embedded Google reviews. 7. "Your Success is Our Story". 8. Call to action. 9. FAQ. 10. "Set a Story in Motion — Book A Consultation". |
| Architecture | `/services/` (4), `/solutions/` (7), `/industries/` (3: energy, manufacturing, aerospace), portfolio case studies, pricing, request-a-quote, appointment, `/animation-studio-houston`, blog, careers. |
| Location page | H1 "A Houston animation studio, working since 2014." Sections on why local matters, four Houston-area projects, local client list, reviews, local FAQ. Specific and well written. |
| Case study | The Client, The Project, The Challenge, The Result, The Final Product, then a contact form. No credits or process art. |
| Pricing | Public page, H1 "How much does animation cost?", real ranges, cost drivers, "We're a great fit if / We may not be ideal if", FAQ. |
| Lead form | Services (multi-select), timeline, budget ($3,000–$7,000 up to $50,000+), email, phone (optional), description. Calendly and a phone number alongside. |
| Tech | Astro, GSAP, Three.js r134 with a canvas element on the homepage, custom cursor class, Vimeo. Page transitions not confirmed. |

#### Hatch Studios — hatchstudios.com (Toronto, ranking for Houston, Dallas and Austin)
| Field | Observed |
|---|---|
| Title / meta | Houston page: `Animation Studio in Houston - Hatch Studios` / "Hatch Studios is a premier video production studio rated among the best animation studios in Houston, Texas." |
| H1 / schema | "Animation Studio In Houston" / LocalBusiness, Organization, BreadcrumbList. |
| Page order | Intro, 12 service cards, six work samples, explainer section, quote form, three reasons, one testimonial, FAQs, "Other Texas Areas We Work In". |
| Weakness | The homepage says "leading animation & motion graphics studio in Toronto, Canada". Work shown on the Houston page is for Ontario clients. The scraped homepage H1 was a Vimeo embed error message. |
| Lead form | Name, email, message. |
| Tech | WordPress, Yoast, Contact Form 7, YouTube. |

#### Austin Visuals — austinvisuals.com (Austin)
| Field | Observed |
|---|---|
| Title / meta | `Full-Service 3D Animation Studio \| 2D & 3D Animation Services` / "Experience professional 3D animation services with Austin Visuals…" |
| H1 / schema | "Best Animation Studio Specializing in 3D Animation" / Service, Offer, Place, WebSite. |
| Homepage order | Eight service tabs (illustrations carry "AI-generated" alt text), Why Choose Us, medical animation, clients, testimonials, "Professional Animation Services in Texas", newsletter, quick contact form. |
| Architecture | More than 100 pages: services, niches (forensic, oil and gas, medical, architectural), city pages for Houston and Dallas, a pricing article, an FAQ page, and many listicles that rank the company first. |
| Weakness | Volume over quality. The Houston "Top 10" names studios I could not verify. Stock WPBakery layout. |

#### Industrial3D — industrial3d.com (Houston, Tulsa, New Orleans, Dallas)
| Field | Observed |
|---|---|
| Title / meta | `3D Animation & VR/AR Services \| Industrial3D` / "Looking for the BEST animation production company? Look no further than Industrial3D…" |
| H1 / schema | "VIRTUAL and VISUAL SOLUTIONS" / Organization, AggregateRating, OfferCatalog, GeoCoordinates. |
| Homepage order | Six service cards, From the CEO, Recent Projects, The Team (first names with photos), Featured Clients, Get a Free Quote form, Locations. |
| Architecture | Service pages plus more than a dozen "3D animation in [city]" pages for cities where no office is listed. |
| Lead form | Name, email, phone, company, checkbox group, message. |
| Tech | WordPress, Elementor, Slider Revolution, YouTube. |

#### Paper Brain — paperbrain.net (Houston)
| Field | Observed |
|---|---|
| Title / meta | `Paper Brain Productions, LLC - Hand Crafted Animation Production in Houston, Texas` |
| H1 / schema | "Paper Brain Makes Hand-crafted Animation" followed by "for Amazon Studios, Disney, HBO, Netflix, and you?" / none. |
| Site | Home, About, Awards, Projects, Campaigns, Internship, Contact. A long chronological list of projects, including Sesame Street segments and Houston World Cup 2026 spots. |
| Assessment | Real craft credentials and real Houston work, but no service pages, no schema and no lead path beyond a contact page. Ranks fourth on brand and locality alone. |

#### Infinity Animations — infinityanimations.com/animation-studio-houston
| Field | Observed |
|---|---|
| Title / H1 | `Best Animation Studio in Houston - Infinity Animations` / "Top Animation Studio In Houston" |
| Page | Nineteen H2 sections that repeat the city keyword, anonymous logos, pricing plans at $499, $799 and $999, live chat, one heading misspelling the city as "Huston". No schema. |
| Assessment | A template location page for a low-cost vendor. It ranks third to fourth for Houston queries. |

**Powerhouse Animation — powerhouseanimation.com (Austin).** Ranks first for "animation company Texas" on reputation (Castlevania, Blood of Zeus). Title: `Video Game, 2D, Advertising Animation Company Austin and Los Angeles | Powerhouse Animation`. The homepage is a reel, 17 featured works and a careers prompt. The H1 picked up by the scraper was a video player control label, and the meta description is effectively empty. Entertainment-led; not a direct competitor for marketing buyers.

---

## 3. Patterns

### Sections nearly every strong site has
- A hero that shows moving work within the first screen, either a reel or a featured film.
- Six to fourteen featured projects on the homepage, each with client name, project name and one line of context.
- Named clients, as logos or as plain text.
- A work index with category filters.
- Individual project pages with their own URL, title and description.
- A short statement of who the studio is and where it is based.
- A direct route to a named human or a new-business email.

### Sections only the craft tier has
- Full credits by role on every project.
- Styleframes, beatboards, concept exploration and making-of footage.
- Self-initiated work kept apart from client work ("Play", originals, short films).
- Awards from industry bodies with links to the source, and press mentions.
- A distinctive voice in microcopy, plus interface details taken from the craft (The Line's frame counter and safe-area marks).
- Accessibility controls for motion (Oddfellows' "Reduce motion?" toggle; `prefers-reduced-motion` on The Line).
- Careers and freelancer routes treated as first-class navigation.

### Sections only the conversion tier has
- An outcome-focused H1 containing the search phrase.
- Two hero buttons: one to pricing or an estimate, one to watch work.
- Review ratings with Clutch or Google badges close to the hero.
- Pricing, a calculator or a budget selector.
- Case studies with metrics and a named, titled client quote.
- A numbered process of three or four steps.
- A guarantee or risk-reversal statement.
- FAQ sections with FAQPage schema.
- Service, industry and sometimes location pages built for search.
- Lead magnets: annual reports, RFP guides, free scripts, sound kits.
- Calendar booking embedded on the page.

### What the weak and local tier does badly
- Superlatives in headings ("Best", "Top", "Premier") with nothing to support them.
- The same service list repeated on every page instead of depth on any one.
- Location pages with no local work, no local address and swapped city names.
- Anonymous logo strips and unattributed testimonials.
- Stock or AI-generated imagery on a site selling custom visuals.
- YouTube embeds with default chrome instead of a controlled player.
- Self-ranking listicles.
- No credits, no process art and no evidence of who made the work.
- Page-builder sameness: Elementor, WPBakery and Slider Revolution layouts that look like each other.

---

## 4. Recommended page list and homepage order

This is for a studio that wants craft credibility and lead conversion together. The reasoning is mine, drawn from the patterns above.

### Page list

| Page | Why |
|---|---|
| Home | Shows the work first and routes buyers to a quote. |
| Work (index with filters by discipline and industry) | Every strong site has one; filters let a buyer find work like theirs. |
| Case study pages, 8–12 at launch | The one page type where combining craft detail and results would be unique. |
| Services hub | Replaces the 25 thin cards with a short overview linking to deep pages. |
| 2D animation | Service pages are what rank for service queries. |
| 3D animation | Same; also the strongest local demand given Houston's industrial base (inferred from competitor positioning). |
| Motion graphics | Distinct search demand and a distinct buyer. |
| Explainer videos | The highest commercial-intent phrase in the set. |
| Product animation | Mostly marketplaces and specialists rank; a credible studio page can enter. |
| Character and cel animation | Few commercial competitors; signals craft. |
| Industries: 3–4 pages only where real work exists | Motion Giraffx, Wyzowl and Yum Yum all use them; do not invent ones without case studies. |
| Animation studio in Houston | The only location page that is true. Model it on local projects, local clients and the team, not on a template. |
| Process | Craft and conversion tiers both have one; it answers the top pre-sales question. |
| Pricing | Now expected; Motion Giraffx already publishes ranges locally. |
| About / Studio (team, credits, tools) | Named people are a trust signal the template competitors cannot fake. The tools grid belongs here, small, not on the homepage. |
| Play / Lab | Self-initiated work is the craft tier's proof of taste. |
| Journal | For cost, process and comparison articles that answer buyer questions. |
| Contact / Start a project | Short form with budget band, plus calendar and a named contact. |
| Careers / freelancers | Keeps talent enquiries out of the sales form. |

Not recommended: city pages for places with no office or client work, and one page per minor service variant.

### Homepage section order

| # | Section | One-line reason |
|---|---|---|
| 1 | Hero: muted autoplay reel, a plain headline that names what the studio does and where, two buttons ("Start a project", "Watch the reel") | Craft sites prove quality in the first second; conversion sites give two clear actions. Do both. |
| 2 | Client logo row with one line of review rating | Fastest trust signal; every conversion site puts it directly under the hero. |
| 3 | Featured work, 6–8 projects with hover preview, client, title, discipline tag | The core of every craft homepage and the strongest sales argument. |
| 4 | What we make: 5–6 disciplines linking to service pages | Replaces the 25 cards and gives search engines and buyers clear routes. |
| 5 | One case study in depth: the problem, a process frame, the film, one result, a named quote | Shows the combined craft-plus-results format no competitor has. |
| 6 | Process in four steps | Reduces uncertainty; four steps reads better than seven. |
| 7 | Studio: a short paragraph, team photo, Houston location, awards | Local and human proof that out-of-town rankers cannot match. |
| 8 | Testimonials, 3–4, each with name, title and company | Two anonymous quotes are not enough; named ones are standard. |
| 9 | Pricing guidance: typical ranges and what drives cost, linking to the pricing page | Qualifies leads and matches what the local leader already offers. |
| 10 | FAQ, 5–6 questions | Captures question searches and supports FAQ schema. |
| 11 | Closing call to action: short form or calendar, plus a direct email and phone | Every conversion site ends this way; craft sites end with an email. Offer both. |

Technical notes that follow from the research: host video on Mux, Bunny or self-hosted MP4/WebM with poster images, not YouTube embeds; give every case study its own title, description and VideoObject schema; add LocalBusiness, Service and FAQPage schema; honour `prefers-reduced-motion`.

---

## 5. Keyword map

"What ranks" lists the organic results returned on 1 December 2026. Positions shift, and the tool does not show the map pack.

| Target phrase | Page that should target it | What currently ranks on page one |
|---|---|---|
| animation studio Houston | Houston location page, supported by the homepage | Motion Giraffx (homepage), Austin Visuals (listicle), Infinity Animations (location page), Paper Brain (homepage), Hatch Studios (location page), Nashbox (location page), an Instagram profile, a directory |
| animation company Houston | Same page | Motion Giraffx, Austin Visuals listicle, Hatch, Infinity, The Manifest directory, Split Arts and Cloud Animations location pages, ProductionHub directory |
| explainer video company Houston | Explainer service page with a Houston section | TruScribe location page, Motion Giraffx explainer page, The Manifest, Clutch, small agencies, a LinkedIn post, a Facebook group question |
| animation company Texas | Homepage and About | Powerhouse Animation, Brazen Animation, Wikipedia, Austin Visuals listicle, Motion Giraffx, The Manifest, ProductionHub, Reel FX |
| 3D animation studio Dallas / Austin | Not a priority; only with real work there | Janimation, Reel FX, Hatch location pages, Austin Visuals, Perfect Form, Industrial3D city page, directories |
| 2D animation services | 2D animation service page | Stepico, Hatch, Tadapix, Cloud Animations and others (all service pages), two Quora threads, one Reddit thread, two listicles |
| 3D animation services | 3D animation service page | Seven service pages from small studios, Clutch and The Manifest directories, one listicle |
| product animation services | Product animation service page | Fiverr and Upwork category pages, Quince Media, Alden Studios, PinkSquare, two listicles, one Reddit post |
| explainer video company | Explainer service page | Exact-match domains (explainervideocompany.com, videoexplainers.com) with prices in the description, four listicles, Explainly, Epipheo, a Reddit thread |
| motion graphics studio | Motion graphics service page | Studio homepages (Buff Motion, Laundry, FEVR, BIEN), School of Motion and Superside listicles, two service pages |
| cel animation studio | Character and cel animation page | A Kasra Design listicle, one service page (Pigeon Studio), Calabash homepage, the rest are collector and history sites. Low commercial competition. |
| animation studio / animation company | Do not target | Wikipedia, Pixar, DreamWorks, Disney, Netflix Animation, Sony, Illumination, Laika, Aardman |
| how much does animation cost (per minute) | Pricing page and a journal article | Guide articles from studios and ProductionHub, one Reddit thread; every title contains the year or "per minute" |

### Phrasing patterns in ranking titles
- Service pages: "[Service] Services" then a qualifier, such as "for Business", "for Brands" or "in USA".
- Local pages: "Animation Studio in [City]" or "[City] Animation Studio for …".
- Homepages that rank: "[Primary service] & [secondary service] Company | Brand".
- Listicles: "Top 10", "Best", a number and the current year.
- Descriptions that stand out state a price, a turnaround or named clients ("Fixed pricing from $2400", "trusted by Philips, Mackie and ADI").

### Question patterns observed
The search tool does not return Google's People-Also-Ask box. These are questions seen as ranking Q&A results or as FAQ headings on ranking pages.
- How much does an explainer video cost? How much does animation cost per minute?
- How long does it take to create an animated video?
- What is included in the price?
- Should I choose 2D or 3D animation?
- What does your process look like?
- How many revisions can I make?
- Do you write the script, or do I need to provide one?
- Will the video match our brand and style?
- Which studio provides the best 2D animation services?
- Does the studio only work in Texas? What industries do you work with?
- Why use animation instead of live action?

---

## 6. Limits and sites not read

- **Not attempted:** Hornet, Psyop, Epipheo, Kasra Design, Thinkmojo. Twelve to fourteen sites were asked for; nineteen were read, so these were left out.
- **Read but not useful:** Gunner (homepage is a two-link splitter).
- **No site blocked Firecrawl.** Direct fetching from the sandbox was refused by the network proxy, so everything went through Firecrawl.
- **Homepage only:** Golden Wolf, Powerhouse, Paper Brain, Austin Visuals (plus one listicle), Industrial3D (plus one city page).
- **Scrape artefacts:** Hatch's and Powerhouse's H1s and Oddfellows' and Giant Ant's meta descriptions contain text injected by embedded video players. I report them as scraped.
- **Not measured:** search volumes, keyword difficulty, backlinks, page speed, Google Business Profile and map-pack positions.
- **Not observed:** any animation, hover or transition behaviour in motion.

---

## 7. Source URLs

**Craft tier**
- https://buck.co · https://www.buck.co/work · https://www.buck.co/work/jpmorgan-payments · https://www.buck.co/contact
- https://www.giantant.ca · https://www.giantant.ca/about · https://www.giantant.ca/opentable-find-a-restaurant
- https://oddfellows.tv · https://oddfellows.tv/capabilities · https://oddfellows.tv/work/figma
- https://www.ordinaryfolk.co · https://www.ordinaryfolk.co/work · https://www.ordinaryfolk.co/process · https://www.ordinaryfolk.co/project/google-doodle-salsa · https://www.ordinaryfolk.co/contact
- https://goldenwolf.tv
- https://www.thelineanimation.com · https://thelinestudio.com/work · https://thelinestudio.com/work/hero-marvel-snap · https://thelinestudio.com/contact
- https://gunner.work

**Conversion tier**
- https://demoduck.com · https://demoduck.com/portfolio · https://demoduck.com/rippling-video-production-partnership · https://demoduck.com/partner
- https://www.yumyumvideos.com · https://www.yumyumvideos.com/portfolio · https://www.yumyumvideos.com/case-studies/docusign · https://www.yumyumvideos.com/styles/2d-explainer-videos · https://www.yumyumvideos.com/video-cost-calculator
- https://www.wyzowl.com · https://www.wyzowl.com/pricing · https://www.wyzowl.com/explainer-videos
- https://vidico.com · https://vidico.com/our-videos · https://vidico.com/pricing · https://vidico.com/case-studies/ninjaone · https://vidico.com/services/animation-video-production
- https://www.explainify.com · https://www.explainify.com/portfolio · https://www.explainify.com/solutions/explainer-videos
- https://www.sandwich.co · https://www.sandwich.co/numbers · https://www.sandwich.co/contact

**Texas tier**
- https://motiongiraffx.com/ · https://motiongiraffx.com/animation-studio-houston · https://motiongiraffx.com/pricing · https://motiongiraffx.com/services/3d-animation · https://motiongiraffx.com/portfolio/industrial-3d-animation-lamons · https://motiongiraffx.com/request-a-quote
- https://hatchstudios.com/ · https://hatchstudios.com/animation-studio-in-houston/
- https://austinvisuals.com/ · https://austinvisuals.com/animation-studios-in-houston/
- https://industrial3d.com/ · https://industrial3d.com/houston-3d-company
- https://paperbrain.net/
- https://infinityanimations.com/animation-studio-houston
- https://www.powerhouseanimation.com/

**Search queries run (Firecrawl web search)**
- Houston location: "animation studio Houston", "animation company Houston", "animation company Texas", "explainer video company Houston"
- Dallas location: "3D animation studio Dallas". Austin location: "3D animation studio Austin"
- US location: "animation studio", "animation company", "2D animation services", "3D animation services", "explainer video company", "motion graphics studio", "product animation services", "cel animation studio", "how much does an animated video cost per minute"

**Other ranking pages cited from search results (not scraped)**
- https://themanifest.com/video-production/3d-animation/agencies/houston
- https://clutch.co/agencies/video-production/explainer/houston
- https://splitarts.com/locations/animation-studio-in-houston/
- https://www.cloudanimations.com/animation-studio-houston
- https://www.nashboxstudios.com/houston-animation-studio
- https://truscribe.com/feeds/service/explainer-video-company-houston
- https://www.kasradesign.com/top-15-cel-animation-studios-to-follow/
- https://explainervideocompany.com/ · https://videoexplainers.com/
- https://quincemedia.com/ · https://www.fiverr.com/gigs/product-animation · https://www.upwork.com/services/3d-product-animation
- https://stepico.com/services/2d-animation-services/ · https://tadapix.com/2d-animation/
- https://en.wikipedia.org/wiki/List_of_animation_studios
