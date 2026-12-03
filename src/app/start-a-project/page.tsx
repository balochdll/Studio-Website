import { PageSchema } from "@/components/PageSchema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";
import { BriefForm } from "@/components/brief/BriefForm";
import { RevealText } from "@/components/ui/RevealText";

const meta = {
  title: "Start an animation project",
  description:
    "Tell Keach Studio what you need animated in four short steps. You get a fixed price before any work begins, and projects start at $5,000.",
  path: "/start-a-project",
};

export const metadata = pageMeta(meta);

export default function StartAProject() {
  return (
    <>
      <section className="above" style={{ background: "var(--lime)" }}>
        <div className="wrap grid min-h-[100svh] gap-12 pb-20 pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <RevealText as="h1" className="display display-xl max-w-[10ch]">
              Tell us what you need animated
            </RevealText>
            <p className="lede mt-6">
              Four short steps. Projects start at {site.startingPrice}, and you
              get a fixed price before any work begins.
            </p>
            <p className="mt-6">
              Prefer to talk?{" "}
              {site.bookingUrl && (
                <>
                  <a className="link font-semibold" href={site.bookingUrl} target="_blank" rel="noopener">
                    Book a 30-minute call
                  </a>
                  , call{" "}
                </>
              )}
              {!site.bookingUrl && "Call "}
              <a className="link" href={site.phoneHref}>
                {site.phone}
              </a>{" "}
              or email{" "}
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-paper p-6 md:p-10">
            <BriefForm />
          </div>
        </div>
      </section>
      <PageSchema
        path={meta.path}
        name={meta.title}
        description={meta.description}
        type="ContactPage"
      />
    </>
  );
}
