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
        className="pointer-events-auto rounded-2xl bg-paper/85 px-3 py-2 backdrop-blur-md max-sm:px-2"
      >
        <Logo />
      </TransitionLink>
      <nav
        aria-label="Main"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-paper/85 p-1.5 backdrop-blur-md"
      >
        <ul className="hidden items-center lg:flex">
          <li>
            <TransitionLink
              href="/services"
              className="block rounded-full px-4 py-2.5 text-[0.9375rem] font-medium hover:bg-ink hover:text-paper"
            >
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
        {/* On the very narrowest phones there is only room for the menu, which holds this link too. */}
        <span className="max-[349px]:hidden">
          <TransitionLink
            href="/start-a-project"
            className="btn btn-primary !min-h-[2.75rem] !px-5 text-[0.9375rem] max-sm:!px-3.5 max-sm:text-[0.875rem]"
          >
            Start a project
          </TransitionLink>
        </span>
      </nav>
    </header>
  );
}
