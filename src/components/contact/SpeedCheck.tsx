"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FaArrowRight, FaGaugeHigh, FaRotateRight } from "react-icons/fa6";
import type { Rating, SpeedResult } from "@/app/api/speed/route";

const LOADING_STEPS = [
  "Loading your site on a simulated mobile phone…",
  "Measuring how fast the main content appears…",
  "Checking how long the page is blocked…",
  "Calculating your performance score…",
];

const ratingColor: Record<Rating, string> = {
  good: "#22c55e",
  average: "#f59e0b",
  poor: "#ef4444",
};

const scoreRating = (score: number): Rating => (score >= 90 ? "good" : score >= 50 ? "average" : "poor");

const verdict: Record<Rating, string> = {
  good: "Great score! Want to keep it this fast as your product grows?",
  average: "There’s room to improve, and every second counts for conversions. I can make it faster.",
  poor: "Slow pages lose visitors before they ever see your offer. Let’s fix that.",
};

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; result: SpeedResult };

export default function SpeedCheck({ onFix }: { onFix: (result: SpeedResult) => void }) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (status.kind !== "loading") return;
    setStep(0);
    const id = setInterval(() => setStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1)), 4000);
    return () => clearInterval(id);
  }, [status.kind]);

  const run = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setStatus({ kind: "loading" });
    try {
      const res = await fetch(`/api/speed?url=${encodeURIComponent(url)}`);
      const data = await res.json();
      setStatus(res.ok ? { kind: "done", result: data } : { kind: "error", message: data.error });
    } catch {
      setStatus({ kind: "error", message: "Something went wrong. Please check your connection and try again." });
    }
  };

  return (
    <div className="mb-10 overflow-hidden rounded-2xl border border-line bg-card light:shadow-soft">
      <div className="grid gap-6 p-6 md:grid-cols-[1fr_1.1fr] md:items-center md:p-8">
        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent">
            <FaGaugeHigh /> Free speed check
          </span>
          <h3 className="mb-2 text-2xl font-bold text-ink">Is your website losing visitors?</h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            Enter your site and get its real mobile performance score from Google PageSpeed, in about 20 seconds.
          </p>
        </div>

        <form onSubmit={run} className="flex flex-col gap-3 xs:flex-row">
          <label htmlFor="speed-url" className="sr-only">
            Your website address
          </label>
          <input
            id="speed-url"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourwebsite.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={status.kind === "loading"}
            className="min-w-0 flex-1 rounded-lg border-2 border-line bg-transparent px-4 py-3 text-sm text-ink transition-colors placeholder:text-ink-muted focus:border-accent focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status.kind === "loading" || !url.trim()}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium whitespace-nowrap text-white transition-all hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status.kind === "loading" ? "Testing…" : "Check my speed"}
          </button>
        </form>
      </div>

      <div aria-live="polite">
        {status.kind === "loading" && (
          <div className="border-t border-line px-6 py-6 md:px-8">
            <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-surface">
              <div
                className="h-full rounded-full bg-accent transition-[width] duration-[4000ms] ease-linear"
                style={{ width: `${((step + 1) / LOADING_STEPS.length) * 90}%` }}
              />
            </div>
            <p className="text-sm text-ink-soft">{LOADING_STEPS[step]}</p>
          </div>
        )}

        {status.kind === "error" && (
          <p className="border-t border-line px-6 py-5 text-sm text-red-400 md:px-8">{status.message}</p>
        )}

        {status.kind === "done" && <SpeedReport result={status.result} onFix={onFix} onReset={() => setStatus({ kind: "idle" })} />}
      </div>
    </div>
  );
}

function SpeedReport({
  result,
  onFix,
  onReset,
}: {
  result: SpeedResult;
  onFix: (r: SpeedResult) => void;
  onReset: () => void;
}) {
  const rating = scoreRating(result.score);
  const color = ratingColor[rating];
  const circumference = 2 * Math.PI * 42;

  return (
    <div className="grid gap-6 border-t border-line bg-surface/50 p-6 md:grid-cols-[auto_1fr] md:items-center md:gap-10 md:p-8">
      <div className="flex flex-col items-center gap-2">
        <div className="relative size-32">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-line" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke={color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - result.score / 100)}
              className="transition-[stroke-dashoffset] duration-1000"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold" style={{ color }}>
            {result.score}
          </span>
        </div>
        <p className="text-xs font-medium tracking-wide text-ink-soft uppercase">Mobile performance</p>
        <p className="max-w-[180px] truncate text-xs text-ink-muted" title={result.url}>
          {result.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </p>
      </div>

      <div>
        <ul className="mb-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {result.metrics.map((m) => (
            <li key={m.label} className="flex items-center justify-between gap-3 border-b border-line py-1.5">
              <span className="flex items-center gap-2 text-ink-soft">
                <span className="size-2 shrink-0 rounded-full" style={{ background: ratingColor[m.rating] }} />
                {m.label}
              </span>
              <span className="font-semibold text-ink">{m.value}</span>
            </li>
          ))}
        </ul>

        <p className="mb-4 font-medium text-ink">{verdict[rating]}</p>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onFix(result)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-glow"
          >
            {rating === "good" ? "Let’s talk about your project" : "Make my site faster"} <FaArrowRight />
          </button>
          <button
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            <FaRotateRight /> Test another site
          </button>
        </div>
      </div>
    </div>
  );
}
