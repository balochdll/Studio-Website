import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { disciplines } from "@/content/disciplines";
import { formatDuration, visibleWork, work } from "@/content/work";

describe("work", () => {
  it("shows a film only once it is cleared, unless previewing", () => {
    const items = [
      { ...work[0], slug: "a", cleared: true },
      { ...work[0], slug: "b", cleared: false },
    ];
    expect(visibleWork(items, false).map((w) => w.slug)).toEqual(["a"]);
    expect(visibleWork(items, true).map((w) => w.slug)).toEqual(["a", "b"]);
  });

  it("gives every film a unique slug and a real discipline", () => {
    expect(new Set(work.map((w) => w.slug)).size).toBe(work.length);
    const known = new Set<string>(disciplines.map((d) => d.slug));
    for (const w of work) expect(known.has(w.discipline), w.slug).toBe(true);
  });

  it("has media on disk for every cleared film", () => {
    for (const w of work.filter((x) => x.cleared)) {
      for (const file of ["poster.jpg", "preview.mp4", "film.mp4"]) expect(existsSync(`public/work/${w.slug}/${file}`), `${w.slug}/${file}`).toBe(true);
    }
  });

  it("formats lengths as minutes and seconds", () => {
    expect(formatDuration(5)).toBe("0:05");
    expect(formatDuration(103)).toBe("1:43");
  });
});
