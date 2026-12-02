import { site } from "./site";

/**
 * How a project runs: six steps that are the same whatever the style, with the parts
 * that differ by style listed inside the step. Approved by the studio on 2 December 2026.
 * No per-step durations or revision counts are stated: the studio has not given any.
 */
export type ProcessStep = {
  key: "brief" | "script" | "storyboard" | "assets" | "animation" | "delivery";
  title: string;
  body: string;
  /** What differs by style: [style, what happens]. */
  differs: [string, string][];
  approve: string;
};

export const processIntro = `Six steps, each ending with something you approve. The steps are the same whatever the style; what gets made in them differs. Most projects take ${site.typicalTimeline}, depending on length and style.`;

export const processSteps: ProcessStep[] = [
  {
    key: "brief",
    title: "Brief and price",
    body: "We agree what the film has to do, who it is for and where it will run. You get a fixed price before any work begins.",
    differs: [["3D and product", "We also collect CAD files, drawings or photos to build from."]],
    approve: "The scope and the price",
  },
  {
    key: "script",
    title: "Script",
    body: "The words and the on-screen story. Nothing is drawn yet.",
    differs: [],
    approve: "The script",
  },
  {
    key: "storyboard",
    title: "Storyboard",
    body: "Every shot sketched in order, then timed to the voice so you can watch a rough version of the whole film.",
    differs: [["3D and product", "The rough version uses simple block shapes to set the camera moves."]],
    approve: "The storyboard",
  },
  {
    key: "assets",
    title: "Design and assets",
    body: "Everything that will appear on screen is designed and built. You approve the look before anything is animated.",
    differs: [
      ["2D and motion graphics", "Styleframes, illustrated characters and backgrounds."],
      ["Cel", "Character sheets and painted backgrounds."],
      ["3D and product", "Modelling, materials and textures, rigging, environment and props."],
    ],
    approve: "The look",
  },
  {
    key: "animation",
    title: "Animation",
    body: "The film is built in agreed stages, with a review at each.",
    differs: [
      ["2D and motion graphics", "Rough motion, then final."],
      ["Cel", "Key drawings, in-betweens, ink and paint."],
      ["3D and product", "Animation, lighting, rendering and compositing."],
    ],
    approve: "Each stage",
  },
  {
    key: "delivery",
    title: "Sound and delivery",
    body: "Voice-over, music and sound design, the final edit and grade, then files sized for wherever the film will run.",
    differs: [],
    approve: "The final film",
  },
];

/** Step four in full for a 3D film, shown on the 3D and industrial pages. */
export const assetStages: { title: string; body: string }[] = [
  { title: "Reference and concept", body: "We gather your CAD files, drawings, photos or the product itself. Anything that does not exist yet gets a concept drawing first." },
  { title: "Modelling", body: "Each object is built in 3D: a rough block version to check proportions, then full detail. CAD you supply is converted and cleaned up, not rebuilt from scratch." },
  { title: "Materials and textures", body: "Surfaces are made to look like what they are: metal, plastic, glass, fabric, skin. Labels, logos and wear are added." },
  { title: "Rigging", body: "Anything that has to move gets its controls: joints for a character, pivots and constraints for a machine, so parts move only the way the real thing does." },
  { title: "Environment and props", body: "The setting the subject sits in, whether a studio backdrop, a factory floor or a room, and anything else in shot." },
  { title: "Look sign-off", body: "One fully lit still of the finished asset. You approve it before animation starts." },
];
