"use client";

import { useRef } from "react";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/portfolio";

export const PROJECT_TYPES = [
  "New website",
  "E-commerce store",
  "Fintech / banking app",
  "Fix my slow site",
  "Something else",
] as const;

const TIMELINES = ["ASAP", "1–3 months", "Flexible"] as const;

export type BriefPrefill = { type?: string; message?: string };

const input =
  "w-full rounded-lg border-2 border-line bg-transparent p-4 text-sm text-ink transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-ink-muted focus:border-accent focus:bg-accent-subtle focus:shadow-[0_0_0_4px_rgba(249,115,22,0.15)] focus:outline-none";

export default function BriefBuilder({ prefill }: { prefill?: BriefPrefill }) {
  const formRef = useRef<HTMLFormElement>(null);

  const send = (channel: "whatsapp" | "email") => {
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;

    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = get("name");
    const type = get("type");
    const timeline = get("timeline");
    const email = get("email");
    const message = get("message");

    const lines = ["BUILD", `Hi Chiamaka, I'm ${name}.`, "", `Project: ${type}`];
    if (timeline) lines.push(`Timeline: ${timeline}`);
    if (message) lines.push("", message);
    if (email) lines.push("", `You can reach me at ${email}`);
    const text = lines.join("\n");

    const url =
      channel === "whatsapp"
        ? `${site.whatsapp}?text=${encodeURIComponent(text)}`
        : `mailto:${site.email}?subject=${encodeURIComponent(`BUILD: ${type} (${name})`)}&body=${encodeURIComponent(text)}`;

    if (channel === "whatsapp") window.open(url, "_blank", "noopener,noreferrer");
    else window.location.href = url;
  };

  return (
    <form
      ref={formRef}
      id="brief"
      onSubmit={(e) => {
        e.preventDefault();
        send("whatsapp");
      }}
      className="flex scroll-mt-28 flex-col gap-6 rounded-2xl border border-line bg-card p-6 md:p-8 light:shadow-soft"
    >
      <div>
        <h3 className="mb-1 text-xl font-bold text-ink">Start your project brief</h3>
        <p className="text-sm text-ink-soft">A few clicks, and I’ll get everything I need to reply properly.</p>
      </div>

      <ChipGroup legend="What are you building?" name="type" options={PROJECT_TYPES} defaultValue={prefill?.type} required />
      <ChipGroup legend="When do you need it?" name="timeline" options={TIMELINES} optionalLabel />

      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" placeholder="Your name" required autoComplete="name" aria-label="Your name" className={input} />
        <input
          name="email"
          type="email"
          placeholder="Email (optional)"
          autoComplete="email"
          aria-label="Your email (optional)"
          className={input}
        />
      </div>
      <textarea
        name="message"
        rows={4}
        defaultValue={prefill?.message}
        placeholder="Tell me a little about it: goals, links, anything useful."
        aria-label="Project details"
        className={`${input} min-h-30 resize-y`}
      />

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-glow"
        >
          <FaWhatsapp className="text-base" /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={() => send("email")}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-accent px-6 py-3 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white"
        >
          <FaEnvelope /> Send by email
        </button>
      </div>
    </form>
  );
}

function ChipGroup({
  legend,
  name,
  options,
  defaultValue,
  required,
  optionalLabel,
}: {
  legend: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
  required?: boolean;
  optionalLabel?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-semibold text-ink">
        {legend} {optionalLabel && <span className="font-normal text-ink-muted">(optional)</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              required={required}
              defaultChecked={option === defaultValue}
              className="peer sr-only"
            />
            <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-ink-soft transition-all peer-checked:border-accent peer-checked:bg-accent peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-accent hover:text-accent peer-checked:hover:text-white">
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
