"use client";

import { LuMoon, LuSun } from "react-icons/lu";

const STORAGE_KEY = "portfolio-theme";

export default function ThemeToggle() {
  // The current theme lives on <html class="light"> (set before paint in layout.tsx),
  // so the icons are switched with CSS and no React state is needed.
  const toggle = () => {
    const isLight = document.documentElement.classList.toggle("light");
    localStorage.setItem(STORAGE_KEY, isLight ? "light" : "dark");
  };

  const icon = "absolute size-5 text-ink-soft transition-all duration-300";

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative flex size-11 items-center justify-center overflow-hidden rounded-full transition-colors duration-250 hover:bg-card-hover"
    >
      <LuSun className={`${icon} scale-0 rotate-90 opacity-0 light:scale-100 light:rotate-0 light:opacity-100`} />
      <LuMoon className={`${icon} scale-100 rotate-0 opacity-100 light:scale-0 light:-rotate-90 light:opacity-0`} />
    </button>
  );
}
