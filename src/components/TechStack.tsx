import { techStack } from "@/data/portfolio";
import { Container, reveal, SectionHeader } from "./ui";

/** Grid of tools for the About page. */
export default function TechStack() {
  return (
    <section id="stack" className="bg-page py-16 md:py-24">
      <Container>
        <SectionHeader label="What I Work With" title="Tools & Tech" />
        <ul className="mx-auto flex max-w-[900px] flex-wrap justify-center gap-3 md:gap-4">
          {techStack.map(({ label, icon: Icon }, i) => (
            <li
              key={label}
              {...reveal("scale", (i % 5) * 60)}
              className="group flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 text-sm font-semibold text-ink transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent md:px-5 md:text-base light:shadow-soft"
            >
              <Icon className="text-xl text-accent transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
