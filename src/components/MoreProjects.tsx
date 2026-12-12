import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { moreProjects } from "@/data/portfolio";
import { Container, ExternalLink, reveal, SectionHeader } from "./ui";

const linkClass = "inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline";

/** Smaller builds as a compact list, so there's room for many without crowding the page. */
export default function MoreProjects() {
  return (
    <section id="more" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeader label="Smaller Builds" title="More Projects" />
        <ul className="border-t border-line-strong">
          {moreProjects.map(({ title, description, tags, demo, source }) => (
            <li
              key={title}
              {...reveal("up")}
              className="group grid gap-x-8 gap-y-2 border-b border-line-strong py-6 transition-colors duration-300 hover:bg-accent-subtle md:grid-cols-[1fr_1.6fr_auto] md:items-center md:px-4"
            >
              <h3 className="text-xl font-bold text-ink transition-[color,translate] duration-300 group-hover:text-accent md:group-hover:translate-x-2">
                {title}
              </h3>
              <div>
                <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
                <p className="mt-1 text-xs font-medium text-ink-muted">{tags.join(" · ")}</p>
              </div>
              <div className="mt-1 flex gap-5 md:mt-0 md:min-w-[170px] md:justify-end">
                {demo && (
                  <ExternalLink href={demo} aria-label={`${title} live demo`} className={linkClass}>
                    <FaArrowUpRightFromSquare className="text-xs" /> Live
                  </ExternalLink>
                )}
                <ExternalLink href={source} aria-label={`${title} source code`} className={linkClass}>
                  <FaGithub /> Source
                </ExternalLink>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
