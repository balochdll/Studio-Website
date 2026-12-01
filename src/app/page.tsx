import { Hero } from "@/components/home/Hero";
import { Doors } from "@/components/home/Doors";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <section className="above bg-paper">
        <div className="wrap grid gap-8 py-24 md:grid-cols-2 md:py-36">
          <h2 className="display display-lg max-w-[12ch]">Projects start at {site.startingPrice}</h2>
          <div>
            <p className="lede">
              Length, style and how much has to be designed or modelled from scratch move the price. Tell us what you
              need and you get a fixed quote before any work begins.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/start-a-project">Start a project</Button>
              <Button href={site.phoneHref} variant="secondary">
                Book a call
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
