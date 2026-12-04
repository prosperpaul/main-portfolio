import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { about, currentRole, site, stats } from "@/data/portfolio";
import { buttonClass, Container, ExternalLink, SectionHeader } from "./ui";

export default function About() {
  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeader label="Get to Know" title="About Chiamaka" />

        <div className="grid items-center gap-12 text-center max-xs:p-6 lg:grid-cols-[1fr_1.2fr] lg:text-left">
          <div className="relative mx-auto w-full max-w-[350px] overflow-hidden rounded-2xl bg-linear-135 from-accent to-accent-dark p-1 lg:max-w-none">
            <div className="absolute -top-1/2 -left-1/2 z-10 size-full rotate-45 bg-linear-135 from-transparent via-white/10 to-transparent" />
            <div className="relative aspect-3/4 overflow-hidden rounded-xl">
              <Image
                src="/assets/prof.me.jpg"
                alt={site.name}
                fill
                sizes="(min-width: 1025px) 480px, 350px"
                className="-scale-x-100 object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ title, value, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-xl border border-line bg-card p-5 text-center transition-all duration-250 hover:-translate-y-0.5 hover:border-accent light:shadow-soft"
                >
                  <Icon className="mx-auto mb-3 text-xl text-accent" />
                  <h4 className="mb-1 font-semibold text-ink">{title}</h4>
                  <p className="text-sm text-ink-soft">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              {about.map((paragraph) => (
                <p key={paragraph} className="leading-[1.8] text-ink-soft">
                  {paragraph}
                </p>
              ))}
              <p className="inline-flex items-center justify-center gap-2 font-medium text-ink lg:justify-start">
                <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden />
                {currentRole}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <a href={site.whatsapp} className={buttonClass("primary")}>
                Let&apos;s Talk
              </a>
              <ExternalLink href={site.github} className={buttonClass("outline")}>
                <FaGithub /> Github
              </ExternalLink>
              <ExternalLink href={site.linkedin} className={buttonClass("outline")}>
                <FaLinkedinIn /> LinkedIn
              </ExternalLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
