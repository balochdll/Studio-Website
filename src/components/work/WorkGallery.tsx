"use client";

import { useEffect, useRef, useState } from "react";
import { disciplines } from "@/content/disciplines";
import { bookCallHref, site } from "@/content/site";
import { formatDuration, type WorkItem } from "@/content/work";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/transition/TransitionLink";
import { setScrollLocked } from "@/components/SmoothScroll";

const byslug = new Map(disciplines.map((d) => [d.slug, d]));

/**
 * A tile's silent loop plays while the pointer is over it. On touch screens, where
 * nothing hovers, it plays while the tile is mostly on screen. With motion reduced
 * it never plays by itself: the still stays, and the film opens on request.
 */
function useLoop(
  video: React.RefObject<HTMLVideoElement | null>,
  always: boolean,
) {
  useEffect(() => {
    const el = video.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => void el.play().catch(() => {});
    const stop = () => el.pause();
    if (!always && matchMedia("(hover: hover)").matches) {
      const host = el.parentElement!;
      host.addEventListener("pointerenter", play);
      host.addEventListener("pointerleave", stop);
      host.addEventListener("focusin", play);
      host.addEventListener("focusout", stop);
      return () => {
        host.removeEventListener("pointerenter", play);
        host.removeEventListener("pointerleave", stop);
        host.removeEventListener("focusin", play);
        host.removeEventListener("focusout", stop);
      };
    }
    const seen = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : stop()),
      { threshold: always ? 0.4 : 0.7 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, [video, always]);
}

function Tile({
  item,
  onOpen,
  autoplay,
  pair,
  eager,
}: {
  item: WorkItem;
  onOpen: () => void;
  autoplay: boolean;
  pair: boolean;
  /** The first tiles of the Work page are its largest content, so their stills load at once. */
  eager: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  useLoop(video, autoplay);
  const d = byslug.get(item.discipline)!;
  return (
    <button
      type="button"
      data-work={item.slug}
      aria-label={`Play ${item.title} (${d.name}, ${formatDuration(item.duration)})`}
      onClick={onOpen}
      className="work-tile group relative block aspect-video w-full overflow-hidden rounded-2xl bg-ink text-left text-paper"
      style={{ "--tile": d.color } as React.CSSProperties}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--py", `${e.clientY - box.top}px`);
      }}
    >
      {/* The still is an ordinary image so the browser can leave it until it nears the screen. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/work/${item.slug}/poster.jpg`}
        alt=""
        width={960}
        height={540}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
        className={`absolute inset-0 h-full w-full ${item.aspect < 1.6 ? "object-contain" : "object-cover"}`}
      />
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        src={`/work/${item.slug}/preview.mp4`}
        aria-hidden="true"
        tabIndex={-1}
        className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${item.aspect < 1.6 ? "object-contain" : "object-cover"}`}
      />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent p-5 pt-16">
        <span>
          <span className="small flex items-center gap-2 font-semibold">
            <span
              className="size-2.5 rounded-full"
              style={{ background: "var(--tile)" }}
            />
            {d.name}
          </span>
          <span
            className={`display mt-1 block ${pair ? "text-[1.375rem] leading-none" : "display-md"}`}
          >
            {item.title}
          </span>
        </span>
        <span className="small tabular shrink-0 rounded-full bg-paper/15 px-2.5 py-1 font-semibold backdrop-blur">
          {formatDuration(item.duration)}
        </span>
      </span>
      <span className="work-play" aria-hidden="true">
        Play
      </span>
      <span className="sr-only">Play {item.title}</span>
    </button>
  );
}

/** The grid of films, an optional filter by discipline, and the player they open in. */
type GalleryProps = {
  items: WorkItem[];
  filter?: boolean;
  /** Two tiles side by side, no third column. */ pair?: boolean;
  /** Play whenever on screen, not only on hover. */ autoplay?: boolean;
};

export function WorkGallery({
  items,
  filter = false,
  pair = false,
  autoplay = false,
}: GalleryProps) {
  const [only, setOnly] = useState<string>("all");
  const [open, setOpen] = useState<WorkItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const used = disciplines.filter((d) =>
    items.some((w) => w.discipline === d.slug),
  );
  const shown =
    only === "all" ? items : items.filter((w) => w.discipline === only);

  useEffect(() => {
    if (open && !dialog.current?.open) {
      dialog.current?.showModal();
      setScrollLocked(true);
    }
  }, [open]);

  const chip = (value: string, label: string, count: number) => (
    <li key={value}>
      <button
        type="button"
        aria-pressed={only === value}
        onClick={() => setOnly(value)}
        className="small rounded-full px-4 py-2.5 font-semibold ring-[1.5px] ring-ink transition-colors hover:bg-ink hover:text-paper aria-pressed:bg-ink aria-pressed:text-paper"
      >
        {label} <span className="tabular opacity-60">{count}</span>
      </button>
    </li>
  );

  return (
    <>
      {filter && used.length > 1 && (
        <ul className="mb-10 flex flex-wrap gap-2" aria-label="Show only">
          {chip("all", "All work", items.length)}
          {used.map((d) =>
            chip(
              d.slug,
              d.name,
              items.filter((w) => w.discipline === d.slug).length,
            ),
          )}
        </ul>
      )}
      <ul
        className={`grid gap-5 ${pair ? "sm:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3"}`}
      >
        {shown.map((item, i) => (
          <li key={item.slug} className="contents">
            <span className="block">
              <Tile
                item={item}
                onOpen={() => setOpen(item)}
                autoplay={autoplay}
                pair={pair}
                eager={filter && i < 3}
              />
            </span>
            {filter && i === Math.min(3, shown.length - 1) && (
              <span className="block">
                <TransitionLink
                  href="/start-a-project"
                  className="group flex aspect-video w-full flex-col justify-between rounded-2xl bg-magenta p-6 text-paper transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="small font-semibold">
                    Projects start at {site.startingPrice}
                  </span>
                  <span className="display display-lg max-w-[9ch]">
                    Your film goes here
                  </span>
                  <span className="font-semibold underline underline-offset-4">
                    Start a project
                  </span>
                </TransitionLink>
              </span>
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={open ? open.title : "Film"}
        onClose={() => {
          setScrollLocked(false);
          setOpen(null);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="on-ink m-auto w-[min(72rem,calc(100vw-2rem))] max-w-none rounded-2xl bg-ink p-0 text-paper backdrop:bg-ink/85"
      >
        {open && (
          <div className="grid max-h-[calc(100dvh-2rem)] grid-rows-[minmax(0,1fr)_auto]">
            <video
              key={open.slug}
              controls
              autoPlay
              playsInline
              poster={`/work/${open.slug}/poster.jpg`}
              src={`/work/${open.slug}/film.mp4`}
              className="max-h-full min-h-0 w-full bg-black"
              style={{ aspectRatio: open.aspect }}
            />
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 p-5">
              <div>
                <p className="display display-md">{open.title}</p>
                <p className="small mt-1 opacity-80">
                  {byslug.get(open.discipline)!.name}
                  {open.client ? `, for ${open.client}` : ""}. Want something
                  like it?
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/start-a-project">Start a project</Button>
                <Button href={bookCallHref()} variant="secondary">
                  Book a call
                </Button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => dialog.current?.close()}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
