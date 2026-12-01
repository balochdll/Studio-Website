import { Hero } from "@/components/home/Hero";
import { Doors } from "@/components/home/Doors";
import { Disciplines } from "@/components/home/Disciplines";
import { Process } from "@/components/home/Process";
import { Close, Cost, Demonstration, Questions, Studio } from "@/components/home/Sections";
import { HOME_DESCRIPTION, HOME_TITLE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: HOME_TITLE, description: HOME_DESCRIPTION, path: "/", absoluteTitle: true });

/**
 * Homepage, in the order set by the design: hero, the four doors, disciplines,
 * a demonstration, process, studio, cost, questions and the brief's first step.
 * The "proof" section (named testimonials and client logos) is left out until
 * the studio supplies real ones.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <Disciplines />
      <Demonstration />
      <Process />
      <Studio />
      <Cost />
      <Questions />
      <Close />
    </>
  );
}
