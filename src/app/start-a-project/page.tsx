import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";
import { BriefForm } from "@/components/brief/BriefForm";
import { RevealText } from "@/components/ui/RevealText";

export const metadata = pageMeta({
  title: "Start a project",
  description: "Tell Keach Studio what you need animated. Four short steps. Projects start at $5,000.",
  path: "/start-a-project",
});

export default function StartAProject() {
  return (
    <section className="above" style={{ background: "var(--lime)" }}>
      <div className="wrap grid min-h-[100svh] gap-12 pb-20 pt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <RevealText as="h1" className="display display-xl max-w-[10ch]">
            Tell us what you need animated
          </RevealText>
          <p className="lede mt-6">
            Four short steps. Projects start at {site.startingPrice}, and you get a fixed price before any work begins.
          </p>
          <p className="mt-6">
            Prefer to talk? Call{" "}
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
  );
}
