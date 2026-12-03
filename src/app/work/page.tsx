import { PageSchema } from "@/components/PageSchema";
import { notFound } from "next/navigation";
import { bookCallHref, site } from "@/content/site";
import { WORK_PREVIEW, shownWork } from "@/content/work";
import { pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { WorkGallery } from "@/components/work/WorkGallery";

const meta = {
  title: "Animation portfolio: 2D, 3D and motion work",
  description:
    "Films made by Keach Studio: 2D and 3D animation, motion graphics, hand-drawn character work and product films, filterable by style.",
  path: "/work",
};

export const metadata = pageMeta(meta);

/** The page exists only once at least one film is cleared to show. */
export default function Work() {
  if (shownWork.length === 0) notFound();
  return (
    <>
      <section className="above bg-paper">
        <div className="wrap pb-24 pt-36 md:pt-44">
          {WORK_PREVIEW && (
            <p className="small mb-8 inline-block rounded-full bg-orange px-4 py-2 font-semibold text-ink">
              Preview only: these films are not cleared to publish yet
            </p>
          )}
          <RevealText as="h1" className="display display-xl max-w-[10ch]">
            Work
          </RevealText>
          <p className="lede mb-14 mt-7">
            Hover a film to see it move. Open it to watch the whole thing. If
            one is close to what you need, tell us which and we will start from
            there.
          </p>
          <WorkGallery items={shownWork} filter />
        </div>
      </section>
      <section className="on-ink above bg-ink text-paper">
        <div className="wrap grid gap-8 py-24 md:grid-cols-2 md:py-32">
          <h2 className="display display-lg max-w-[12ch]">
            Seen something close to what you need?
          </h2>
          <div>
            <p className="lede">
              Tell us which film and what yours has to do. Projects start at{" "}
              {site.startingPrice}, and you get a fixed price before any work
              begins.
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
      <PageSchema
        path={meta.path}
        name={meta.title}
        description={meta.description}
        type="CollectionPage"
        films={shownWork}
      />
    </>
  );
}
