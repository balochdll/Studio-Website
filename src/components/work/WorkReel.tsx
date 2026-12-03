"use client";

import { useEffect, useRef } from "react";
import type { WorkItem } from "@/content/work";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/transition/TransitionLink";

/**
 * Homepage strip: the films drift past as silent loops. They play only while the
 * strip is on screen. With motion reduced nothing moves; the strip scrolls by hand.
 */
export function WorkReel({ items }: { items: WorkItem[] }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = [...el.querySelectorAll("video")];
    const seen = new IntersectionObserver(([entry]) => {
      for (const v of videos) {
        if (entry.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      }
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  if (items.length === 0) return null;
  const row = (copy: boolean) =>
    items.map((item) => (
      <li
        key={`${item.slug}${copy ? "-copy" : ""}`}
        aria-hidden={copy || undefined}
        className="w-[min(78vw,30rem)] shrink-0"
      >
        <TransitionLink
          href="/work"
          tabIndex={copy ? -1 : undefined}
          className="group relative block aspect-video overflow-hidden rounded-2xl bg-black"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/work/${item.slug}/poster.jpg`}
            alt=""
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full ${item.aspect < 1.6 ? "object-contain" : "object-cover"}`}
          />
          <video
            muted
            loop
            playsInline
            preload="none"
            src={`/work/${item.slug}/preview.mp4`}
            aria-hidden="true"
            tabIndex={-1}
            className={`relative h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${item.aspect < 1.6 ? "object-contain" : "object-cover"}`}
          />
          <span className="small absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12 font-semibold">
            {item.title}
          </span>
        </TransitionLink>
      </li>
    ));

  return (
    <section
      ref={root}
      className="on-ink above overflow-hidden bg-ink py-24 text-paper md:py-32"
      aria-labelledby="work-reel-title"
    >
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 id="work-reel-title" className="display display-lg max-w-[12ch]">
          Films we have made
        </h2>
        <div className="flex flex-wrap gap-3">
          <Button href="/work">See all the work</Button>
          <Button href="/start-a-project" variant="secondary">
            Start a project
          </Button>
        </div>
      </div>
      <ul className="work-reel mt-12 flex w-max gap-5 pl-[var(--gutter)]">
        {row(false)}
        {row(true)}
      </ul>
    </section>
  );
}
