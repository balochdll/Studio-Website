import type { Metadata } from "next";
import { site } from "@/content/site";

export const HOME_TITLE = "Keach Studio | 2D, 3D and motion graphics animation studio";
export const HOME_DESCRIPTION =
  "Keach Studio is an animation studio in Houston. 2D, 3D, cel and motion graphics for product teams, agencies, manufacturers and law firms.";

const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Keach Studio: an animation studio in Houston" };

/** Title, description, canonical address and sharing data for one page. */
export function pageMeta({ title, description, path, type = "website", absoluteTitle = false }: { title: string; description: string; path: string; type?: "website" | "article"; absoluteTitle?: boolean }): Metadata {
  return {
    // `absoluteTitle` is for the homepage, whose title already names the studio.
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // A page that sets its own sharing data must name the image itself: it is not inherited.
    openGraph: { title, description, url: path, siteName: site.name, type, locale: "en_US", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE.url] },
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

/** The studio as an organisation, published on every page. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address,
};

/** The studio as a local business, published on the Houston page. */
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#studio`,
  // The same business as the organisation published on every page.
  parentOrganization: { "@id": `${site.url}/#organization` },
  name: site.name,
  description: "Animation studio in Houston, Texas: 2D, 3D, motion graphics, cel and product animation.",
  url: `${site.url}/animation-studio-houston`,
  email: site.email,
  telephone: site.phone,
  address,
};

/** Every indexable page, for the sitemap. */
export function sitePaths(doors: { slug: string }[], disciplines: { slug: string }[], articles: { slug: string }[] = []): string[] {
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
