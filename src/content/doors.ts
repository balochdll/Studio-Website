/**
 * The four buyer pages. Copy here is a first draft for the client to approve.
 * Nothing in it claims past clients, results, timelines or guarantees.
 */
export type DoorSlug = "explainer-videos" | "agency-partners" | "industrial-3d-animation" | "legal-animation";

export type Door = {
  slug: DoorSlug;
  nav: string;
  /** Who the page is for, as a short line on the homepage. */
  audience: string;
  metaTitle: string;
  metaDescription: string;
  color: string;
  /** Text colour that reads on the field colour. */
  on: "ink" | "paper";
  headline: string;
  summary: string;
  /** A plain statement of what this is, who it is for and what it costs, shown under the hero. */
  brief: string;
  /** Related pages, linked under that statement. */
  links: { href: string; label: string }[];
  /** Films from the Work page shown on this page, by slug, under this heading. Only cleared films appear. */
  filmsTitle?: string;
  films?: string[];
  steps: { title: string; body: string }[];
  questions: { q: string; a: string }[];
  /** Phrases the page must never use. Checked by a test. */
  mustNotSay: string[];
  demo?: "machine" | "scenario" | "explainer" | "cel";
  /** Set to false to take the page out of the site and its navigation. */
  published: boolean;
};

const allDoors: Door[] = [
  {
    slug: "explainer-videos",
    nav: "Explainers",
    audience: "Startups and product teams",
    metaTitle: "Animated explainer video production",
    metaDescription:
      "Animated explainer videos for startups and product teams. We write the script with you, then storyboard and animate in 2D, 3D or motion graphics.",
    brief:
      "An explainer video is a short animated film that makes a product or process clear in a minute or two. Keach Studio in Houston makes them for startups and product teams: the script is written with you and approved before anything is drawn, then come the storyboard and style frames, animation in 2D, 3D or motion graphics, and voice-over, music and delivery in sizes for your site, sales deck and social. You do not need to bring a script. Projects start at $5,000, with a fixed price before work starts.",
    links: [{ href: "/2d-animation", label: "2D animation" }, { href: "/3d-animation", label: "3D animation" }, { href: "/motion-graphics", label: "Motion graphics" }, { href: "/journal/2d-or-3d-animation", label: "Choosing between 2D and 3D" }, { href: "/journal/what-does-an-animated-video-cost", label: "What moves the price" }],
    filmsTitle: "Explainers we have made",
    films: ["erp-explainer", "smart-meter-explainer", "property-platform-explainer", "pellet-stove-explainer", "flexible-office-explainer", "frame-by-frame-explainer"],
    color: "var(--orange)",
    on: "ink",
    headline: "Explainer videos for products that take a paragraph to describe",
    summary:
      "If people need a demo call to understand what you sell, an animated explainer does that work for you. We write the script with you first, because a clear ninety seconds matters more than a pretty one.",
    steps: [
      { title: "Script", body: "We learn the product, then write the script. You approve the words before anything is drawn." },
      { title: "Storyboard and style", body: "Every shot sketched in order, plus two or three finished frames so you can see the look." },
      { title: "Animation", body: "2D, 3D or motion graphics, chosen for what the product needs rather than what is quickest." },
      { title: "Sound and delivery", body: "Voice-over, music and sound, then files sized for your site, your sales deck and social." },
    ],
    questions: [
      { q: "Do we need to bring a script?", a: "No. Bring what you tell customers on a call. We turn that into a script and you edit it until it is right." },
      { q: "Should it be 2D or 3D?", a: "Software and services usually read best in 2D or motion graphics. Physical products often need 3D. We will recommend one and say why." },
      { q: "What does it cost?", a: "Projects start at $5,000. Length, style and the number of scenes move the price. You get a fixed price before work starts." },
    ],
    mustNotSay: ["guarantee", "conversion rate", "ROI"],
    demo: "explainer",
    published: true,
  },
  {
    slug: "agency-partners",
    nav: "Agencies",
    audience: "Advertisers and agencies",
    metaTitle: "White-label animation studio for agencies",
    metaDescription:
      "A white-label production partner for advertisers and agencies: 2D, 3D, cel and motion graphics animation made to your boards and your schedule.",
    brief:
      "Keach Studio is a white-label animation production partner for advertisers and agencies. It produces 2D, 3D, hand-drawn cel, character and motion graphics animation from your boards and to your schedule, with style frames and a motion test before full production. Your agency stays the client contact: the studio does not contact your client unless asked, hands over the source files, and does not show the work in its portfolio without permission. It signs an NDA before you send anything. Projects start at $5,000.",
    links: [{ href: "/character-and-cel-animation", label: "Character and cel animation" }, { href: "/motion-graphics", label: "Motion graphics" }, { href: "/2d-animation", label: "2D animation" }, { href: "/3d-animation", label: "3D animation" }, { href: "/journal/how-long-does-animation-take", label: "Where the time goes" }],
    filmsTitle: "Campaign films we have made",
    films: ["finance-platform-campaign-1", "jelly-commercial", "smartwatch-billboard-spot", "game-launch-trailer", "animated-music-video", "ad-analytics-campaign"],
    color: "var(--magenta-deep)",
    on: "paper",
    headline: "Your boards, your client, our animators",
    summary:
      "When the idea is sold and the animation still has to be made, we are the production team. 2D, 3D, hand-drawn cel and motion graphics, built from your boards and delivered into your pipeline.",
    steps: [
      { title: "Brief", body: "You send boards, references and the schedule. We tell you what is achievable in the time and what it costs." },
      { title: "Look development", body: "Styleframes and a motion test, so you can show your client the direction before full production." },
      { title: "Production", body: "Animation in agreed stages, with review points that match your own client reviews." },
      { title: "Delivery", body: "Final files in the formats and cut-downs the campaign needs." },
    ],
    questions: [
      { q: "Which kinds of animation do you produce?", a: "2D, 3D, hand-drawn cel, character animation and motion graphics. We do not do stop motion." },
      { q: "Can you match an existing look?", a: "Yes. Send the reference or the earlier spots and we will show you a matching styleframe before you commit." },
      { q: "Who talks to our client?", a: "You do. We do not contact your client unless you ask us to, we hand over the source files, and we do not show the work in our portfolio without your permission. We sign an NDA before you send anything." },
      { q: "What does it cost?", a: "Projects start at $5,000. Send the boards and the deadline and you will get a fixed price." },
    ],
    mustNotSay: ["guarantee", "award-winning", "white-label rate"],
    demo: "cel",
    published: true,
  },
  {
    slug: "industrial-3d-animation",
    nav: "Industrial",
    audience: "Manufacturers and heavy industry",
    metaTitle: "Industrial 3D animation for manufacturers",
    metaDescription:
      "Industrial 3D animation for manufacturers and heavy industry: equipment modelled from your CAD, drawings or photos and animated to show how it works inside.",
    brief:
      "Industrial 3D animation shows how equipment and processes work where a camera cannot go. Keach Studio in Houston models machinery from your CAD, drawings or photographs, then animates the mechanism so buyers, operators and trainees can see inside it. Your engineers check a shot-by-shot storyboard before modelling starts. Without clean CAD, the studio models from drawings and measurements, which takes longer, and the quote says so. It signs an NDA before files are sent. Projects start at $5,000.",
    links: [{ href: "/3d-animation", label: "3D animation" }, { href: "/product-animation", label: "Exploded views and cutaways" }, { href: "/journal/how-long-does-animation-take", label: "Where the time goes" }, { href: "/journal/what-does-an-animated-video-cost", label: "What moves the price" }],
    filmsTitle: "Mechanisms we have animated",
    films: ["pellet-stove-explainer", "medical-device-film", "surgical-instrument-film"],
    color: "var(--teal)",
    on: "ink",
    headline: "Industrial 3D animation for equipment nobody can film inside",
    summary:
      "A camera cannot go inside a running pump, down a well or through a production line. We model your equipment in 3D from your CAD, drawings or photographs and animate how it works, so buyers, operators and trainees can see it.",
    steps: [
      { title: "Files and facts", body: "You send CAD, drawings or photographs and tell us what the animation has to prove." },
      { title: "Storyboard", body: "A shot-by-shot plan your engineers can check before any modelling starts." },
      { title: "Model and animate", body: "We build the model, set materials and lighting, then animate the mechanism and the process." },
      { title: "Review and deliver", body: "Your team checks the technical detail. We deliver video, stills and cut-downs." },
    ],
    questions: [
      { q: "Our designs are confidential. How is that handled?", a: "Tick the non-disclosure box in the brief. We sign an NDA before you send any files." },
      { q: "We do not have clean CAD. Is that a problem?", a: "No. We can model from drawings, photographs and measurements. It takes longer than working from CAD, and the quote will say so." },
      { q: "What does it cost?", a: "Projects start at $5,000. The number of parts, the length and the level of realism move the price." },
    ],
    mustNotSay: ["guarantee", "ISO certified", "trusted by"],
    demo: "machine",
    published: true,
  },
  {
    slug: "legal-animation",
    nav: "Legal",
    audience: "Law firms",
    metaTitle: "Legal and trial animation for law firms",
    metaDescription:
      "Illustrative animation for law firms, built from the case record and your retained expert's analysis, for trial, mediation and demand packages.",
    brief:
      "Legal animation, as Keach Studio makes it, is illustrative animation for trial, mediation, demand packages and depositions. It is a visual of what a witness or retained expert describes, built from the case record. It is not a simulation, which is an engineering calculation, but if your expert produces one the studio can visualise its output. Each shot is storyboarded so the expert can check it before animation begins, and a source list records where every position, speed and time came from. Whether an animation is admitted is the court's decision. The studio is an animation studio, not a forensic firm.",
    links: [{ href: "/journal/how-legal-animation-is-prepared", label: "How a legal animation is prepared" }, { href: "/3d-animation", label: "3D animation" }, { href: "/journal/what-does-an-animated-video-cost", label: "What moves the price" }],
    color: "var(--blue)",
    on: "ink",
    headline: "Legal animation built from the record and your expert",
    summary:
      "We are an animation studio, not a forensic firm. We turn what your witnesses and retained experts describe into a clear visual for trial, mediation or a demand package, and we keep a note of what every element is based on. We have animated vehicle collisions, injuries and workplace incidents.",
    steps: [
      { title: "Start from the record", body: "You send the reports, measurements, photographs and testimony the visual must follow." },
      { title: "Storyboard with your expert", body: "Each shot is planned on paper first, so your expert can check it before animation begins." },
      { title: "Animate, with sources noted", body: "We build the animation and a source list that says where each position, speed and time came from." },
      { title: "Revise as the case moves", body: "When an opinion changes, the animation changes with it, and the source list is updated." },
    ],
    questions: [
      { q: "Will the animation be admitted?", a: "That is the court's decision and we cannot promise it. We help by documenting what each part of the animation is based on, so you and your expert can explain it." },
      { q: "Is this a simulation?", a: "No. We make illustrative animation: a picture of what a witness or expert describes. A simulation is an engineering calculation. If your expert produces one, we can visualise its output." },
      { q: "Do we need an expert?", a: "For anything that shows how an event happened, plan on one. We work from their measurements and opinions, not our own." },
    ],
    mustNotSay: ["court-admissible", "win your case", "admissibility rate", "verdict", "guarantee"],
    demo: "scenario",
    // Client decision, 1 December 2026: this page stays on, including at launch.
    // A read by a Texas litigator is still recommended but no longer gates publishing.
    published: true,
  },
];

/** Published buyer pages only: navigation, the homepage and the footer all read this. */
export const doors: Door[] = allDoors.filter((d) => d.published);

export function getDoor(slug: string): Door | undefined {
  return doors.find((d) => d.slug === slug);
}
