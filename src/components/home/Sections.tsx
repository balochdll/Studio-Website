import { QuestionsArt } from "@/components/QuestionsArt";
import { jsonLd } from "@/lib/seo";
import { doors } from "@/content/doors";
import { questions } from "@/content/questions";
import { bookCallHref, site, team } from "@/content/site";
import { BUYERS } from "@/lib/brief";
import { Button } from "@/components/ui/Button";
import { DemoLabel } from "@/components/ui/DemoLabel";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { DoorGlyph } from "./DoorGlyph";

/** The one demonstration that exists so far. Client projects replace it as they arrive. */
export function Demonstration() {
  return (
    <section
      className="on-ink above bg-ink text-paper"
      aria-labelledby="demo-title"
    >
      <div className="wrap grid items-center gap-10 py-24 md:grid-cols-2 md:py-32">
        <div>
          <DemoLabel className="text-lime" />
          <h2 id="demo-title" className="display display-lg mt-5 max-w-[13ch]">
            Take a pump apart by scrolling
          </h2>
          <p className="lede mt-5">
            A centrifugal pump, modelled for this site, that comes apart along
            its shaft and is then cut open to show the impeller. It is the kind
            of film manufacturers ask for.
          </p>
          <div className="mt-8">
            <Button href="/industrial-3d-animation">
              See the demonstration
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[30rem] text-teal">
          <DoorGlyph slug="industrial-3d-animation" />
        </div>
      </div>
    </section>
  );
}

export function Studio() {
  return (
    <section className="above bg-paper" aria-labelledby="studio-title">
      <div className="wrap grid gap-12 py-24 md:grid-cols-2 md:py-32">
        <div>
          <h2 id="studio-title" className="display display-lg max-w-[13ch]">
            A studio in {site.city}, working with clients everywhere
          </h2>
          <p className="lede mt-6">
            Keach Studio is an animation studio based in {site.city}, Texas. We
            make 2D, 3D, hand-drawn and motion graphics films for companies
            across the United States and abroad.
          </p>
          <address className="mt-6 not-italic">
            {site.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-6">
            <TransitionLink
              href="/animation-studio-houston"
              className="link font-semibold"
            >
              About the studio in Houston
            </TransitionLink>
          </p>
        </div>
        <div>
          <h3 className="small font-semibold">Who you will work with</h3>
          <ul className="mt-4 grid gap-6">
            {team.map((person) => (
              <li key={person.name} className="border-t-[3px] border-ink pt-4">
                <p className="display display-md">{person.name}</p>
                <p className="mt-1">{person.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Cost() {
  return (
    <section className="above bg-paper-2" aria-labelledby="cost-title">
      <div className="wrap grid gap-8 py-24 md:grid-cols-2 md:py-32">
        <h2 id="cost-title" className="display display-lg max-w-[12ch]">
          Projects start at {site.startingPrice}
        </h2>
        <div>
          <p className="lede">
            Length, style and how much has to be designed or modelled from
            scratch move the price. Tell us what you need and you get a fixed
            price before any work begins.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/start-a-project">Start a project</Button>
            <Button href={bookCallHref()} variant="secondary">
              Book a call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Questions() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section className="above bg-paper" aria-labelledby="questions-title">
      <div className="wrap grid gap-10 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:py-32">
        <div>
          <h2 id="questions-title" className="display display-lg">
            Questions
          </h2>
          <QuestionsArt className="mt-8" />
        </div>
        <div className="grid">
          {questions.map((item) => (
            <details
              key={item.q}
              className="group border-t-[3px] border-ink py-5"
            >
              <summary className="display display-md flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className="tabular shrink-0 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[60ch]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(schema)}
      />
    </section>
  );
}

const DOOR_COLOR: Record<string, string> = {
  explainer: "var(--orange)",
  agency: "var(--magenta-deep)",
  industrial: "var(--teal)",
  legal: "var(--blue)",
  other: "var(--lime)",
};

/** The first question of the brief, asked on the homepage. Each answer opens the form with it filled in. */
export function Close() {
  const published = new Set(doors.map((d) => d.slug));
  const options = BUYERS.filter(
    (b) => b.id !== "legal" || published.has("legal-animation"),
  );
  return (
    <section
      className="above"
      style={{ background: "var(--lime)" }}
      aria-labelledby="close-title"
    >
      <div className="wrap py-24 md:py-32">
        <h2 id="close-title" className="display display-xl max-w-[12ch]">
          What do you need animated?
        </h2>
        <ul className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {options.map((b) => (
            <li key={b.id}>
              <TransitionLink
                href={`/start-a-project?who=${b.id}`}
                color={DOOR_COLOR[b.id]}
                className="block h-full rounded-2xl bg-paper p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="display display-md block">{b.label}</span>
                <span className="mt-2 block">{b.who}</span>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          Or call{" "}
          <a className="link" href={site.phoneHref}>
            {site.phone}
          </a>{" "}
          or email{" "}
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
