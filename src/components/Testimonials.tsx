import { FaQuoteLeft } from "react-icons/fa6";
import { testimonials, type Testimonial } from "@/data/portfolio";
import TestimonialCarousel from "./TestimonialCarousel";
import { Container, reveal, SectionHeader, Spotlight } from "./ui";

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeader
          label="Kind Words"
          title="What Clients & Colleagues Say"
          intro="From founders I’ve built for to engineers I’ve shipped alongside."
        />

        <div {...reveal("up")}>
          <TestimonialCarousel
            labels={testimonials.map((t) => t.name)}
            slides={testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          />
        </div>
      </Container>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

function TestimonialCard({ testimonial: t }: { testimonial: Testimonial }) {
  return (
    <figure
      data-spotlight
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card p-6 transition-all duration-300 ease-(--ease-out-expo) hover:-translate-y-1 hover:border-accent md:p-8 light:shadow-soft"
    >
      <Spotlight />
      {/* Orange accent bar along the top */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent to-accent-light opacity-70 transition-opacity group-hover:opacity-100" />

      <div className="relative mb-4 flex items-start justify-between gap-4">
        <FaQuoteLeft aria-hidden className="text-3xl text-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:-rotate-12 group-hover:scale-110" />
        <span className="rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent">{t.relation}</span>
      </div>

      <p className="relative mb-3 text-lg leading-snug font-bold text-ink">“{t.highlight}”</p>
      <blockquote className="relative mb-6 flex-1 text-sm leading-[1.8] text-ink-soft">{t.quote}</blockquote>

      <figcaption className="relative flex items-center gap-4 border-t border-line pt-5">
        <span
          aria-hidden
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-linear-135 from-accent to-accent-dark text-sm font-bold text-white"
        >
          {initials(t.name)}
        </span>
        <span className="flex flex-col">
          <span className="font-semibold text-ink">{t.name}</span>
          <span className="text-sm text-ink-soft">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
