import Image from "next/image";
import { FaArrowUpRightFromSquare, FaCircleCheck, FaGithub } from "react-icons/fa6";
import { projects, type Project } from "@/data/portfolio";
import { Container, ExternalLink, reveal, SectionHeader, Spotlight } from "./ui";

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-page py-16 md:py-24">
      <Container>
        <SectionHeader label="My Recent Work" title="Portfolio" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div key={project.title} {...reveal("up", (i % 3) * 120)}>
              <ProjectCard project={project} number={i + 1} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const overlayBtn =
  "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-white transition-all duration-150 hover:-translate-y-0.5 md:translate-y-5 md:px-5 md:py-3 md:text-sm md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100";

function ProjectCard({ project, number }: { project: Project; number: number }) {
  return (
    <article
      data-spotlight
      data-tilt
      className="group relative h-full overflow-hidden rounded-2xl border border-line bg-card transition-all duration-300 ease-(--ease-out-expo) hover:-translate-y-2 hover:border-accent hover:shadow-[0_20px_40px_rgba(0,0,0,0.3),0_0_60px_rgba(249,115,22,0.1)] light:shadow-soft light:hover:shadow-[0_20px_40px_rgba(0,0,0,0.08),0_0_60px_rgba(249,115,22,0.06)]"
    >
      <Spotlight />
      <div className="reveal-media relative aspect-2/1 overflow-hidden bg-surface">
        {/* Taller than the frame so the screenshot can drift as the page scrolls */}
        <div className="scroll-parallax absolute inset-x-0 -inset-y-[8%]">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(min-width: 1025px) 380px, (min-width: 993px) 50vw, 100vw"
            className="reveal-zoom object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-108 group-hover:-rotate-[0.5deg]"
          />
        </div>
        {/* Always visible on small screens; fades in on hover on larger ones */}
        <div className="absolute inset-0 flex items-end justify-center gap-4 bg-linear-to-t from-black/80 to-transparent p-4 md:items-center md:bg-linear-to-t md:from-black/90 md:via-black/40 md:to-black/20 md:p-0 md:opacity-0 md:transition-opacity md:duration-250 md:group-hover:opacity-100">
          <ExternalLink href={project.demo} className={`${overlayBtn} bg-accent hover:bg-accent-dark`}>
            <FaArrowUpRightFromSquare /> Live Demo
          </ExternalLink>
          <ExternalLink
            href={project.source}
            className={`${overlayBtn} bg-white/15 backdrop-blur-sm hover:bg-white/25 md:group-hover:delay-100`}
          >
            <FaGithub /> Source
          </ExternalLink>
        </div>
      </div>

      <div className="relative p-4 xs:p-6">
        <span className="mb-2 block text-xs font-semibold tracking-[0.1em] text-accent">
          {String(number).padStart(2, "0")}
        </span>
        <h3 className="mb-3 text-xl font-bold text-accent">{project.title}</h3>
        <p className="mb-4 text-sm leading-[1.7] text-ink-soft">{project.description}</p>
        <ul className="mb-5 flex flex-col gap-2">
          {project.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2.5 text-sm leading-snug text-ink">
              <FaCircleCheck aria-hidden className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-hover:scale-110" />
              {point}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span
              key={tag}
              style={{ transitionDelay: `${i * 40}ms` }}
              className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink-soft transition-colors duration-200 group-hover:bg-accent-subtle group-hover:text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
