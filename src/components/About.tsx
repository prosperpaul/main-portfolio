import Image from "next/image";
import { FaGithub, FaLinkedinIn, FaStethoscope } from "react-icons/fa6";
import { about, currentRole, site, stats } from "@/data/portfolio";
import CountUp from "./motion/CountUp";
import { buttonClass, Container, ExternalLink, reveal, SectionHeader, Spotlight } from "./ui";

export default function About() {
  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeader label="Get to Know" title="About Chiamaka" />

        <div className="grid items-center gap-12 text-center max-xs:p-6 lg:grid-cols-[1fr_1.2fr] lg:text-left">
          <div
            {...reveal("clip")}
            className="group relative mx-auto w-full max-w-[350px] overflow-hidden rounded-2xl bg-linear-135 from-accent to-accent-dark p-1 transition-shadow duration-500 hover:shadow-glow lg:max-w-none"
          >
            <div className="absolute -top-1/2 -left-1/2 z-10 size-full rotate-45 bg-linear-135 from-transparent via-white/10 to-transparent" />
            <div className="relative aspect-3/4 overflow-hidden rounded-xl">
              {/* Taller than the frame so the photo can drift as the page scrolls */}
              <div className="scroll-parallax absolute inset-x-0 -inset-y-[8%]">
                <Image
                  src="/assets/prof.me.jpg"
                  alt={site.name}
                  fill
                  sizes="(min-width: 1025px) 480px, 350px"
                  className="reveal-zoom -scale-x-100 object-cover transition-transform duration-700 ease-(--ease-out-expo) group-hover:-scale-x-105 group-hover:scale-y-105"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              {about.map((paragraph, i) => (
                <p key={paragraph} {...reveal("blur", i * 120)} className="leading-[1.8] text-ink-soft">
                  {paragraph}
                </p>
              ))}
              {/* Latest work, set apart as a highlight */}
              <p
                {...reveal("up", 240)}
                className="flex items-center gap-3 rounded-xl border border-accent/30 bg-accent-subtle px-4 py-3 text-left font-medium text-ink"
              >
                <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-white">
                  <FaStethoscope />
                </span>
                {currentRole}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ title, value, icon: Icon }, i) => (
                <div
                  key={title}
                  {...reveal("scale", i * 90)}
                  data-spotlight
                  className="group relative overflow-hidden rounded-xl border border-line bg-card p-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-accent light:shadow-soft"
                >
                  <Spotlight />
                  <Icon className="relative mx-auto mb-3 text-xl text-accent transition-transform duration-300 group-hover:scale-125" />
                  <h4 className="relative mb-1 font-semibold text-ink">{title}</h4>
                  <p className="relative text-sm text-ink-soft">
                    <StatValue value={value} />
                  </p>
                </div>
              ))}
            </div>

            <div {...reveal("up", 400)} className="flex flex-wrap justify-center gap-4 lg:justify-start">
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

/** "20+ Completed" -> the number counts up, the rest stays as text. */
function StatValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return value;
  return (
    <>
      <CountUp to={Number(match[1])} />
      {match[2]}
    </>
  );
}
