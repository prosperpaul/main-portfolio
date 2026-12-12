import CallToAction from "@/components/CallToAction";
import MoreProjects from "@/components/MoreProjects";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { Container, reveal } from "@/components/ui";
import { projects } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Projects",
  "Web apps built by Chiamaka Prosper: an offline POS notebook, HR and school platforms, online stores, marketplaces and more.",
  "/projects",
);

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        label="My Recent Work"
        title="Projects"
        intro="Products I’ve designed and built, from online stores to tools that run a school or a POS stand. Open one to see what it does."
      />
      <section aria-label="Main projects" className="bg-page pt-10 pb-16 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <div key={project.slug} {...reveal("up", (i % 3) * 120)}>
                <ProjectCard project={project} number={i + 1} />
              </div>
            ))}
          </div>
        </Container>
      </section>
      <MoreProjects />
      <CallToAction />
    </>
  );
}
