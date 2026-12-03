import { disciplines } from "@/content/disciplines";
import { doors } from "@/content/doors";
import { articles } from "@/content/journal";
import { site } from "@/content/site";
import { hasWork } from "@/content/work";

/**
 * A plain-text summary of the site for AI assistants (the llms.txt convention), written
 * from the same content as the pages so it cannot drift out of date.
 */
export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is an animation studio in Houston, Texas. It makes 2D animation, 3D animation, motion graphics, hand-drawn cel and character animation, and product animation for companies in the United States and abroad. It does not do stop motion. Projects start at ${site.startingPrice}, most take ${site.typicalTimeline}, and every client gets a fixed price before any work begins.`,
    "",
    "## Who it works with",
    "",
    ...doors.map((d) => `- [${d.metaTitle}](${u(`/${d.slug}`)}): ${d.metaDescription}`),
    "",
    "## What it makes",
    "",
    `- [Animation services](${u("/services")}): all five kinds of animation on one page`,
    ...disciplines.map((d) => `- [${d.name}](${u(`/${d.slug}`)}): ${d.metaDescription}`),
    "",
    ...(hasWork ? ["## Work", "", `- [Work](${u("/work")}): films the studio has made, by type of animation`, ""] : []),
    "## Journal",
    "",
    `- [Journal](${u("/journal")}): plain answers to what people ask before they commission an animation`,
    ...articles.map((a) => `- [${a.title}](${u(`/journal/${a.slug}`)}): ${a.description}`),
    "",
    "## Contact",
    "",
    `- [Start a project](${u("/start-a-project")}): a four-step project brief`,
    `- [The studio in Houston](${u("/animation-studio-houston")}): ${site.address.join(", ")}`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
