import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { hasWork } from "@/content/work";
import { site } from "@/content/site";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { PalmMark } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="on-ink above bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-24">
        <div>
          <PalmMark size={72} />
          <p className="display display-md mt-6 max-w-[14ch]">An animation studio in Houston, working everywhere.</p>
        </div>
        <div>
          <h2 className="small font-semibold opacity-70">Who we work with</h2>
          <ul className="mt-4 space-y-2">
            {doors.map((d) => (
              <li key={d.slug}>
                <TransitionLink href={`/${d.slug}`} color={d.color} className="link">
                  {d.audience}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="small font-semibold opacity-70">What we make</h2>
          <ul className="mt-4 space-y-2">
            {disciplines.map((d) => (
              <li key={d.slug}>
                <TransitionLink href={`/${d.slug}`} color={d.color} className="link">
                  {d.name}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="small font-semibold opacity-70">Contact</h2>
          <ul className="mt-4 space-y-2">
            {site.bookingUrl && (
              <li>
                <a className="link" href={site.bookingUrl} target="_blank" rel="noopener">
                  Book a call
                </a>
              </li>
            )}
            <li>
              <a className="link" href={site.phoneHref}>
                {site.phone}
              </a>
            </li>
            <li>
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <TransitionLink href="/animation-studio-houston" className="link">
                The studio in Houston
              </TransitionLink>
            </li>
            {hasWork && (
              <li>
                <TransitionLink href="/work" className="link">
                  Work
                </TransitionLink>
              </li>
            )}
            <li>
              <TransitionLink href="/journal" className="link">
                Journal
              </TransitionLink>
            </li>
            <li className="pt-2 opacity-80">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </li>
          </ul>
        </div>
      </div>
      <p className="wrap small pb-8 opacity-60">© Keach Studio</p>
    </footer>
  );
}
