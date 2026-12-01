import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { bookCallHref, site, team } from "@/content/site";
import { jsonLd, localBusinessSchema, pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { DisciplineHero } from "@/components/discipline/DisciplineHero";

export const metadata = pageMeta({
  title: "Animation studio in Houston, Texas",
  description:
    "Keach Studio is an animation studio in Houston, Texas, making 2D, 3D, motion graphics and cel animation for companies in Houston, across the United States and abroad.",
  path: "/animation-studio-houston",
});

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.join(", ")}`)}`;

const questions = [
  { q: "Do you only work with Houston companies?", a: "No. The studio is in Houston and works with clients across the United States and abroad. Most projects run entirely by call, email and shared review links." },
  { q: "What kinds of animation does the studio make?", a: "2D animation, 3D animation, motion graphics, hand-drawn cel and character animation, and product animation. We do not do stop motion." },
  { q: "What does a project cost?", a: `Projects start at ${site.startingPrice}. You get a fixed price before any work begins.` },
];

export default function Houston() {
  const industrial = doors.find((d) => d.slug === "industrial-3d-animation");
  const legal = doors.find((d) => d.slug === "legal-animation");
  return (
    <>
      <DisciplineHero medium={1} kinetic={0} explode={0}>
        <p className="small font-semibold">The studio</p>
        <RevealText as="h1" className="display display-xl mt-4 max-w-[11ch]">
          An animation studio in Houston
        </RevealText>
        <p className="lede mt-7">
          Keach Studio is based at {site.address[0]} in {site.city}, Texas. We make 2D, 3D, motion graphics and
          hand-drawn animation for companies here, across the United States and abroad.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/start-a-project">Start a project</Button>
          <Button href={bookCallHref()} variant="secondary">
            Book a call
          </Button>
        </div>
      </DisciplineHero>

      <section className="above" style={{ background: "var(--teal)" }}>
        <div className="wrap grid gap-10 py-24 md:grid-cols-2 md:py-32">
          <h2 className="display display-lg max-w-[14ch]">Made for the kind of work Houston does</h2>
          <div>
            <p className="lede">
              Houston runs on energy, manufacturing, shipping and medicine: industries full of equipment and processes
              that are hard to film and harder to explain. Showing those clearly is what animation is for.
            </p>
            <ul className="mt-8 grid gap-3">
              {[industrial, legal].map(
                (door) =>
                  door && (
                    <li key={door.slug}>
                      <TransitionLink href={`/${door.slug}`} color={door.color} className="link text-[1.25rem] font-semibold">
                        {door.headline}
                      </TransitionLink>
                    </li>
                  ),
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="above bg-paper">
        <div className="wrap grid gap-12 py-24 md:grid-cols-2 md:py-32">
          <div>
            <h2 className="display display-lg">Who you will work with</h2>
            <ul className="mt-8 grid gap-6">
              {team.map((person) => (
                <li key={person.name} className="border-t-[3px] border-ink pt-4">
                  <p className="display display-md">{person.name}</p>
                  <p className="mt-1">{person.role}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display display-lg">What we make</h2>
            <ul className="mt-8 grid gap-3">
              {disciplines.map((d) => (
                <li key={d.slug}>
                  <TransitionLink href={`/${d.slug}`} color={d.color} className="link text-[1.25rem]">
                    {d.name}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="above bg-paper-2">
        <div className="wrap grid gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-32">
          <h2 className="display display-lg">Questions</h2>
          <dl className="grid gap-10">
            {questions.map((item) => (
              <div key={item.q}>
                <dt className="display display-md">{item.q}</dt>
                <dd className="mt-3 max-w-[60ch]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="on-ink above bg-ink text-paper">
        <div className="wrap grid gap-10 py-24 md:grid-cols-2 md:py-32">
          <h2 className="display display-lg max-w-[12ch]">Find the studio</h2>
          <address className="not-italic">
            <p className="lede">
              {site.name}
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <ul className="mt-6 grid gap-2">
              <li>
                <a className="link" href={mapUrl} rel="noopener">
                  Open in Google Maps
                </a>
              </li>
              <li>
                <a className="link" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
              <li>
                <a className="link" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
            </ul>
          </address>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(localBusinessSchema)} />
    </>
  );
}
