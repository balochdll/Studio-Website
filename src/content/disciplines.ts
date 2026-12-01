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
  goodFor: { title: string; body: string }[];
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
    metaTitle: "2D animation services for explainers, products and campaigns",
    metaDescription:
      "2D animation from Keach Studio in Houston: explainer videos, product films, campaign spots and training films, written, designed and animated in-house. Projects start at $5,000.",
    color: "var(--orange)",
    on: "ink",
    medium: 2,
    kinetic: 0,
    explode: 0,
    headline: "2D animation for ideas that have no physical shape",
    summary:
      "Software, services, processes and stories are usually clearest in 2D: designed shapes and characters that move exactly as the script needs, with nothing on screen that is not doing a job.",
    goodFor: [
      { title: "Explainer videos", body: "A product or process made clear in a minute or two." },
      { title: "Product and feature films", body: "What the product does, shown without a screen recording." },
      { title: "Campaign and social spots", body: "Short films built to be cut down for each channel." },
      { title: "Training and onboarding", body: "Steps and rules people can follow and remember." },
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
    metaTitle: "3D animation services for products, equipment and processes",
    metaDescription:
      "3D animation from Keach Studio in Houston: products, equipment, mechanisms and environments modelled, lit and animated. Projects start at $5,000.",
    color: "var(--teal)",
    on: "ink",
    medium: 3,
    kinetic: 0,
    explode: 0,
    headline: "3D animation for things with depth, weight and moving parts",
    summary:
      "When the subject is a physical object, or a place, 3D shows it from any angle, at any scale, inside and out. We model it, light it and animate it so the audience sees how it really works.",
    goodFor: [
      { title: "Products and equipment", body: "From a handheld device to a machine the size of a building." },
      { title: "Mechanisms and processes", body: "What happens inside, where a camera cannot go." },
      { title: "Environments", body: "Sites, plants and buildings shown before they exist or without a visit." },
      { title: "Characters", body: "Rigged and animated for films that need them." },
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
    metaTitle: "Motion graphics for titles, interfaces and data",
    metaDescription:
      "Motion graphics from Keach Studio in Houston: titles, idents, interface animation, animated charts and social cut-downs. Projects start at $5,000.",
    color: "var(--blue)",
    on: "ink",
    medium: 2,
    kinetic: 1,
    explode: 0,
    headline: "Motion graphics for titles, interfaces and data",
    summary:
      "Type, shape and numbers in motion. Motion graphics carry the parts of a film that are information rather than story: the title, the interface, the chart, the logo at the end.",
    goodFor: [
      { title: "Titles and idents", body: "Openers, end cards and logo animations." },
      { title: "Interface animation", body: "An app or dashboard shown working, cleaner than a screen recording." },
      { title: "Charts and data", body: "Figures that build in the order you want them read." },
      { title: "Social cut-downs", body: "Short versions of a longer film, sized for each platform." },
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
    metaTitle: "Cel animation studio for hand-drawn and character animation",
    metaDescription:
      "Hand-drawn cel and character animation from Keach Studio in Houston, drawn frame by frame for spots, music videos and sequences inside longer films. Projects start at $5,000.",
    color: "var(--magenta-deep)",
    on: "paper",
    medium: 1,
    kinetic: 0,
    explode: 0,
    headline: "Character and cel animation, drawn frame by frame",
    summary:
      "Some films need a character who can act: who hesitates, reacts and makes the audience feel something. That is drawn by hand, one frame after another, and it is the slowest and most expressive way to animate.",
    goodFor: [
      { title: "Characters and mascots", body: "Designed, then animated so they have a way of moving that is their own." },
      { title: "Hand-drawn spots", body: "Commercials and music videos where the drawing is the appeal." },
      { title: "Sequences in longer films", body: "A drawn passage inside a 2D or live-action film." },
      { title: "Storyboards and animatics", body: "The film worked out in drawings before production starts." },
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
    metaTitle: "Product animation services: exploded views, cutaways and feature films",
    metaDescription:
      "Product animation from Keach Studio in Houston: exploded views, cutaways, assembly sequences and launch films in 3D. Projects start at $5,000.",
    color: "var(--lime)",
    on: "ink",
    medium: 3,
    kinetic: 0,
    explode: 1,
    headline: "Product animation that takes the product apart",
    summary:
      "A photograph shows what a product looks like. Product animation shows what is inside it and how it works: the parts separate, the casing cuts open, and the feature you are selling is on screen.",
    goodFor: [
      { title: "Exploded views", body: "Every part shown in the order it goes together." },
      { title: "Cutaways", body: "The inside working, with the outside still in place." },
      { title: "Assembly and installation", body: "Steps a customer or technician can follow." },
      { title: "Launch films", body: "The product presented at its best before the first unit ships." },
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
