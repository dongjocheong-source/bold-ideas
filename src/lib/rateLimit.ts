// Design Ref: §7 Security Considerations — simple fixed-window rate limiter.
// In-memory only; resets on server restart. Sufficient for form-spam
// prevention at this project's scale (single-instance dev/small deployment).

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;

const hits = new Map<string, { count: number; windowStart: number }>();

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    hits.set(key, { count: 1, windowStart: now });
    return false;
  }

  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

export function getClientKey(request: Request): string {
  return request.headers.get("x-forwarded-for") ?? "unknown";
}
