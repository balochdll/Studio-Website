import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TransitionProvider } from "@/components/transition/TransitionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteCanvasLazy } from "@/components/canvas/SiteCanvasLazy";
import { site } from "@/content/site";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  jsonLd,
  organizationSchema,
  websiteSchema,
} from "@/lib/seo";

const description = HOME_DESCRIPTION;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The canonical address is set per page (see pageMeta), never here, so that the 404 page
  // and any page that forgets to set one do not claim to be the homepage.
  title: { default: HOME_TITLE, template: "%s | Keach Studio" },
  description,
  openGraph: {
    title: HOME_TITLE,
    description,
    siteName: site.name,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  // Controlled by the launch switch in src/content/site.ts.
  robots: site.launched
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f1f5f7" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-canvas="pending" data-transition="idle">
      <head>
        {/* With scripts off there is no 3D and no scroll animation: every pinned stage becomes
            an ordinary section showing its still artwork and all of its text. */}
        <noscript>
          <style>{`.stage-runway,.machine{height:auto!important}.stage-runway>.sticky,.machine>.sticky{position:static!important}.stage-still,.machine-still,.static-burst{display:block!important}.stage-step,.machine-step{opacity:1!important}.stage-step p,.machine-step p{display:block!important}.stage-copy,.machine-copy{padding-top:2rem!important}.machine-live{display:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <TransitionProvider>
          <SmoothScroll>
            <SiteCanvasLazy />
            <Header />
            <main id="content">{children}</main>
            <Footer />
          </SmoothScroll>
        </TransitionProvider>
        <script
          type="application/ld+json"
          data-schema="organization"
          dangerouslySetInnerHTML={jsonLd(organizationSchema)}
        />
        <script
          type="application/ld+json"
          data-schema="website"
          dangerouslySetInnerHTML={jsonLd(websiteSchema)}
        />
      </body>
    </html>
  );
}
