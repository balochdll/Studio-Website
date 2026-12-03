import { PageSchema } from "@/components/PageSchema";
import { Hero } from "@/components/home/Hero";
import { Doors } from "@/components/home/Doors";
import { Disciplines } from "@/components/home/Disciplines";
import { Process } from "@/components/home/Process";
import {
  Close,
  Cost,
  Demonstration,
  Questions,
  Studio,
} from "@/components/home/Sections";
import { WorkReel } from "@/components/work/WorkReel";
import { shownWork } from "@/content/work";
import { HOME_DESCRIPTION, HOME_TITLE, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

/**
 * Homepage, in the order set by the design: hero, the four doors, the work strip
 * (once films are cleared to show), disciplines,
 * a demonstration, process, studio, cost, questions and the brief's first step.
 * The "proof" section (named testimonials and client logos) is left out until
 * the studio supplies real ones.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <WorkReel items={shownWork.slice(0, 8)} />
      <Disciplines />
      <Demonstration />
      <Process />
      <Studio />
      <Cost />
      <Questions />
      <Close />
      <PageSchema
        path="/"
        name={HOME_TITLE}
        description={HOME_DESCRIPTION}
        films={shownWork.slice(0, 8)}
      />
    </>
  );
}
