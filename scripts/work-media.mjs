#!/usr/bin/env node
// Turns one source film into what the Work page needs:
//   public/work/<slug>/poster.jpg   a still, shown before anything loads
//   public/work/<slug>/preview.mp4  a short silent loop for the tile (about 6 seconds)
//   public/work/<slug>/film.mp4     the whole film at 720p, for the player
// Usage: node scripts/work-media.mjs <source file> <slug> [preview start, seconds]
// Needs ffmpeg and ffprobe. Prints the aspect and duration to copy into src/content/work.ts.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";

const [src, slug, startArg] = process.argv.slice(2);
if (!src || !/^[a-z0-9-]+$/.test(slug ?? "")) {
  console.error("usage: node scripts/work-media.mjs <source file> <slug> [preview start, seconds]");
  process.exit(1);
}
const probe = JSON.parse(
  execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", src], { encoding: "utf8" }),
);
const { width, height } = probe.streams[0];
const duration = Number(probe.format.duration);
const start = startArg ? Number(startArg) : duration > 12 ? duration * 0.3 : 0;
const length = Math.min(6, duration - start);
const out = `public/work/${slug}`;
mkdirSync(out, { recursive: true });
const ff = (...args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
const even = (w) => `scale=${w}:-2:flags=lanczos`;

ff("-ss", String(start + length / 2), "-i", src, "-frames:v", "1", "-vf", even(Math.min(width, 960)), "-q:v", "4", `${out}/poster.jpg`);
ff("-ss", String(start), "-t", String(length), "-i", src, "-an", "-vf", `${even(Math.min(width, 640))},fps=24`, "-c:v", "libx264", "-crf", "30", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", `${out}/preview.mp4`);
ff("-i", src, "-vf", even(Math.min(width, 1280)), "-c:v", "libx264", "-crf", "28", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", `${out}/film.mp4`);

console.log(JSON.stringify({ slug, aspect: Number((width / height).toFixed(3)), duration: Math.round(duration) }));
