"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { site } from "@/content/site";
import { hasWork } from "@/content/work";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { setScrollLocked } from "@/components/SmoothScroll";

/**
 * Full-screen menu for screens too narrow for the header links. Built on the
 * browser's own dialog, so focus stays inside it and Escape closes it.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const close = () => dialog.current?.close();

  // Arriving on a new page closes the menu, and leaving the page never leaves scrolling locked.
  useEffect(() => {
    dialog.current?.close();
    setScrollLocked(false);
    return () => setScrollLocked(false);
  }, [pathname]);

  return (
    <>
      {/* The wrapper does the hiding: the button's own display rule would win over a utility class. */}
      <span className="lg:hidden">
        <button
          type="button"
          className="btn btn-secondary !min-h-[2.75rem] !px-5 text-[0.9375rem] max-sm:!px-3.5 max-sm:text-[0.875rem]"
          aria-haspopup="dialog"
          onClick={() => {
            dialog.current?.showModal();
            setScrollLocked(true);
          }}
        >
          Menu
        </button>
      </span>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={() => setScrollLocked(false)}
        className="on-ink m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto bg-ink p-0 text-paper backdrop:bg-ink"
      >
        <div className="wrap grid min-h-full content-start gap-10 py-5">
          <div className="flex items-center justify-between">
            <p className="small font-semibold">Menu</p>
            <button
              type="button"
              className="btn btn-secondary !min-h-[2.75rem] !px-5 text-[0.9375rem]"
              onClick={close}
            >
              Close
            </button>
          </div>
          <nav aria-label="Who we work with">
            <h2 className="small font-semibold opacity-80">Who we work with</h2>
            <ul className="mt-3 grid gap-2">
              {doors.map((d) => (
                <li key={d.slug}>
                  <TransitionLink
                    href={`/${d.slug}`}
                    color={d.color}
                    onClick={close}
                    className="display display-md block py-1"
                  >
                    {d.audience}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="What we make">
            <h2 className="small font-semibold opacity-80">What we make</h2>
            <ul className="mt-3 grid gap-2">
              {disciplines.map((d) => (
                <li key={d.slug}>
                  <TransitionLink
                    href={`/${d.slug}`}
                    color={d.color}
                    onClick={close}
                    className="display display-md block py-1"
                  >
                    {d.name}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-3 pb-6">
            {hasWork && (
              <TransitionLink href="/work" onClick={close} className="btn btn-secondary">
                See the work
              </TransitionLink>
            )}
            <TransitionLink
              href="/start-a-project"
              onClick={close}
              className="btn btn-primary"
            >
              Start a project
            </TransitionLink>
            <a className="link" href={site.phoneHref}>
              {site.phone}
            </a>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
