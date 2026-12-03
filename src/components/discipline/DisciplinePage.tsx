import { PageSchema } from "@/components/PageSchema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDiscipline, type DisciplineSlug } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { bookCallHref, site } from "@/content/site";
import { jsonLd, pageMeta, serviceSchema } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { Drawing } from "@/components/Drawing";
import { InBrief } from "@/components/InBrief";
import { RiseGroups } from "@/components/ui/RiseGroups";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { DisciplineHero } from "./DisciplineHero";
import { shownWork } from "@/content/work";
import { WorkGallery } from "@/components/work/WorkGallery";
import { processFor, serviceProcessIntro } from "@/content/process";
import { ProcessSection } from "@/components/home/Process";
import { AssetStages } from "@/components/AssetStages";
import { CelStage } from "@/components/door/CelStage";

const PROCESS_NAME: Record<DisciplineSlug, string> = {
  "2d-animation": "2D animation",
  "3d-animation": "3D animation",
  "motion-graphics": "motion graphics",
  "character-and-cel-animation": "cel animation",
  "product-animation": "product animation",
};

export function disciplineMetadata(slug: DisciplineSlug): Metadata {
  const d = getDiscipline(slug);
  return d
    ? pageMeta({
        title: d.metaTitle,
        description: d.metaDescription,
        path: `/${d.slug}`,
      })
    : {};
}

export function DisciplinePage({ slug }: { slug: DisciplineSlug }) {
  const d = getDiscipline(slug);
  if (!d) notFound();
  const films = shownWork.filter((w) => w.discipline === d.slug);
  const related = doors.filter((door) => d.doors.includes(door.slug));
  const schema = serviceSchema({
    name: d.name,
    description: d.metaDescription,
    path: `/${d.slug}`,
  });

  return (
    <>
      <DisciplineHero medium={d.medium} kinetic={d.kinetic} explode={d.explode}>
        <p className="small font-semibold">What we make</p>
        <RevealText as="h1" className="display display-xl mt-4 max-w-[13ch]">
          {d.headline}
        </RevealText>
        <p className="lede mt-7">{d.summary}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/start-a-project">Start a project</Button>
          <Button href={bookCallHref()} variant="secondary">
            Book a call
          </Button>
        </div>
      </DisciplineHero>

      <RiseGroups>
        <InBrief text={d.brief} links={d.links} art={d.slug} />
        {films.length > 0 && (
          <section className="above bg-paper-2" data-rise-group>
            <div className="wrap py-24 md:py-32">
              <div
                data-rise
                className="mb-12 flex flex-wrap items-end justify-between gap-6"
              >
                <h2 className="display display-lg max-w-[14ch]">
                  {d.name} we have made
                </h2>
                <Button href="/work" variant="secondary">
                  See all the work
                </Button>
              </div>
              <div data-rise>
                <WorkGallery items={films} autoplay />
              </div>
            </div>
          </section>
        )}

        <section
          data-rise-group
          className={`above ${d.on === "paper" ? "on-ink" : ""}`}
          style={{
            background: d.color,
            color: d.on === "ink" ? "var(--ink)" : "var(--paper)",
          }}
        >
          <div className="wrap py-24 md:py-32">
            <h2 data-rise className="display display-lg">
              What it is good for
            </h2>
            <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
              {d.goodFor.map((g, i) => (
                <li
                  key={g.title}
                  data-rise
                  className="border-t-[3px] border-current pt-4 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <Drawing name={g.art} className="mb-5" />
                  <span
                    className="display tabular block text-[2.5rem] leading-none opacity-60"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="display display-md mt-3">{g.title}</h3>
                  <p className="mt-3 max-w-[34ch]">{g.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {d.slug === "character-and-cel-animation" && <CelStage />}
        <ProcessSection
          title={`How a ${PROCESS_NAME[d.slug]} project runs`}
          intro={serviceProcessIntro}
          steps={processFor(d.slug)}
          look={d.slug}
        />
        {d.slug === "3d-animation" && <AssetStages />}

        <section className="above bg-paper">
          <div
            data-rise-group
            className="wrap grid gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-32"
          >
            <div data-rise>
              <h2 className="display display-lg">Questions</h2>
              {/* The same drawing as QuestionsArt; this page already plays its drawings. */}
              <Drawing name="questions" className="mt-8 max-w-[22rem]" />
            </div>
            <dl className="grid gap-10">
              {d.questions.map((item) => (
                <div key={item.q} data-rise>
                  <dt className="display display-md">{item.q}</dt>
                  <dd className="mt-3 max-w-[60ch]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {related.length > 0 && (
          <section className="above bg-paper-2" data-rise-group>
            <div className="wrap py-24 md:py-28">
              <h2 data-rise className="display display-lg max-w-[14ch]">
                Who usually asks for it
              </h2>
              <ul className="mt-10 grid gap-3 md:grid-cols-2">
                {related.map((door) => (
                  <li key={door.slug} data-rise>
                    <TransitionLink
                      href={`/${door.slug}`}
                      color={door.color}
                      className="block h-full rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
                      style={{
                        background: door.color,
                        color:
                          door.on === "ink" ? "var(--ink)" : "var(--paper)",
                      }}
                    >
                      <span className="small block font-semibold">
                        {door.audience}
                      </span>
                      <span className="display display-md mt-2 block max-w-[18ch]">
                        {door.headline}
                      </span>
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="on-ink above bg-ink text-paper">
          <div className="wrap grid gap-8 py-24 md:grid-cols-2 md:py-32">
            <h2 className="display display-lg max-w-[12ch]">
              Projects start at {site.startingPrice}
            </h2>
            <div>
              <p className="lede">
                Tell us what you need and when. You get a fixed price before any
                work begins.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/start-a-project">Start a project</Button>
                <Button href={bookCallHref()} variant="secondary">
                  Book a call
                </Button>
              </div>
            </div>
          </div>
        </section>
      </RiseGroups>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schema)}
      />
      <PageSchema
        path={`/${d.slug}`}
        name={d.metaTitle}
        description={d.metaDescription}
        crumbs={[{ name: "Services", path: "/services" }]}
        films={films}
      />
    </>
  );
}
