"use client";

import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { LuMoon, LuSun } from "react-icons/lu";

const STORAGE_KEY = "portfolio-theme";

export default function ThemeToggle() {
  // The current theme lives on <html class="light"> (set before paint in layout.tsx),
  // so the icons are switched with CSS and no React state is needed.
  const applyToggle = () => {
    const isLight = document.documentElement.classList.toggle("light");
    localStorage.setItem(STORAGE_KEY, isLight ? "light" : "dark");
  };

  // Where supported, the new theme spreads out in a circle from the button.
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) return applyToggle();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    // Colour transitions would blur the snapshot, so pause them for the switch
    root.classList.add("theme-switching");
    const transition = document.startViewTransition(() => flushSync(applyToggle));
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  };

  const icon = "absolute size-5 text-ink-soft transition-all duration-500 ease-(--ease-out-expo)";

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative flex size-11 items-center justify-center overflow-hidden rounded-full transition-colors duration-250 hover:bg-card-hover active:scale-90"
    >
      <LuSun className={`${icon} scale-0 rotate-90 opacity-0 light:scale-100 light:rotate-0 light:opacity-100`} />
      <LuMoon className={`${icon} scale-100 rotate-0 opacity-100 light:scale-0 light:-rotate-90 light:opacity-0`} />
    </button>
  );
}
