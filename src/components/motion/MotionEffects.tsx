"use client";

import { useEffect } from "react";

/**
 * Page-wide motion, mounted once:
 * - Scroll reveals: adds .is-visible to [data-reveal] elements as they enter the viewport
 *   (the animation itself lives in globals.css).
 * - Cursor spotlight: tracks the mouse over [data-spotlight] cards via --mx / --my.
 * Using one observer and one delegated listener keeps the section components server-rendered.
 */
export default function MotionEffects() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-visible");
            observer?.unobserve(entry.target);
          }
        },
        // Wait until the element is a little way into the viewport. A fixed margin (not a %)
        // so short elements at the very bottom of the page, like the footer, still trigger.
        { rootMargin: "0px 0px -48px 0px" },
      );
      targets.forEach((el) => observer?.observe(el));
    } else {
      targets.forEach((el) => el.classList.add("is-visible"));
    }

    let frame = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest<HTMLElement>("[data-spotlight]");
      if (!card) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
