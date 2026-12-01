/**
 * A small in-memory rate limiter: at most `limit` events per key in each
 * `windowMs`. It lives in one server instance's memory, so it slows casual
 * flooding and is not a guarantee.
 */
export function createLimiter({ limit, windowMs, maxTracked }: { limit: number; windowMs: number; maxTracked: number }) {
  const recent = new Map<string, number[]>();

  function allowed(key: string, now: number): boolean {
    const times = (recent.get(key) ?? []).filter((t) => now - t < windowMs);
    if (times.length >= limit) {
      recent.set(key, times);
      return false;
    }
    times.push(now);
    // Re-insert so the map stays ordered from least to most recently seen.
    recent.delete(key);
    recent.set(key, times);
    // Keep the table bounded: drop expired entries, then the least recently seen.
    if (recent.size > maxTracked) {
      for (const [k, v] of recent) if (v.every((t) => now - t >= windowMs)) recent.delete(k);
      for (const k of recent.keys()) {
        if (recent.size <= maxTracked) break;
        recent.delete(k);
      }
    }
    return true;
  }

  return { allowed, size: () => recent.size };
}
