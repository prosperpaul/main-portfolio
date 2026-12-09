import { techStack } from "@/data/portfolio";
import { reveal } from "./ui";

/** Endless ticker of the tools Chiamaka works with. Pauses on hover; still for reduced motion. */
export default function TechMarquee() {
  // Two identical halves: the track slides left by exactly one half, then loops seamlessly.
  const items = [...techStack, ...techStack];

  return (
    <div aria-label="Tech stack" className="border-y border-line bg-surface py-5 md:py-6">
      <div {...reveal("fade")} className="marquee overflow-hidden">
        <ul className="marquee-track flex w-max items-center">
          {items.map(({ label, icon: Icon }, i) => (
            <li
              key={i}
              aria-hidden={i >= techStack.length || undefined}
              className="group flex items-center gap-3 pr-10 text-base font-semibold whitespace-nowrap text-ink-soft transition-colors hover:text-ink md:pr-14 md:text-lg"
            >
              <Icon className="text-xl text-accent transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12 md:text-2xl" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
