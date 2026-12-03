import { disciplines } from "@/content/disciplines";
import { WORK_PUBLISHED, type WorkItem } from "@/content/work";
import { jsonLd, pageSchema, videoSchema, type Crumb } from "@/lib/seo";

/** Publishes the page, its breadcrumb trail and the films shown on it for search engines. */
export function PageSchema({
  path,
  name,
  description,
  crumbs,
  films = [],
  type,
}: {
  path: string;
  name: string;
  description: string;
  crumbs?: Crumb[];
  films?: WorkItem[];
  type?: string;
}) {
  const videos = films.map((f) =>
    videoSchema(
      { ...f, published: f.published ?? WORK_PUBLISHED },
      disciplines.find((d) => d.slug === f.discipline)?.name ?? "Animation",
    ),
  );
  return (
    <script
      type="application/ld+json"
      data-schema="page"
      dangerouslySetInnerHTML={jsonLd(
        pageSchema({ path, name, description, crumbs, videos, type }),
      )}
    />
  );
}
