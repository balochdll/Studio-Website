import type { DoorSlug } from "./doors";
import { site } from "./site";

/**
 * The five discipline pages. Copy is a first draft for the client to approve
 * and states only what the studio has confirmed it does.
 */
export type DisciplineSlug = "2d-animation" | "3d-animation" | "motion-graphics" | "character-and-cel-animation" | "product-animation";

export type Discipline = {
  slug: DisciplineSlug;
  name: string;
  metaTitle: string;
  metaDescription: string;
  color: string;
  on: "ink" | "paper";
  /** How the palm burst is drawn on this page: 1 cel, 2 vector, 3 lit 3D. */
  medium: number;
  kinetic: number;
  explode: number;
  headline: string;
  summary: string;
  /** A plain statement of what this is, who it is for and what it costs, shown under the hero. */
  brief: string;
  /** Related pages, linked under that statement. */
  links: { href: string; label: string }[];
  /** `art` names a drawing in components/Drawing.tsx. */
  goodFor: { title: string; art: string; body: string }[];
  questions: { q: string; a: string }[];
  /** Buyer pages this discipline most often serves. */
  doors: DoorSlug[];
};

const cost = {
  q: "What does it cost?",
  a: `Projects start at ${site.startingPrice}. Length, style and how much has to be designed from scratch move the price. You get a fixed price before any work begins.`,
};
const time = (extra: string) => ({ q: "How long does it take?", a: `Most projects take ${site.typicalTimeline}. ${extra}` });

