"use client";

import { useEffect, useRef, useState } from "react";

/** A quote trimmed to a few lines, with "Read more" shown only when there's more to read. */
export default function ExpandableQuote({ text }: { text: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);

  // Check whether the trimmed quote hides any text (re-checked when the card is resized)
  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const check = () => setOverflows(el.scrollHeight > el.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div className="relative mb-5 flex-1">
      <blockquote ref={ref} className={`text-sm leading-[1.75] text-ink-soft ${open ? "" : "line-clamp-4"}`}>
        {text}
      </blockquote>
      {(overflows || open) && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-2 cursor-pointer text-sm font-medium text-accent transition-colors hover:text-accent-light hover:underline"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
