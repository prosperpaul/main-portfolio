"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FaArrowLeft, FaArrowRight, FaPause, FaPlay } from "react-icons/fa6";

const AUTOPLAY_MS = 6000;

/**
 * Swipeable testimonial carousel. One card (with a peek at the next) on phones, two on tablets,
 * three on desktop.
 * Built on native scroll-snap, so touch swiping feels like the rest of the phone.
 * Autoplays, but pauses on hover, focus, touch, when off screen, or with the pause button,
 * and never autoplays for visitors who prefer reduced motion.
 */
export default function TestimonialCarousel({ slides, labels }: { slides: ReactNode[]; labels: string[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const [playing, setPlaying] = useState(true); // the visitor's choice (pause button)
  const [held, setHeld] = useState(false); // hovered, focused or being touched
  const [onScreen, setOnScreen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const pages = Math.max(1, slides.length - perView + 1);
  const autoplay = playing && !held && onScreen && !reducedMotion;

  const metrics = useCallback(() => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = first.offsetWidth + gap;
    return { track, step, perView: Math.max(1, Math.round((track.clientWidth + gap) / step)) };
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const m = metrics();
      if (!m) return;
      const last = slides.length - m.perView;
      const i = target > last ? 0 : target < 0 ? last : target; // wrap around
      m.track.scrollTo({
        left: Math.min(i * m.step, m.track.scrollWidth - m.track.clientWidth),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [metrics, slides.length, reducedMotion],
  );

  // Track which slide is in front while scrolling or swiping
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = metrics();
      if (!m) return;
      setPerView(m.perView);
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
      setIndex(atEnd ? slides.length - m.perView : Math.round(track.scrollLeft / m.step));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [metrics, slides.length]);

  // Only autoplay while the carousel is on screen, and never for reduced motion
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(query.matches);
    syncMotion();
    query.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 });
    if (rootRef.current) observer.observe(rootRef.current);
    return () => {
      query.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, []);

  // Advance after each full interval; any manual move restarts the countdown
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, index, goTo]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo(index + 1);
    else if (e.key === "ArrowLeft") goTo(index - 1);
    else return;
    e.preventDefault();
  };

  const arrow =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-ink-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white hover:shadow-glow active:scale-90";

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
    >
      <ul
        ref={trackRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        aria-live={autoplay ? "off" : "polite"}
        // Vertical padding keeps the cards' hover lift and shadow from being clipped
        className="-my-4 flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain py-4 [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => {
          const inFront = i >= index && i < index + perView;
          return (
            <li
              key={labels[i]}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${labels[i]}`}
              // Only fade the slides out of front: scaling them would shift where the scroll snaps
              className={`shrink-0 basis-[85%] snap-start transition-opacity duration-500 ease-(--ease-out-expo) md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)] ${
                inFront ? "opacity-100" : "opacity-40"
              }`}
            >
              {slide}
            </li>
          );
        })}
      </ul>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous testimonial" className={arrow}>
          <FaArrowLeft />
        </button>

        <div className="flex items-center gap-2">
          {Array.from({ length: pages }, (_, i) => {
            const active = i === Math.min(index, pages - 1);
            return (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={active || undefined}
                className={`relative h-2.5 cursor-pointer overflow-hidden rounded-full transition-all duration-500 ease-(--ease-out-expo) ${
                  active ? "w-10 bg-line-strong" : "w-2.5 bg-line-strong hover:bg-ink-muted"
                }`}
              >
                {/* The active dot fills up as the autoplay countdown runs */}
                {active && (
                  <span
                    key={`${index}-${autoplay}`}
                    className={`absolute inset-y-0 left-0 rounded-full bg-accent ${autoplay ? "carousel-progress" : "w-full"}`}
                    style={{ "--carousel-ms": `${AUTOPLAY_MS}ms` } as CSSProperties}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button type="button" onClick={() => goTo(index + 1)} aria-label="Next testimonial" className={arrow}>
          <FaArrowRight />
        </button>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause automatic sliding" : "Play automatic sliding"}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-xs text-ink-muted transition-colors hover:bg-card hover:text-accent"
        >
          {playing ? <FaPause /> : <FaPlay />}
        </button>
      </div>
    </div>
  );
}
