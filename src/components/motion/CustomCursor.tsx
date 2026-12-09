"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], select, label, summary, [data-spotlight]";
const TEXT_FIELDS = "input, textarea, [contenteditable='true']";
const FOLLOW = 0.2; // 0..1: how quickly the ring catches up with the mouse

/**
 * An accent ring that trails the mouse and grows over anything clickable.
 * Desktop mice only; the normal cursor stays, so nothing about using the page changes.
 */
export default function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ref.current;
    if (!ring) return;
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduceMotion) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;

    const step = () => {
      x += (targetX - x) * FOLLOW;
      y += (targetY - y) * FOLLOW;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // Stop the loop once the ring has caught up; the next move restarts it
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2 ? requestAnimationFrame(step) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!ring.classList.contains("is-active")) {
        x = targetX;
        y = targetY;
        ring.classList.add("is-active");
      }
      const target = e.target as Element | null;
      ring.classList.toggle("is-text", !!target?.closest?.(TEXT_FIELDS));
      ring.classList.toggle("is-hover", !!target?.closest?.(INTERACTIVE));
      if (!frame) frame = requestAnimationFrame(step);
    };
    const onLeave = (e: PointerEvent) => {
      if (!e.relatedTarget) ring.classList.remove("is-active");
    };
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
    };
  }, []);

  return <div ref={ref} aria-hidden className="cursor-ring" />;
}
