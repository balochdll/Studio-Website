import { QuestionsArt } from "@/components/QuestionsArt";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDoor, type DoorSlug } from "@/content/doors";
import { bookCallHref, site } from "@/content/site";
import { jsonLd, pageMeta, serviceSchema } from "@/lib/seo";
import { InBrief } from "@/components/InBrief";
import { RiseGroups } from "@/components/ui/RiseGroups";
import { WorkGallery } from "@/components/work/WorkGallery";
import { shownWork } from "@/content/work";
import { PageSchema } from "@/components/PageSchema";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { DoorGlyph } from "@/components/home/DoorGlyph";
import { processForDoor, serviceProcessIntro } from "@/content/process";
import { ProcessSection } from "@/components/home/Process";
import { AssetStages } from "@/components/AssetStages";
import { MachineStage } from "@/components/door/MachineStage";
import { ScenarioStage } from "@/components/door/ScenarioStage";
import { ExplainerStage } from "@/components/door/ExplainerStage";
import { CelStage } from "@/components/door/CelStage";

const WHO: Record<DoorSlug, string> = {
  "explainer-videos": "explainer",
  "agency-partners": "agency",
  "industrial-3d-animation": "industrial",
  "legal-animation": "legal",
};

export function doorMetadata(slug: DoorSlug): Metadata {
  const door = getDoor(slug);
  return door
    ? pageMeta({
        title: door.metaTitle,
        description: door.metaDescription,
        path: `/${door.slug}`,
      })
    : {};
}

/** One of the four buyer pages. Each has its own route file so unknown addresses return a real 404. */
export function DoorPage({ slug }: { slug: DoorSlug }) {
  const door = getDoor(slug);
  // An unpublished page answers as if it did not exist.
  if (!door) notFound();
  const process = processForDoor(door.slug);
  const films = (door.films ?? []).map((slug) => shownWork.find((w) => w.slug === slug)).filter((w) => w !== undefined);
  const onField = door.on === "ink" ? "var(--ink)" : "var(--paper)";

  return (
    <>
      <section
        className={`above ${door.on === "paper" ? "on-ink" : ""}`}
        style={{ background: door.color, color: onField }}
      >
        <div className="wrap grid min-h-[92svh] items-end gap-10 pb-12 pt-32 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:pb-16">
          <div>
            <p className="small font-semibold">{door.audience}</p>
            <RevealText
              as="h1"
              className="display display-xl mt-4 max-w-[13ch]"
            >
              {door.headline}
            </RevealText>
            <p className="lede mt-7">{door.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/start-a-project?who=${WHO[door.slug]}`}>
                Start a project
              </Button>
              <Button href={bookCallHref()} variant="secondary">
                Book a call
              </Button>
            </div>
          </div>
          <div className="w-full max-w-[30rem] self-center justify-self-center max-md:hidden">
            <DoorGlyph slug={door.slug} />
          </div>
        </div>
      </section>

      <RiseGroups>
        <InBrief text={door.brief} links={door.links} art={door.slug} />
        {films.length > 0 && (
          <section className="above bg-paper-2" data-rise-group>
            <div className="wrap py-24 md:py-28">
              <div data-rise className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <h2 className="display display-lg max-w-[14ch]">{door.filmsTitle}</h2>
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
      </RiseGroups>

      {door.demo === "machine" && <MachineStage />}
      {door.demo === "machine" && <AssetStages />}
      {door.demo === "scenario" && <ScenarioStage />}
      {door.demo === "explainer" && <ExplainerStage />}
      {door.demo === "cel" && <CelStage />}

      <ProcessSection
        title="How it runs"
        intro={serviceProcessIntro}
        steps={process.steps}
        look={process.look}
      />

      <section className="above bg-paper-2">
        <div className="wrap grid gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-32">
          <div>
            <h2 className="display display-lg">Questions</h2>
            <QuestionsArt className="mt-8" />
          </div>
          <dl className="grid gap-10">
            {door.questions.map((item) => (
              <div key={item.q}>
                <dt className="display display-md">{item.q}</dt>
                <dd className="mt-3 max-w-[60ch]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
              <Button href={`/start-a-project?who=${WHO[door.slug]}`}>
                Start a project
              </Button>
              <Button href={bookCallHref()} variant="secondary">
                Book a call
              </Button>
            </div>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(
          serviceSchema({
            name: door.metaTitle,
            description: door.metaDescription,
            path: `/${door.slug}`,
          }),
        )}
      />
      <PageSchema
        films={films}
        path={`/${door.slug}`}
        name={door.metaTitle}
        description={door.metaDescription}
      />
    </>
  );
}
