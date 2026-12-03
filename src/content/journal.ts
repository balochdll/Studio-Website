import { site } from "./site";

/**
 * Journal articles. Each answers a question buyers ask before they get in touch.
 * Drafts for the client to approve. They state general facts about how animation
 * is made, plus only what the studio has confirmed about itself.
 */
/** `art` names a drawing in components/Drawing.tsx, shown beside the block. */
export type Block = { heading?: string; art?: string; paragraphs?: string[]; list?: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  /** ISO date the article was first published. */
  published: string;
  intro: string;
  /** A wide drawing under the introduction; names a drawing in components/Drawing.tsx. */
  art?: string;
  blocks: Block[];
  /** Pages worth reading next. */
  related: { href: string; label: string }[];
};

export const articles: Article[] = [
  {
    slug: "what-does-an-animated-video-cost",
    title: "What does an animated video cost?",
    description:
      "What moves the price of an animated video: length, style, how much is designed or modelled from scratch, and revisions. Keach Studio projects start at $5,000.",
    published: "2026-12-01",
    intro: `Our projects start at ${site.startingPrice}, and you get a fixed price before any work begins. What moves a project above the starting figure is the same at every studio, and knowing it helps you brief well and compare quotes fairly.`,
    blocks: [
      {
        heading: "Length",
        paragraphs: [
          "Animation is made second by second, so a longer film is more work, though not in exact proportion: the design and modelling done at the start are shared across the whole film. The cheapest saving on any project is a tighter script.",
        ],
      },
      {
        heading: "Style",
        paragraphs: ["Some ways of animating take far longer than others for the same second of screen time. Roughly, from least work to most:"],
        list: [
          "Motion graphics: type, icons and shapes.",
          "2D animation with designed scenes and simple characters.",
          "3D animation, where everything on screen has to be modelled, textured, lit and rendered.",
          "Hand-drawn cel animation, where the movement is redrawn many times a second.",
        ],
      },
      {
        heading: "How much has to be made from scratch",
        paragraphs: [
          "A film built from your existing brand assets, or from CAD models you already have, starts further along than one where every character, scene or part must be designed first. If you have assets, say so in the brief.",
        ],
      },
      {
        heading: "Voice, music and versions",
        paragraphs: [
          "A professional voice-over, licensed or composed music, subtitles, translations and cut-downs for social channels all add to the price, and translated or re-cut versions can add a good deal. List them up front so the price covers them.",
        ],
      },
      {
        heading: "Changes after approval",
        paragraphs: [
          "Changing the script after animation has started means redoing finished work. It is much cheaper to change words on a page or sketches on a storyboard than moving pictures, which is why it pays to approve each stage before the next begins.",
        ],
      },
      {
        heading: "How to get an accurate price",
        paragraphs: ["Tell us four things and we can quote properly:"],
        list: ["What the film has to explain or sell, and to whom.", "Roughly how long it should be.", "Any film whose look you like.", "The date you need it."],
      },
    ],
    related: [
      { href: "/start-a-project", label: "Start a project" },
      { href: "/journal/2d-or-3d-animation", label: "Should it be 2D or 3D?" },
    ],
  },
  {
    slug: "how-long-does-animation-take",
    title: "How long does an animated video take to make?",
    description:
      "Most animation projects take one to three months. Here is where the time goes, stage by stage, and what speeds a project up or slows it down.",
    published: "2026-12-01",
    intro: `Most of our projects take ${site.typicalTimeline}. People are often surprised that a ninety-second film needs weeks, so here is where the time goes.`,
    blocks: [
      {
        heading: "Brief and script",
        paragraphs: [
          "Before anything is drawn, the film is written. A script fixes what is said and, just as important, what is left out. This stage is quick to do and slow to agree, because it is where everyone on your side has an opinion. Settle it properly and everything after runs faster.",
        ],
      },
      {
        heading: "Storyboard and style",
        paragraphs: [
          "The storyboard shows every shot as a sketch, in order. Styleframes show what the finished film will look like. Together they are the plan: once you approve them, you know what you are getting.",
        ],
      },
      {
        heading: "Animation",
        paragraphs: [
          "This is the long stage. In 2D, each scene is designed, then moved. In 3D, things are modelled, rigged, animated, lit and rendered, and rendering alone can take hours of computer time per shot. In hand-drawn work, an animator typically produces twelve drawings for each second.",
        ],
      },
      {
        heading: "Sound and delivery",
        paragraphs: ["Voice-over is recorded, music and sound effects are added, and the film is exported in the sizes you need."],
      },
      {
        heading: "What speeds a project up",
        list: [
          "One person on your side who gives the final yes.",
          "Feedback collected into one list per stage, not sent in pieces.",
          "Existing brand assets or CAD files supplied at the start.",
          "A shorter film.",
        ],
      },
      {
        heading: "What slows it down",
        list: ["Script changes after the storyboard is approved.", "New reviewers joining late.", "Waiting on legal or compliance sign-off that was not planned for."],
      },
      {
        heading: "If you have a fixed date",
        paragraphs: ["Tell us at the start. A trade show or a launch date changes how the film is planned: sometimes a simpler style delivered on time is the right answer."],
      },
    ],
    related: [
      { href: "/journal/what-does-an-animated-video-cost", label: "What does an animated video cost?" },
      { href: "/start-a-project", label: "Start a project" },
    ],
  },
  {
    slug: "2d-or-3d-animation",
    title: "2D or 3D animation: which does your film need?",
    description:
      "How to choose between 2D and 3D animation: what each is good at, how long each takes to make, and when a film should mix the two.",
    published: "2026-12-01",
    intro: "The choice between 2D and 3D is about your subject, not about which looks more impressive. Here is how we decide.",
    art: "compare-2d-3d",
    blocks: [
      {
        heading: "Choose 2D when the subject is an idea",
        art: "idea",
        paragraphs: [
          "Software, services, money, data and processes have no physical shape. 2D lets us invent one: a diagram that moves, a character who stands in for your customer. It is clear, it is quicker to make, and it is easy to keep on brand.",
        ],
      },
      {
        heading: "Choose 3D when the subject is a thing",
        art: "object",
        paragraphs: [
          "If people need to understand an object, how it is built, how its parts move, what happens inside it, then 3D shows it honestly from any angle. This is why manufacturers and engineers often need 3D.",
        ],
      },
      {
        heading: "Three questions that settle it",
        art: "three-questions",
        list: [
          "Does the audience need to see the real shape of something? If yes, 3D.",
          "Do you already have CAD models? If yes, 3D starts cheaper than you might think.",
          "Is the message about a benefit more than a mechanism? If yes, 2D usually says it faster.",
        ],
      },
      {
        heading: "Mixing them",
        art: "mix",
        paragraphs: [
          "Many films use both: a 3D product with 2D labels and diagrams over it, or a 2D story that cuts to a 3D shot of the product. The storyboard stage is where that is worked out.",
        ],
      },
      {
        heading: "What about hand-drawn?",
        art: "character-and-cel-animation",
        paragraphs: [
          "Hand-drawn cel animation is the choice when a character has to act and the drawing itself is part of the appeal. It takes the longest, so it is usually used for short spots or for a sequence inside a longer film.",
        ],
      },
    ],
    related: [
      { href: "/2d-animation", label: "2D animation" },
      { href: "/3d-animation", label: "3D animation" },
      { href: "/character-and-cel-animation", label: "Character and cel animation" },
    ],
  },
  {
    slug: "how-legal-animation-is-prepared",
    title: "How a legal animation is prepared",
    description:
      "How an animation for trial or mediation is built from the case record and the retained expert's analysis, and what attorneys should have ready first.",
    published: "2026-12-01",
    intro: "An animation made for litigation is built differently from a marketing film. Its job is to show what a witness or expert will say, and nothing more. This is how we approach one. It is a description of our process, not legal advice.",
    blocks: [
      {
        heading: "It starts from the record",
        paragraphs: [
          "We work from what you send: reports, measurements, photographs, scene diagrams and testimony. We do not decide how an event happened. Where the record does not answer a question, we ask you and your expert, and we do not fill the gap ourselves.",
        ],
      },
      {
        heading: "The expert checks the plan before anything moves",
        paragraphs: [
          "Every shot is drawn as a storyboard first. Your retained expert reviews it against their analysis: positions, speeds, timings, sight lines. Corrections at this stage cost little. Corrections after animation cost a lot.",
        ],
      },
      {
        heading: "What each element is based on",
        paragraphs: [
          "As we build the animation we keep a list of what each element is based on: which measurement set a distance, which report gave a speed, which photograph a vehicle's colour. Anything generic and not taken from the record, such as a plain background, is listed as that.",
        ],
      },
      {
        heading: "Illustration, not simulation",
        paragraphs: [
          "What we make is an illustration of an opinion. A simulation is a calculation performed by an engineer using physics software. If your expert produces one, we can turn its output into clear pictures, but the analysis is theirs.",
        ],
      },
      {
        heading: "Whether it is admitted is the court's decision",
        paragraphs: [
          "No studio can promise that an animation will be admitted. What we can do is keep the animation faithful to the testimony it illustrates, and document where everything in it came from, so that you and your expert can explain what it is based on.",
        ],
      },
      {
        heading: "What to have ready",
        list: [
          "The expert's report, or a date by which it will exist.",
          "Scene measurements, photographs and any diagrams.",
          "What the visual is for: trial, mediation, a demand package or a deposition.",
          "The date you need it, with time allowed for the expert to review.",
        ],
      },
      {
        heading: "What we have animated",
        paragraphs: ["We have animated vehicle collisions, injuries and workplace incidents."],
      },
    ],
    related: [
      { href: "/legal-animation", label: "Legal animation" },
      { href: "/start-a-project?who=legal", label: "Start a legal brief" },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
