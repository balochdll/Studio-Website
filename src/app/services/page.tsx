import { pageMeta } from "@/lib/seo";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/transition/TransitionLink";

export const metadata = pageMeta({
  title: "Animation services: 2D, 3D, motion graphics, cel and product animation",
  description:
    "What Keach Studio makes: 2D animation, 3D animation, motion graphics, hand-drawn cel and character animation, and product animation. Projects start at $5,000.",
  path: "/services",
});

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
        <ul className="grid">
          {disciplines.map((d) => (
            <li key={d.slug}>
              <TransitionLink
                href={`/${d.slug}`}
                color={d.color}
                className="wrap grid gap-3 py-10 transition-[padding] duration-300 hover:pl-[calc(var(--gutter)+1rem)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline md:py-14"
                style={{ background: d.color, color: d.on === "ink" ? "var(--ink)" : "var(--paper)" }}
              >
                <span className="display display-lg">{d.name}</span>
                <span className="lede">{d.summary}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </section>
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
