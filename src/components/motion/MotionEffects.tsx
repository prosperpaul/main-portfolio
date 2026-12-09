"use client";

import { useEffect } from "react";

const TILT_DEGREES = 7; // max lean of [data-tilt] cards
const MAGNET_PULL = 0.3; // how far [data-magnetic] buttons follow the cursor (0..1)
const TOUCH_GLOW_MS = 700;

/**
 * Page-wide motion, mounted once. One observer and a few delegated listeners drive everything,
 * so the section components stay server-rendered and only mark elements with data attributes:
 * - data-reveal     animate in when scrolled into view (adds .is-visible; CSS does the rest)
 * - data-spotlight  orange glow follows the mouse, or appears where a finger taps
 * - data-tilt       3D lean towards the mouse
 * - data-magnetic   button drifts towards the mouse
 * - data-parallax   background layers inside follow the mouse at different depths
 */
export default function MotionEffects() {
  useEffect(() => {
    // ---------- Scroll reveals ----------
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

    // ---------- Pointer effects ----------
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let lastMove: PointerEvent | null = null;
    let frame = 0;

    const clear = (el: HTMLElement | null, ...props: string[]) => props.forEach((p) => el?.style.removeProperty(p));

    const setGlow = (card: HTMLElement, e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };

    const update = () => {
      frame = 0;
      const e = lastMove;
      if (!e) return;
      const target = e.target as Element | null;

      const card = target?.closest?.<HTMLElement>("[data-spotlight]");
      if (card) setGlow(card, e);
      if (reduceMotion) return;

      const tilt = target?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (tilted !== tilt) clear(tilted, "--rx", "--ry");
      tilted = tilt;
      if (tilt) {
        const rect = tilt.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;
        tilt.style.setProperty("--ry", `${dx * TILT_DEGREES * 2}deg`);
        tilt.style.setProperty("--rx", `${-dy * TILT_DEGREES * 2}deg`);
      }

      const pull = target?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (magnet !== pull) clear(magnet, "--mgx", "--mgy");
      magnet = pull;
      if (pull) {
        const rect = pull.getBoundingClientRect();
        pull.style.setProperty("--mgx", `${(e.clientX - (rect.left + rect.width / 2)) * MAGNET_PULL}px`);
        pull.style.setProperty("--mgy", `${(e.clientY - (rect.top + rect.height / 2)) * MAGNET_PULL}px`);
      }

      const scene = target?.closest?.<HTMLElement>("[data-parallax]");
      if (scene) {
        scene.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        scene.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      lastMove = e;
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Mouse left the window: let tilted cards and magnetic buttons settle back
    const onPointerOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      clear(tilted, "--rx", "--ry");
      clear(magnet, "--mgx", "--mgy");
      tilted = magnet = null;
    };

    // Touch screens have no hover: light the card up where the finger lands instead
    const glowTimers = new Map<HTMLElement, number>();
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spotlight]");
      if (!card) return;
      setGlow(card, e);
      card.classList.add("is-touched");
      window.clearTimeout(glowTimers.get(card));
      glowTimers.set(card, window.setTimeout(() => card.classList.remove("is-touched"), TOUCH_GLOW_MS));
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      glowTimers.forEach((id) => window.clearTimeout(id));
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return null;
}
