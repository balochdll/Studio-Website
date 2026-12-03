import { PageSchema } from "@/components/PageSchema";
import { articles } from "@/content/journal";
import { pageMeta } from "@/lib/seo";
import { RevealText } from "@/components/ui/RevealText";
import { TransitionLink } from "@/components/transition/TransitionLink";

const meta = {
  title: "Journal: answers on commissioning animation",
  description:
    "Articles from Keach Studio on what animation costs, how long it takes, choosing between 2D and 3D, and how legal animation is prepared.",
  path: "/journal",
};

export const metadata = pageMeta(meta);

export default function Journal() {
  return (
    <>
      <section className="above bg-paper">
        <div className="wrap pb-12 pt-36 md:pt-44">
          <RevealText as="h1" className="display display-xl max-w-[10ch]">
            Journal
          </RevealText>
          <p className="lede mt-7">
            Plain answers to what people ask before they commission an
            animation.
          </p>
        </div>
        <ul className="wrap grid gap-0 pb-24">
          {articles.map((a) => (
            <li key={a.slug} className="border-t-[3px] border-ink">
              <TransitionLink
                href={`/journal/${a.slug}`}
                className="group grid gap-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline"
              >
                <span className="display display-md group-hover:underline">
                  {a.title}
                </span>
                <span>{a.description}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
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
