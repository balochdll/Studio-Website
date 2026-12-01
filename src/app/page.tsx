import { Hero } from "@/components/home/Hero";
import { Doors } from "@/components/home/Doors";
import { Disciplines } from "@/components/home/Disciplines";
import { Process } from "@/components/home/Process";
import { Close, Cost, Demonstration, Questions, Studio } from "@/components/home/Sections";

export const metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Keach Studio: an animation studio in Houston" }] },
};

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
