import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/seo";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { shownWork } from "@/content/work";
import { ServiceBands } from "@/components/ServiceBands";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/transition/TransitionLink";

const meta = {
  title: "Animation services: 2D, 3D, motion and cel",
  description:
    "2D, 3D, motion graphics, hand-drawn cel and product animation from Keach Studio, with a fixed price agreed before any work begins.",
  path: "/services",
};

export const metadata = pageMeta(meta);

/** Two films per service, the first two in the portfolio's order. */
const films = Object.fromEntries(
  disciplines.map((d) => [
    d.slug,
    shownWork.filter((w) => w.discipline === d.slug).slice(0, 2),
  ]),
);

export default function Services() {
  return (
    <>
      <section className="above bg-paper">
        <div className="wrap pb-16 pt-36 md:pt-44">
          <RevealText as="h1" className="display display-xl max-w-[12ch]">
            Animation services
          </RevealText>
          <p className="lede mt-7">
            Keach Studio makes five kinds of animation: 2D animation, 3D
            animation, motion graphics, character and cel animation, and
            product animation. Most films use more than one, and we recommend
            the mix that suits what you need to show. We do not do stop motion.
            Projects start at $5,000, with a fixed price before work begins.
          </p>
          <p className="mt-6">
            <TransitionLink href="/journal/2d-or-3d-animation" className="link font-semibold">
              Choosing between 2D and 3D
            </TransitionLink>
          </p>
        </div>
      </section>
      <ServiceBands films={films} />
      <section className="above bg-paper">
        <div className="wrap py-24 md:py-28">
          <h2 className="display display-lg max-w-[14ch]">
            Or start from who you are
          </h2>
          <ul className="mt-8 grid gap-2">
            {doors.map((door) => (
              <li key={door.slug}>
                <TransitionLink
                  href={`/${door.slug}`}
                  color={door.color}
                  className="link text-[1.25rem]"
                >
                  {door.audience}:{" "}
                  {door.headline.charAt(0).toLowerCase() +
                    door.headline.slice(1)}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PageSchema
        path={meta.path}
        name={meta.title}
        description={meta.description}
        type="CollectionPage"
      />
    </>
  );
}
