import { pageMeta } from "@/lib/seo";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { shownWork } from "@/content/work";
import { ServiceBands } from "@/components/ServiceBands";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/transition/TransitionLink";

export const metadata = pageMeta({
  title: "Animation services: 2D, 3D, motion graphics, cel and product",
  description:
    "What Keach Studio makes: 2D animation, 3D animation, motion graphics, hand-drawn cel and character animation, and product animation. Projects start at $5,000.",
  path: "/services",
});

/** Two films per service, the first two in the portfolio's order. */
const films = Object.fromEntries(disciplines.map((d) => [d.slug, shownWork.filter((w) => w.discipline === d.slug).slice(0, 2)]));

export default function Services() {
  return (
    <>
      <section className="above bg-paper">
        <div className="wrap pb-16 pt-36 md:pt-44">
          <RevealText as="h1" className="display display-xl max-w-[12ch]">
            Animation services
          </RevealText>
          <p className="lede mt-7">
            Five ways of making a film. Most projects use more than one; we recommend the mix that suits what you need
            to show. We do not do stop motion.
          </p>
        </div>
      </section>
      <ServiceBands films={films} />
      <section className="above bg-paper">
        <div className="wrap py-24 md:py-28">
          <h2 className="display display-lg max-w-[14ch]">Or start from who you are</h2>
          <ul className="mt-8 grid gap-2">
            {doors.map((door) => (
              <li key={door.slug}>
                <TransitionLink href={`/${door.slug}`} color={door.color} className="link text-[1.25rem]">
                  {door.audience}: {door.headline.charAt(0).toLowerCase() + door.headline.slice(1)}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
