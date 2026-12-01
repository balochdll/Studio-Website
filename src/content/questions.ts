import { site } from "./site";

/** Homepage questions. Answers state only what the studio has confirmed. */
export const questions = [
  {
    q: "What kinds of animation do you make?",
    a: "2D animation, 3D animation, hand-drawn cel and character animation, motion graphics and product animation. We do not do stop motion.",
  },
  {
    q: "What does an animation project cost?",
    a: `Projects start at ${site.startingPrice}. Length, style and how much has to be designed or modelled from scratch move the price. You get a fixed price before any work begins.`,
  },
  {
    q: "How long does an animation take to make?",
    a: `Most projects take ${site.typicalTimeline}. A short 2D explainer is at the quick end; detailed 3D work takes longer.`,
  },
  {
    q: "Should our film be 2D or 3D?",
    a: "Software, services and ideas usually read best in 2D or motion graphics. Physical products and equipment often need 3D. We will recommend one and say why.",
  },
  {
    q: "Do you work with clients outside Texas?",
    a: `Yes. The studio is in ${site.city} and works with clients across the United States and abroad.`,
  },
  {
    q: "Will you sign a non-disclosure agreement?",
    a: "Yes. Ask for one in the brief and we sign it before you send any files.",
  },
];
