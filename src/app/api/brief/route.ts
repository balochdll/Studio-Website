import { buildEmail, validateBrief } from "@/lib/brief";
import { site } from "@/content/site";
import { createLimiter } from "@/lib/rateLimit";

const MAX_BYTES = 20_000;
const SEND_TIMEOUT_MS = 10_000;
/** At most this many briefs from one address in each window. */
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED = 5000;

// A brake on casual flooding, per server instance. See src/lib/rateLimit.ts.
const limiter = createLimiter({ limit: RATE_LIMIT, windowMs: RATE_WINDOW_MS, maxTracked: MAX_TRACKED });

function recipients(): string[] {
  const fromEnv = process.env.BRIEF_RECIPIENTS?.split(",").map((s) => s.trim()).filter(Boolean);
  return fromEnv?.length ? fromEnv : site.briefRecipients;
}

/** Reads the body, giving up as soon as it passes the limit instead of buffering all of it. */
async function readLimited(request: Request): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/**
 * Receives a project brief and emails it to the studio through Resend.
 * Needs two environment variables: RESEND_API_KEY and BRIEF_FROM (a sender
 * address on a domain verified with Resend). Without them it answers 503 and
 * the form offers the visitor an ordinary email link instead.
 */
export async function POST(request: Request) {
  // Only this site's own form may post here, and only as JSON. That stops a form on
  // another website from submitting on a visitor's behalf.
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return Response.json({ error: "unsupported" }, { status: 415 });
  }
  const origin = request.headers.get("origin");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      /* treated as a mismatch below */
    }
    // Behind a proxy the address the visitor used may be in any of these, so accept a match with any.
    const ours = [
      request.headers.get("x-forwarded-host")?.split(",")[0]?.trim(),
      request.headers.get("host"),
      new URL(site.url).host,
      `www.${new URL(site.url).host}`,
    ];
    if (!ours.includes(originHost)) return Response.json({ error: "forbidden" }, { status: 403 });
  }

  const raw = await readLimited(request);
  if (raw === null) return Response.json({ error: "too_large" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const result = validateBrief(body);
  if (!result.ok) return Response.json({ error: "invalid", fields: result.errors }, { status: 400 });

  // The visitor's address as reported by the host's proxy. It can be forged by a determined
  // sender, so this is a brake, not a wall. If the host reports no address, nobody is limited:
  // putting every visitor in one shared bucket would block real enquiries.
  const ip = request.headers.get("x-real-ip")?.trim() || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (ip && !limiter.allowed(ip, Date.now())) return Response.json({ error: "too_many" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.BRIEF_FROM;
  if (!key || !from) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(buildEmail(result.brief, { from, to: recipients(), suspectedSpam: result.spam })),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!sent.ok) {
      // Logged so the studio's developer can see that briefs are not arriving.
      console.error(`Brief email failed: Resend answered ${sent.status}`);
      return Response.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Brief email failed:", error instanceof Error ? error.name : "unknown error");
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
