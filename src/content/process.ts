import type { DisciplineSlug } from "./disciplines";
import type { DoorSlug } from "./doors";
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

/** Which drawings a set of steps uses: every style side by side, or one service's own. */
export type ProcessLook = "all" | DisciplineSlug;

const CAD = " We also collect CAD files, drawings, photos or the product itself to build from.";
const BLOCKS = " For this kind of film the rough version uses simple block shapes, which sets the camera moves.";

/** What steps one, three, four and five mean for each service. Steps two and six are the same for all. */
const SERVICE: Record<DisciplineSlug, { brief?: string; storyboard?: string; assets: string; animation: string }> = {
  "2d-animation": {
    assets: "Styleframes show exactly how the film will look. Then the characters, backgrounds and graphics are illustrated, ready to move. You approve the look before anything is animated.",
    animation: "Rough motion first, so you can judge the timing, then the final pass. A review at each.",
  },
  "motion-graphics": {
    assets: "Styleframes set the type, colour and layout. Icons, charts, logos and interface screens are built as layers that can move. You approve the look before anything is animated.",
    animation: "Type, shapes and screens are animated to the voice or the music. Rough motion first, then final, with a review at each.",
  },
  "character-and-cel-animation": {
    assets: "Character sheets fix how each character looks from every angle, and the backgrounds are painted. You approve the look before anything is animated.",
    animation: "Key drawings first, then the in-betweens, then ink and paint. Every frame is drawn, and there is a review at each stage.",
  },
  "3d-animation": {
    brief: CAD,
    storyboard: BLOCKS,
    assets: "Everything on screen is modelled, given its materials and textures, and rigged if it has to move. Then the environment and props are built. One lit still shows the finished look, and you approve it before animation starts.",
    animation: "Animation, then lighting, rendering and compositing, with a review at each.",
  },
  "product-animation": {
    brief: CAD,
    storyboard: BLOCKS,
    assets: "Your product is modelled from your CAD or photographs, with its materials, finishes and labels. One lit still shows the finished look, and you approve it before animation starts.",
    animation: "Camera moves, exploded views and cutaways are animated, then lit, rendered and composited, with a review at each.",
  },
};

/** The six steps as they apply to one service. */
export function processFor(slug: DisciplineSlug): ProcessStep[] {
  const own = SERVICE[slug];
  return processSteps.map((step) => {
    const base = { ...step, differs: [] };
    if (step.key === "brief") return { ...base, body: step.body + (own.brief ?? "") };
    if (step.key === "storyboard") return { ...base, body: step.body + (own.storyboard ?? "") };
    if (step.key === "assets") return { ...base, body: own.assets };
    if (step.key === "animation") return { ...base, body: own.animation };
    return base;
  });
}

export const serviceProcessIntro = `The same six steps as every project, each ending with something you approve. Most projects take ${site.typicalTimeline}, depending on length and style.`;

type Override = { title?: string; body: string; approve?: string };

/**
 * The six steps as each kind of buyer meets them. The wording comes from what each page
 * already said about how its projects run; the legal steps make no claim about outcomes.
 */
const BUYER: Record<DoorSlug, { look: ProcessLook; steps: Record<ProcessStep["key"], Override> }> = {
  "explainer-videos": {
    look: "2d-animation",
    steps: {
      brief: { body: "We learn the product and agree what the film has to do, who it is for and where it will run. You get a fixed price before any work begins." },
      script: { body: "We write the script. You approve the words before anything is drawn." },
      storyboard: { body: "Every shot sketched in order, then timed to the voice so you can watch a rough version of the whole film." },
      assets: { body: "Two or three finished frames show the look. Then the characters, screens and graphics are built, ready to move. You approve the look before anything is animated." },
      animation: { body: "2D, 3D or motion graphics, chosen for what the product needs rather than what is quickest. Built in agreed stages, with a review at each." },
      delivery: { body: "Voice-over, music and sound, then files sized for your site, your sales deck and social." },
    },
  },
  "agency-partners": {
    look: "all",
    steps: {
      brief: { body: "You send boards, references and the schedule. We sign an NDA before you send anything, tell you what is achievable in the time, and give you a fixed price." },
      script: { title: "Boards and script", body: "We work from your boards and script. Where there are gaps we fill them, and you approve the result. We do not contact your client unless you ask us to.", approve: "The boards and script" },
      storyboard: { title: "Timed boards", body: "Your boards timed to the voice or the music, so you and your client can watch a rough version of the whole film.", approve: "The timed boards" },
      assets: { title: "Look development", body: "Styleframes and a motion test, so you can show your client the direction before full production." },
      animation: { body: "Animation in agreed stages, with review points that match your own client reviews." },
      delivery: { body: "Final files in the formats and cut-downs the campaign needs, and the source files. We do not show the work in our portfolio without your permission." },
    },
  },
  "industrial-3d-animation": {
    look: "3d-animation",
    steps: {
      brief: { body: "You send CAD, drawings or photographs and tell us what the animation has to prove. You get a fixed price before any work begins." },
      script: { body: "The words and the order things are shown in. Nothing is modelled yet." },
      storyboard: { body: "A shot-by-shot plan your engineers can check before any modelling starts, then a rough version in simple block shapes to set the camera moves." },
      assets: { body: "We build the model from your files, set its materials and textures, and rig the parts that move. One lit still shows the finished look, and you approve it before animation starts." },
      animation: { body: "We animate the mechanism and the process, then light, render and composite. Your team checks the technical detail at each review." },
      delivery: { body: "Voice-over, music and sound, then video, stills and cut-downs." },
    },
  },
  "legal-animation": {
    look: "3d-animation",
    steps: {
      brief: { body: "You send the reports, measurements, photographs and testimony the visual must follow, and tell us what it is for: trial, mediation or a demand package. You get a fixed price before any work begins." },
      script: { title: "Shot list", body: "A written list of what each shot has to show and which part of the record it comes from. Nothing is drawn yet.", approve: "The shot list" },
      storyboard: { body: "Each shot is planned on paper first, so your expert can check it before animation begins." },
      assets: { body: "The vehicles, people and setting are built to the measurements in the record. You approve the look before anything is animated." },
      animation: { body: "We build the animation and a source list that says where each position, speed and time came from, with a review at each stage." },
      delivery: { title: "Delivery and revisions", body: "Files sized for wherever the animation will be shown. When an opinion changes, the animation changes with it, and the source list is updated.", approve: "The final animation" },
    },
  },
};

export function processForDoor(slug: DoorSlug): { look: ProcessLook; steps: ProcessStep[] } {
  const own = BUYER[slug];
  return {
    look: own.look,
    steps: processSteps.map((step) => {
      const o = own.steps[step.key];
      return { ...step, differs: [], title: o.title ?? step.title, body: o.body, approve: o.approve ?? step.approve };
    }),
  };
}
