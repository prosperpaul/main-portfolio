import { FaQuoteLeft } from "react-icons/fa6";
import { testimonials, type Testimonial } from "@/data/portfolio";
import ExpandableQuote from "./ExpandableQuote";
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
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card p-6 transition-all duration-300 ease-(--ease-out-expo) hover:-translate-y-1 hover:border-accent light:shadow-soft"
    >
      <Spotlight />
      {/* Orange accent bar along the top */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-accent to-accent-light opacity-70 transition-opacity group-hover:opacity-100" />

      <div className="relative mb-3 flex items-start justify-between gap-4">
        <FaQuoteLeft aria-hidden className="text-2xl text-accent transition-transform duration-500 ease-(--ease-out-expo) group-hover:-rotate-12 group-hover:scale-110" />
        <span className="rounded-full bg-accent-subtle px-3 py-1 text-xs font-semibold text-accent">{t.relation}</span>
      </div>

      <p className="relative mb-2 text-base leading-snug font-bold text-ink">“{t.highlight}”</p>
      {/* Trimmed to a few lines with "Read more", so every card stays compact */}
      <ExpandableQuote text={t.quote} />

      <figcaption className="relative flex items-center gap-3 border-t border-line pt-4">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-135 from-accent to-accent-dark text-sm font-bold text-white"
        >
          {initials(t.name)}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="text-sm font-semibold text-ink">{t.name}</span>
          <span className="text-xs leading-snug text-ink-soft">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
