import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { moreProjects, projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import { buttonClass, Container, reveal, SectionHeader } from "./ui";

/** The best few projects on the home page; the full list is on /projects. */
export default function FeaturedProjects() {
  return (
    <section id="portfolio" className="bg-page py-16 md:py-24">
      <Container>
        <SectionHeader label="My Recent Work" title="Featured Projects" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => p.featured)
            .map((project, i) => (
              <div key={project.slug} {...reveal("up", i * 120)}>
                <ProjectCard project={project} number={i + 1} />
              </div>
            ))}
        </div>
        <div {...reveal("up")} className="mt-12 text-center">
          <Link href="/projects" data-magnetic className={buttonClass("outline", "px-8 py-4 text-base")}>
            See All {projects.length + moreProjects.length} Projects <FaArrowRight />
          </Link>
        </div>
      </Container>
    </section>
  );
}
