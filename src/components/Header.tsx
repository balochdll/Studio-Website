import { doors } from "@/content/doors";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { Logo } from "@/components/Logo";
import { MobileMenu } from "@/components/MobileMenu";

export function Header() {
  return (
    <header className="wrap pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between py-4">
      <TransitionLink
        href="/"
        aria-label="Keach Studio, home"
        className="pointer-events-auto rounded-2xl bg-paper/85 px-3 py-2 backdrop-blur-md"
      >
        <Logo />
      </TransitionLink>
      <nav
        aria-label="Main"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-paper/85 p-1.5 backdrop-blur-md"
      >
        <ul className="hidden items-center lg:flex">
          <li>
            <TransitionLink href="/services" className="block rounded-full px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-ink hover:text-paper">
              Services
            </TransitionLink>
          </li>
          {doors.map((d) => (
            <li key={d.slug}>
              <TransitionLink
                href={`/${d.slug}`}
                color={d.color}
                className="block rounded-full px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-ink hover:text-paper"
              >
                {d.nav}
              </TransitionLink>
            </li>
          ))}
        </ul>
        <MobileMenu />
        <TransitionLink
          href="/start-a-project"
          className="btn btn-primary !min-h-[2.75rem] !px-5 text-[0.9375rem]"
        >
          Start a project
        </TransitionLink>
      </nav>
    </header>
  );
}
