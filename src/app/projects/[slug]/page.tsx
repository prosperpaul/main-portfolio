import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaArrowUpRightFromSquare, FaCircleCheck, FaGithub } from "react-icons/fa6";
import CallToAction from "@/components/CallToAction";
import PageHeader from "@/components/PageHeader";
import { buttonClass, Container, ExternalLink, reveal } from "@/components/ui";
import { projects } from "@/data/portfolio";
import { pageMetadata } from "@/lib/metadata";

// Every project page is built ahead of time; any other address is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? pageMetadata(project.title, project.description, `/projects/${slug}`, encodeURI(project.image)) : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHeader label={project.status ? `Project · ${project.status}` : "Project"} title={project.title} intro={project.description} />

      <article className="bg-page pt-6 pb-16 md:pb-20">
        <Container>
          <div className="mb-10 flex flex-wrap justify-center gap-4">
            {project.demo && (
              <ExternalLink href={project.demo} data-magnetic className={buttonClass("primary")}>
                <FaArrowUpRightFromSquare /> Live Demo
              </ExternalLink>
            )}
            <ExternalLink href={project.source} className={buttonClass(project.demo ? "outline" : "primary")}>
              <FaGithub /> Source Code
            </ExternalLink>
          </div>

          <div className="relative mx-auto aspect-2/1 max-w-[1000px] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-lg">
            <Image
              src={project.image}
              alt={project.alt}
              fill
              preload
              sizes="(min-width: 1048px) 1000px, 100vw"
              className="object-cover object-top"
            />
          </div>

          <div className="mx-auto mt-12 grid max-w-[1000px] gap-12 md:mt-16 lg:grid-cols-2">
            <section {...reveal("up")}>
              <h2 className="mb-4 text-2xl font-bold text-ink">Overview</h2>
              {project.overview.map((paragraph) => (
                <p key={paragraph} className="mb-4 leading-[1.8] text-ink-soft">
                  {paragraph}
                </p>
              ))}
              <h2 className="mt-8 mb-4 text-lg font-bold text-ink">Built with</h2>
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full bg-accent-subtle px-4 py-1.5 text-sm font-medium text-accent">
                    {tag}
                  </li>
                ))}
              </ul>
            </section>

            <section {...reveal("up", 120)}>
              <h2 className="mb-4 text-2xl font-bold text-ink">What it does</h2>
              <ul className="flex flex-col gap-4">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 leading-relaxed text-ink">
                    <FaCircleCheck aria-hidden className="mt-1 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <nav aria-label="Other projects" className="mx-auto mt-16 grid max-w-[1000px] gap-4 border-t border-line pt-8 xs:grid-cols-2">
            <Link href={`/projects/${previous.slug}`} className="group rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent">
              <span className="flex items-center gap-2 text-xs text-ink-soft">
                <FaArrowLeft className="transition-transform group-hover:-translate-x-1" /> Previous
              </span>
              <span className="mt-1 block font-semibold text-ink group-hover:text-accent">{previous.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="group rounded-xl border border-line bg-card p-5 text-right transition-colors hover:border-accent">
              <span className="flex items-center justify-end gap-2 text-xs text-ink-soft">
                Next <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1 block font-semibold text-ink group-hover:text-accent">{next.title}</span>
            </Link>
            <Link href="/projects" className="mt-2 text-center text-sm font-medium text-accent hover:underline xs:col-span-2">
              All projects
            </Link>
          </nav>
        </Container>
      </article>
      <CallToAction />
    </>
  );
}
