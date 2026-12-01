import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TransitionProvider } from "@/components/transition/TransitionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SiteCanvas } from "@/components/canvas/SiteCanvas";

export const metadata: Metadata = {
  title: { default: "Keach Studio | Animation studio in Houston", template: "%s | Keach Studio" },
  description:
    "Keach Studio is an animation studio in Houston. 2D, 3D, cel and motion graphics for product teams, agencies, manufacturers and law firms.",
  // Prototype only. Remove at launch so the site can be indexed.
  robots: { index: false, follow: false },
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
      </body>
    </html>
  );
}
