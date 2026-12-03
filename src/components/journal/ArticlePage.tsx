import { Drawing } from "@/components/Drawing";
import { RiseGroups } from "@/components/ui/RiseGroups";
import { PageSchema } from "@/components/PageSchema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle } from "@/content/journal";
import { site } from "@/content/site";
import { jsonLd, pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/transition/TransitionLink";

export function articleMetadata(slug: string): Metadata {
  const a = getArticle(slug);
  return a
    ? pageMeta({
        title: a.title,
        description: a.description,
        path: `/journal/${a.slug}`,
        type: "article",
      })
    : {};
}

const dateText = (iso: string) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

export function ArticlePage({ slug }: { slug: string }) {
  const a = getArticle(slug);
  if (!a) notFound();
  const illustrated = a.blocks.some((b) => b.art);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    dateModified: a.published,
    image: `${site.url}/opengraph-image`,
    "@id": `${site.url}/journal/${a.slug}#article`,
    author: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: `${site.url}/journal/${a.slug}`,
  };
  return (
    <article className="above bg-paper">
      <header className="wrap pb-10 pt-36 md:pt-44">
        <p className="small font-semibold">
          <TransitionLink href="/journal" className="link">
            Journal
          </TransitionLink>
        </p>
        <h1 className="display display-lg mt-4 max-w-[18ch]">{a.title}</h1>
        <p className="small mt-5">
          <time dateTime={a.published}>{dateText(a.published)}</time>
        </p>
      </header>
      <RiseGroups>
      {a.art && (
        <div className="wrap pb-12">
          <Drawing name={a.art} />
        </div>
      )}
      <div className={`wrap grid gap-10 pb-24 text-[1.125rem] leading-[1.6] ${illustrated ? "md:gap-16" : "md:max-w-[46rem]"}`}>
        <p className="lede !max-w-none md:max-w-[46rem]">{a.intro}</p>
        {a.blocks.map((b, i) => (
          <section key={i} data-rise-group className={b.art ? "grid items-center gap-6 md:grid-cols-2 md:gap-14" : "grid gap-4 md:max-w-[46rem]"}>
            {b.art && (
              <div data-rise className={i % 2 ? "md:order-2" : ""}>
                <Drawing name={b.art} />
              </div>
            )}
            <div data-rise className="grid gap-4">
              {b.heading && <h2 className="display display-md">{b.heading}</h2>}
              {b.paragraphs?.map((p, n) => (
                <p key={n}>{p}</p>
              ))}
              {b.list && (
                <ul className="grid list-disc gap-2 pl-6">
                  {b.list.map((item, n) => (
                    <li key={n}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
        <aside className="grid gap-4 md:max-w-[46rem] border-t-[3px] border-ink pt-8">
          <h2 className="display display-md">Read next</h2>
          <ul className="grid gap-2">
            {a.related.map((r) => (
              <li key={r.href}>
                <TransitionLink href={r.href} className="link">
                  {r.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Button href="/start-a-project">Start a project</Button>
          </div>
        </aside>
      </div>
      </RiseGroups>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schema)}
      />
      <PageSchema
        path={`/journal/${a.slug}`}
        name={a.title}
        description={a.description}
        crumbs={[{ name: "Journal", path: "/journal" }]}
      />
    </article>
  );
}
