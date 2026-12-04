"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

/** Round orange button in the bottom-right corner that appears after scrolling down. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-5 z-[900] flex size-12 cursor-pointer items-center justify-center rounded-full bg-accent text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-accent-dark hover:shadow-glow md:right-8 md:bottom-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <FaArrowUp />
    </button>
  );
}
