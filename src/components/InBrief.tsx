import { TransitionLink } from "@/components/transition/TransitionLink";

/**
 * A plain statement of what the page offers, who it is for and what it costs, with links to
 * related pages. It is written to make sense on its own, so a search engine or an AI
 * assistant can quote it without the rest of the page.
 */
export function InBrief({ text, links = [] }: { text: string; links?: { href: string; label: string }[] }) {
  return (
    <section className="above bg-paper" aria-labelledby="in-brief-title" data-rise-group>
      <div className="wrap grid gap-8 py-20 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:py-24">
        <h2 id="in-brief-title" data-rise className="display display-md">
          In brief
        </h2>
        <div data-rise>
          <p className="lede max-w-[62ch]">{text}</p>
          {links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3" aria-label="Related pages">
              {links.map((l) => (
                <li key={l.href}>
                  <TransitionLink href={l.href} className="link font-semibold">
                    {l.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
