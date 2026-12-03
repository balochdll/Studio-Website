import type { Metadata } from "next";
import { site, team } from "@/content/site";

export const HOME_TITLE =
  "Keach Studio | 2D, 3D and motion graphics animation studio";
export const HOME_DESCRIPTION =
  "Keach Studio makes 2D, 3D, hand-drawn and motion graphics animation for product teams, agencies, manufacturers and law firms, from a studio in Houston.";

const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Keach Studio: an animation studio in Houston",
};

/** Title, description, canonical address and sharing data for one page. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}): Metadata {
  return {
    // `absoluteTitle` is for the homepage, whose title already names the studio.
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // A page that sets its own sharing data must name the image itself: it is not inherited.
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: "en_US",
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SHARE_IMAGE.url],
    },
  };
}

const address = {
  "@type": "PostalAddress",
  streetAddress: site.address[0],
  addressLocality: site.city,
  addressRegion: site.region,
  postalCode: site.postalCode,
  addressCountry: site.country,
};

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;
export const orgRef = { "@id": ORG_ID };

/**
 * The studio, published on every page: one entity that is both the organisation and the
 * local business. Add `sameAs` (social profiles), `geo` and opening hours here once the
 * studio supplies them; nothing is guessed.
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: site.name,
  description:
    "Animation studio in Houston, Texas: 2D, 3D, motion graphics, cel and product animation.",
  url: site.url,
  logo: `${site.url}/apple-icon`,
  image: `${site.url}/opengraph-image`,
  email: site.email,
  telephone: site.phoneHref.replace("tel:", ""),
  address,
  areaServed: [
    { "@type": "City", name: "Houston" },
    { "@type": "Country", name: "United States" },
  ],
  priceRange: `From ${site.startingPrice}`,
  knowsAbout: [
    "2D animation",
    "3D animation",
    "Motion graphics",
    "Cel animation",
    "Product animation",
    "Explainer videos",
    "Industrial 3D animation",
    "Legal animation",
  ],
  employee: team.map((person) => ({
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
  })),
};

/** The website itself, published once on every page. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": SITE_ID,
  name: site.name,
  url: site.url,
  inLanguage: "en-US",
  publisher: orgRef,
};

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** A service the studio sells, as published on a service or buyer page. */
export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(path)}#service`,
    name,
    serviceType: name,
    description,
    url: abs(path),
    provider: { ...orgRef, "@type": "Organization", name: site.name },
    areaServed: { "@type": "Country", name: "United States" },
    offers: {
      "@type": "Offer",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: Number(site.startingPrice.replace(/[^0-9.]/g, "")),
        priceCurrency: "USD",
      },
    },
  };
}

const isoDuration = (seconds: number) =>
  `PT${Math.floor(seconds / 60)}M${seconds % 60}S`;

/** One film, described for search engines. Only films shown on the page are passed in. */
export function videoSchema(
  film: { slug: string; title: string; duration: number; published: string },
  disciplineName: string,
) {
  return {
    "@type": "VideoObject",
    "@id": `${site.url}/work#${film.slug}`,
    name: film.title,
    description: `${film.title}: ${disciplineName.toLowerCase()} made by ${site.name}.`,
    thumbnailUrl: `${site.url}/work/${film.slug}/poster.jpg`,
    contentUrl: `${site.url}/work/${film.slug}/film.mp4`,
    uploadDate: `${film.published}T00:00:00-06:00`,
    duration: isoDuration(film.duration),
    creator: orgRef,
  };
}

export type Crumb = { name: string; path: string };

/** The page, its place in the site and any films on it, as one linked set. */
export function pageSchema({
  path,
  name,
  description,
  crumbs = [],
  videos = [],
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  crumbs?: Crumb[];
  videos?: object[];
  type?: string;
}) {
  const url = abs(path);
  const trail =
    path === "/"
      ? []
      : [{ name: "Home", path: "/" }, ...crumbs, { name, path }];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: "en-US",
        isPartOf: { "@id": SITE_ID },
        about: orgRef,
        ...(trail.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      },
      ...(trail.length
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: trail.map((c, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: c.name,
                item: abs(c.path),
              })),
            },
          ]
        : []),
      ...videos,
    ],
  };
}

/** Every indexable page, for the sitemap. */
export function sitePaths(
  doors: { slug: string }[],
  disciplines: { slug: string }[],
  articles: { slug: string }[] = [],
): string[] {
  return [
    "/",
    "/services",
    ...disciplines.map((d) => `/${d.slug}`),
    ...doors.map((d) => `/${d.slug}`),
    "/animation-studio-houston",
    "/journal",
    ...articles.map((a) => `/journal/${a.slug}`),
    "/start-a-project",
  ];
}

export function jsonLd(data: unknown): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
