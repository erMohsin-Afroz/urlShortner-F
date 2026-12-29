export interface ShortenRequest {
  url: string;
  expiry?: number;
  short?: string;
}

export interface ShortenResponse {
  url: string;
  short: string;
  expiry: number;
  rate_limit: number;
  rate_limit_reset: number;
}

export function normalizeHref(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `http://${trimmed}`;
}

export async function shortenUrl(payload: ShortenRequest): Promise<ShortenResponse> {
  const baseUrl = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080").replace(/\/+$/, "");

  const response = await fetch(`${baseUrl}/api/v1`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: payload.url.trim(),
      expiry: payload.expiry ?? 24,
      ...(payload.short?.trim() ? { short: payload.short.trim() } : {}),
    }),
  });

  const data = (await response.json().catch(() => ({}))) as Partial<ShortenResponse> & {
    error?: string;
  };

  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }

  return {
    url: data.url ?? payload.url.trim(),
    short: data.short ?? "",
    expiry: data.expiry ?? 24,
    rate_limit: typeof data.rate_limit === "number" ? data.rate_limit : 0,
    rate_limit_reset: typeof data.rate_limit_reset === "number" ? data.rate_limit_reset : 0,
  };
}