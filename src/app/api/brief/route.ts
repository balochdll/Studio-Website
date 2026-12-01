import { briefToText, validateBrief, BUYERS } from "@/lib/brief";
import { site } from "@/content/site";

const MAX_BYTES = 20_000;

function recipients(): string[] {
  const fromEnv = process.env.BRIEF_RECIPIENTS?.split(",").map((s) => s.trim()).filter(Boolean);
  return fromEnv?.length ? fromEnv : site.briefRecipients;
}

/**
 * Receives a project brief and emails it to the studio through Resend.
 * Needs two environment variables: RESEND_API_KEY and BRIEF_FROM (a sender
 * address on a domain verified with Resend). Without them it answers 503 and
 * the form offers the visitor an ordinary email link instead.
 */
export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BYTES) return Response.json({ error: "too_large" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const result = validateBrief(body);
  if (!result.ok) return Response.json({ error: "invalid", fields: result.errors }, { status: 400 });
  // Automated submissions are told all is well and then dropped.
  if (result.spam) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.BRIEF_FROM;
  if (!key || !from) return Response.json({ error: "not_configured" }, { status: 503 });

  const { brief } = result;
  const buyer = BUYERS.find((b) => b.id === brief.buyer);
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: recipients(),
      reply_to: brief.email,
      subject: `New project brief: ${buyer?.who ?? "Website"} (${brief.budget})`,
      text: briefToText(brief),
    }),
  }).catch(() => null);

  if (!sent?.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true });
}
