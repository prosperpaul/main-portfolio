import { FaAward, FaBriefcase, FaGraduationCap, FaTrophy } from "react-icons/fa6";
import { certifications, education, experience } from "@/data/portfolio";
import { Container, reveal, SectionHeader, Spotlight } from "./ui";

/** Work history, education and certifications, taken from the CV. */
export default function Experience() {
  return (
    <section id="experience" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeader label="My Journey" title="Experience" />

        <div className="mx-auto flex max-w-[900px] flex-col gap-6">
          {experience.map(({ role, company, detail, period, points, tags }) => (
            <article
              key={company}
              {...reveal("up")}
              data-spotlight
              className="relative overflow-hidden rounded-2xl border border-line bg-card p-6 md:p-8 light:shadow-soft"
            >
              <Spotlight />
              <div className="relative mb-4 flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-4">
                  <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-white">
                    <FaBriefcase />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">
                      {role} <span className="text-accent">· {company}</span>
                    </h3>
                    <p className="text-sm text-ink-soft">{detail}</p>
                  </div>
                </div>
                <span className="rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent">{period}</span>
              </div>
              <ul className="relative mb-5 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed text-ink-soft marker:text-accent">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="relative text-xs font-medium text-ink-muted">{tags.join(" · ")}</p>
            </article>
          ))}

          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
            <div {...reveal("up")} className="rounded-2xl border border-line bg-card p-6 light:shadow-soft">
              <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-ink">
                <FaGraduationCap aria-hidden className="text-accent" /> Education
              </h3>
              <p className="font-semibold text-ink">{education.degree}</p>
              <p className="mt-1 text-sm text-ink-soft">{education.school}</p>
            </div>

            <div {...reveal("up", 120)} className="rounded-2xl border border-line bg-card p-6 light:shadow-soft">
              <h3 className="mb-4 flex items-center gap-3 text-lg font-bold text-ink">
                <FaAward aria-hidden className="text-accent" /> Certifications & Awards
              </h3>
              <ul className="flex flex-col gap-3">
                {certifications.map(({ title, date, highlight }) => (
                  <li key={title} className="flex items-start gap-3 text-sm">
                    {highlight ? (
                      <FaTrophy aria-hidden className="mt-0.5 shrink-0 text-accent" />
                    ) : (
                      <span aria-hidden className="mt-1.5 size-2 shrink-0 rounded-full bg-accent" />
                    )}
                    <span className="flex-1 text-ink">{title}</span>
                    <span className="shrink-0 text-xs text-ink-muted">{date}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
