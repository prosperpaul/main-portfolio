import { NextResponse, type NextRequest } from "next/server";

// A PageSpeed run usually takes 10–30s.
export const maxDuration = 60;

export type Rating = "good" | "average" | "poor";
export type SpeedMetric = { label: string; value: string; rating: Rating };
export type SpeedResult = { url: string; score: number; metrics: SpeedMetric[] };

const METRICS: [audit: string, label: string][] = [
  ["largest-contentful-paint", "Largest Contentful Paint"],
  ["first-contentful-paint", "First Contentful Paint"],
  ["total-blocking-time", "Total Blocking Time"],
  ["cumulative-layout-shift", "Cumulative Layout Shift"],
  ["speed-index", "Speed Index"],
];

type Audit = { score: number | null; displayValue?: string };
type PsiResponse = {
  lighthouseResult?: {
    finalUrl?: string;
    finalDisplayedUrl?: string;
    categories?: { performance?: { score: number | null } };
    audits?: Record<string, Audit>;
  };
};

const rate = (score: number | null): Rating =>
  score === null ? "average" : score >= 0.9 ? "good" : score >= 0.5 ? "average" : "poor";

function normalizeUrl(input: string): URL | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname.includes(".")) return null;
    return url;
  } catch {
    return null;
  }
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function GET(req: NextRequest) {
  const target = normalizeUrl(req.nextUrl.searchParams.get("url") ?? "");
  if (!target) return fail("Please enter a valid website address, like example.com.", 400);

  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", target.toString());
  api.searchParams.set("strategy", "mobile");
  api.searchParams.set("category", "performance");
  // Optional: a free Google API key raises the rate limit. Set PAGESPEED_API_KEY in Vercel.
  if (process.env.PAGESPEED_API_KEY) api.searchParams.set("key", process.env.PAGESPEED_API_KEY);

  let res: Response;
  try {
    res = await fetch(api, { cache: "no-store", signal: AbortSignal.timeout(55_000) });
  } catch {
    return fail("The speed test took too long. Please try again.", 504);
  }

  if (res.status === 429)
    return fail(
      "The speed checker is busy right now. Send me your link in the brief below and I’ll run a full audit for you.",
      429,
    );
  if (!res.ok) return fail("Couldn't analyse that site. Check the address is correct and publicly reachable.", 502);

  const data = (await res.json()) as PsiResponse;
  const lh = data.lighthouseResult;
  const perf = lh?.categories?.performance?.score;
  if (!lh || perf == null) return fail("Couldn't get a score for that site. Please try again.", 502);

  const result: SpeedResult = {
    url: lh.finalDisplayedUrl ?? lh.finalUrl ?? target.toString(),
    score: Math.round(perf * 100),
    metrics: METRICS.flatMap(([id, label]) => {
      const audit = lh.audits?.[id];
      return audit?.displayValue ? [{ label, value: audit.displayValue, rating: rate(audit.score) }] : [];
    }),
  };
  return NextResponse.json(result);
}
