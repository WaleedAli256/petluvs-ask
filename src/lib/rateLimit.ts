// A fixed window rate limit per visitor address for the MCP route. Counts live in this process,
// which is enough for one demo server. A site with several copies would keep them in a shared store.

const windows = new Map<string, { start: number; count: number }>();

export function visitorAddress(headers: Headers, trustedHeader = 'x-real-ip') {
  return headers.get(trustedHeader)?.trim() || 'unknown';
}

export function takeRateLimit(address: string, limit = 60, windowMs = 60_000, now = Date.now()) {
  for (const [key, entry] of windows) {
    if (now - entry.start >= windowMs) {
      windows.delete(key);
    }
  }

  const entry = windows.get(address);
  if (entry) {
    entry.count += 1;
    return {
      ok: entry.count <= limit,
      retryAfterSeconds: Math.ceil((entry.start + windowMs - now) / 1000),
    };
  }

  windows.set(address, { start: now, count: 1 });
  return { ok: true, retryAfterSeconds: 0 };
}

export function tooManyRequests(retryAfterSeconds: number) {
  return Response.json(
    { jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Too many requests, retry later.' } },
    { status: 429, headers: { 'Retry-After': String(retryAfterSeconds) } },
  );
}
