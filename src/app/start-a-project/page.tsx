import type { Metadata } from "next";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Tell Keach Studio what you need animated. Projects start at $5,000.",
};

export default function StartAProject() {
  return (
    <section className="above" style={{ background: "var(--lime)" }}>
      <div className="wrap grid min-h-[100svh] content-end gap-8 pb-16 pt-32">
        <RevealText as="h1" className="display display-xl max-w-[12ch]">
          Tell us what you need animated
        </RevealText>
        <p className="lede">
          The project brief form is being built. Until it is ready, email or call and say what you need, when you need
          it and roughly what you have to spend. Projects start at {site.startingPrice}.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href={`mailto:${site.email}`}>Email {site.email}</Button>
          <Button href={site.phoneHref} variant="secondary">
            Call {site.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