export const disciplines: Discipline[] = [
  {
    slug: "2d-animation",
    name: "2D animation",
    metaTitle: "2D animation services for brands and products",
    metaDescription:
      "2D animation services from Keach Studio: designed scenes and characters for product stories, campaign spots and training films. Projects start at $5,000.",
    brief:
      "2D animation uses designed shapes and characters rather than 3D models, which makes it the clearest way to show subjects with no physical shape: software, services, processes and stories. Keach Studio in Houston uses it for explainer videos, product and feature films, campaign and social spots, and training films. Because nothing has to be modelled or rendered, 2D is usually cheaper than 3D. Most projects take one to three months, with a short 2D explainer at the quick end, and projects start at $5,000.",
    links: [{ href: "/explainer-videos", label: "Animated explainer videos" }, { href: "/journal/2d-or-3d-animation", label: "Choosing between 2D and 3D" }, { href: "/journal/what-does-an-animated-video-cost", label: "What moves the price" }],
    color: "var(--orange)",
    on: "ink",
    medium: 2,
    kinetic: 0,
    explode: 0,
    headline: "2D animation for ideas that have no physical shape",
    summary:
      "Software, services, processes and stories are usually clearest in 2D: designed shapes and characters that move exactly as the script needs, with nothing on screen that is not doing a job.",
    goodFor: [
      { title: "Explainer videos", art: "explainer", body: "A product or process made clear in a minute or two." },
      { title: "Product and feature films", art: "feature", body: "What the product does, shown without a screen recording." },
      { title: "Campaign and social spots", art: "campaign", body: "Short films built to be cut down for each channel." },
      { title: "Training and onboarding", art: "training", body: "Steps and rules people can follow and remember." },
    ],
    questions: [
      { q: "Is 2D cheaper than 3D?", a: "Usually, because nothing has to be modelled or rendered. It depends on how detailed the design and character work is." },
      time("A short 2D explainer is at the quick end of that range."),
      cost,
    ],
    doors: ["explainer-videos", "agency-partners"],
  },
  {
    slug: "3d-animation",
    name: "3D animation",
    metaTitle: "3D animation services and 3D modelling",
    metaDescription:
      "3D animation and modelling from Keach Studio: objects, mechanisms, environments and characters built from CAD, drawings or photos, then lit and animated.",
    brief:
      "3D animation builds the subject as a model that is textured, lit, animated and rendered, so it can be shown from any angle, at any scale, inside and out. Keach Studio in Houston uses it for products and equipment, mechanisms and processes, environments, and characters. CAD files give exact shapes and sizes. Without them, the studio models from drawings, photographs and measurements, which takes longer. Detailed 3D work sits at the longer end of the usual one to three months. Projects start at $5,000.",
    links: [{ href: "/product-animation", label: "Product animation" }, { href: "/industrial-3d-animation", label: "Industrial 3D animation" }, { href: "/journal/2d-or-3d-animation", label: "Choosing between 2D and 3D" }],
    color: "var(--teal)",
    on: "ink",
    medium: 3,
    kinetic: 0,
    explode: 0,
    headline: "3D animation for things with depth, weight and moving parts",
    summary:
      "When the subject is a physical object, or a place, 3D shows it from any angle, at any scale, inside and out. We model it, light it and animate it so the audience sees how it really works.",
    goodFor: [
      { title: "Products and equipment", art: "object", body: "From a handheld device to a machine the size of a building." },
      { title: "Mechanisms and processes", art: "mechanism", body: "What happens inside, where a camera cannot go." },
      { title: "Environments", art: "environment", body: "Sites, plants and buildings shown before they exist or without a visit." },
      { title: "Characters", art: "rig", body: "Rigged and animated for films that need them." },
    ],
    questions: [
      { q: "Do you need our CAD files?", a: "They help: CAD gives us exact shapes and sizes. Without it we model from drawings, photographs and measurements, which takes longer." },
      time("Detailed 3D work is at the longer end of that range."),
      cost,
    ],
    doors: ["industrial-3d-animation", "legal-animation"],
  },
  {
    slug: "motion-graphics",
    name: "Motion graphics",
    metaTitle: "Motion graphics services: titles, UI and data",
    metaDescription:
      "Motion graphics for titles, logo idents, interface animation and animated charts, matched to your brand guidelines and cut down for each social platform.",
    brief:
      "Motion graphics is the animation of type, shapes, charts and interfaces: the parts of a film that are information rather than story. Keach Studio in Houston makes titles and idents, interface animation that shows an app or dashboard working, animated charts that build in the order you want them read, and social cut-downs sized for each platform. It matches type, colour and motion to your brand guidelines. Projects start at $5,000.",
    links: [{ href: "/explainer-videos", label: "Animated explainer videos" }, { href: "/agency-partners", label: "Animation for agencies" }, { href: "/journal/what-does-an-animated-video-cost", label: "What moves the price" }],
    color: "var(--blue)",
    on: "ink",
    medium: 2,
    kinetic: 1,
    explode: 0,
    headline: "Motion graphics for titles, interfaces and data",
    summary:
      "Type, shape and numbers in motion. Motion graphics carry the parts of a film that are information rather than story: the title, the interface, the chart, the logo at the end.",
    goodFor: [
      { title: "Titles and idents", art: "titles", body: "Openers, end cards and logo animations." },
      { title: "Interface animation", art: "interface", body: "An app or dashboard shown working, cleaner than a screen recording." },
      { title: "Charts and data", art: "charts", body: "Figures that build in the order you want them read." },
      { title: "Social cut-downs", art: "cutdowns", body: "Short versions of a longer film, sized for each platform." },
    ],
    questions: [
      { q: "Can you work with our brand guidelines?", a: "Yes. Send the guidelines and any existing films and we will match type, colour and motion to them." },
      time("Short motion graphics pieces are usually at the quick end."),
      cost,
    ],
    doors: ["agency-partners", "explainer-videos"],
  },
  {
    slug: "character-and-cel-animation",
    name: "Character and cel animation",
    metaTitle: "Hand-drawn cel and character animation",
    metaDescription:
      "Hand-drawn cel and character animation, drawn frame by frame for spots, music videos and sequences inside longer films. Projects start at $5,000.",
    brief:
      "Cel animation is hand-drawn animation in which every frame is a new drawing, typically twelve for each second of film. It is the slowest and most expressive way to animate, used when a character has to act. Keach Studio in Houston draws characters and mascots, hand-drawn commercials and music videos, drawn sequences inside longer 2D or live-action films, and storyboards and animatics. Hand-drawn character work sits at the longer end of the usual one to three months. Projects start at $5,000.",
    links: [{ href: "/agency-partners", label: "Animation for agencies" }, { href: "/2d-animation", label: "2D animation" }, { href: "/journal/how-long-does-animation-take", label: "Where the time goes" }],
    color: "var(--magenta-deep)",
    on: "paper",
    medium: 1,
    kinetic: 0,
    explode: 0,
    headline: "Character and cel animation, drawn frame by frame",
    summary:
      "Some films need a character who can act: who hesitates, reacts and makes the audience feel something. That is drawn by hand, one frame after another, and it is the slowest and most expressive way to animate.",
    goodFor: [
      { title: "Characters and mascots", art: "mascot", body: "Designed, then animated so they have a way of moving that is their own." },
      { title: "Hand-drawn spots", art: "handdrawn", body: "Commercials and music videos where the drawing is the appeal." },
      { title: "Sequences in longer films", art: "sequence", body: "A drawn passage inside a 2D or live-action film." },
      { title: "Storyboards and animatics", art: "boards", body: "The film worked out in drawings before production starts." },
    ],
    questions: [
      { q: "Why does cel animation take longer?", a: "Every frame is a new drawing, typically twelve for each second of film. Computer animation moves one drawing or model; cel animation redraws it." },
      time("Hand-drawn character work is at the longer end of that range."),
      cost,
    ],
    doors: ["agency-partners"],
  },
  {
    slug: "product-animation",
    name: "Product animation",
    metaTitle: "3D product animation and exploded views",
    metaDescription:
      "3D product animation: exploded views, cutaways, assembly steps and launch films, built from your CAD or a prototype so the film can be ready for launch.",
    brief:
      "Product animation shows what is inside a product and how it works, which a photograph cannot. Keach Studio in Houston makes exploded views, cutaways, assembly and installation sequences, and launch films in 3D, working from CAD, drawings or a prototype, so the film can be ready before the product ships. The time a project takes depends mostly on how many parts must be modelled. Projects start at $5,000.",
    links: [{ href: "/3d-animation", label: "3D animation" }, { href: "/industrial-3d-animation", label: "Industrial 3D animation" }, { href: "/journal/what-does-an-animated-video-cost", label: "What moves the price" }],
    color: "var(--lime)",
    on: "ink",
    medium: 3,
    kinetic: 0,
    explode: 1,
    headline: "Product animation that takes the product apart",
    summary:
      "A photograph shows what a product looks like. Product animation shows what is inside it and how it works: the parts separate, the casing cuts open, and the feature you are selling is on screen.",
    goodFor: [
      { title: "Exploded views", art: "exploded", body: "Every part shown in the order it goes together." },
      { title: "Cutaways", art: "cutaway", body: "The inside working, with the outside still in place." },
      { title: "Assembly and installation", art: "assembly", body: "Steps a customer or technician can follow." },
      { title: "Launch films", art: "launch", body: "The product presented at its best before the first unit ships." },
    ],
    questions: [
      { q: "Can you animate a product that is not built yet?", a: "Yes. We work from CAD, drawings or a prototype, so the film can be ready before the product is." },
      time("It depends mostly on how many parts there are to model."),
      cost,
    ],
    doors: ["industrial-3d-animation", "explainer-videos"],
  },
];

export function getDiscipline(slug: string): Discipline | undefined {
  return disciplines.find((d) => d.slug === slug);
}
