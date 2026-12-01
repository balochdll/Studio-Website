import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TransitionProvider } from "@/components/transition/TransitionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteCanvas } from "@/components/canvas/SiteCanvas";
import { site } from "@/content/site";
import { jsonLd, organizationSchema } from "@/lib/seo";

const HOME_TITLE = "Keach Studio | 2D, 3D and motion graphics animation studio";
const description =
  "Keach Studio is an animation studio in Houston. 2D, 3D, cel and motion graphics for product teams, agencies, manufacturers and law firms.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // The canonical address is set per page (see pageMeta), never here, so that the 404 page
  // and any page that forgets to set one do not claim to be the homepage.
  title: { default: HOME_TITLE, template: "%s | Keach Studio" },
  description,
  openGraph: { title: HOME_TITLE, description, siteName: site.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Controlled by the launch switch in src/content/site.ts.
  robots: site.launched ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#f1f5f7" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-canvas="pending" data-transition="idle">
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <TransitionProvider>
          <SmoothScroll>
            <SiteCanvas />
            <Header />
            <main id="content">{children}</main>
            <Footer />
          </SmoothScroll>
        </TransitionProvider>
        <script type="application/ld+json" data-schema="organization" dangerouslySetInnerHTML={jsonLd(organizationSchema)} />
      </body>
    </html>
  );
}
