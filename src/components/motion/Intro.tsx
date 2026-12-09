import { site } from "@/data/portfolio";

/**
 * Short branded curtain on the first visit in a tab: the name writes itself in, then the
 * curtain lifts as the hero animates in. Entirely CSS (see .intro in globals.css), so it
 * never waits on JavaScript, and it's skipped for repeat visits and reduced motion.
 */
export default function Intro() {
  return (
    <div aria-hidden className="intro">
      <span className="intro-name font-script text-5xl font-bold text-ink md:text-7xl">{site.name}</span>
      <span className="intro-bar block h-1 w-40 rounded-full bg-linear-to-r from-accent-dark via-accent to-accent-light md:w-56" />
    </div>
  );
}
