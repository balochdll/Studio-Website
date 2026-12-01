import { doors } from "@/content/doors";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { DoorGlyph } from "./DoorGlyph";

/** Four flat fields of cel paint, one per kind of client. */
export function Doors() {
  return (
    <section id="what-we-make" className="above bg-paper">
      <div className="wrap pb-10 pt-24 md:pt-32">
        <h2 className="display display-lg max-w-[16ch]">Four kinds of client, four ways in</h2>
        <p className="lede mt-5">Pick the one closest to you. Each page shows how the work runs and what it costs to start.</p>
      </div>
      <ul className="grid md:grid-cols-2">
        {doors.map((d) => (
          <li key={d.slug}>
            <TransitionLink
              href={`/${d.slug}`}
              color={d.color}
              className="group grid min-h-[22rem] grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] items-end gap-6 p-[var(--gutter)] md:min-h-[26rem]"
              style={{ background: d.color, color: d.on === "ink" ? "var(--ink)" : "var(--paper)" }}
            >
              <span>
                <span className="small block font-semibold">{d.audience}</span>
                <span className="display display-md mt-3 block max-w-[14ch]">{d.headline}</span>
                <span className="link mt-5 inline-block font-semibold">See how it runs</span>
              </span>
              <span className="self-start transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-105">
                <DoorGlyph slug={d.slug} />
              </span>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
