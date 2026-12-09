import { services } from "@/data/portfolio";
import { Container, reveal, SectionHeader, Spotlight } from "./ui";

export default function Services() {
  return (
    <section id="services" className="bg-page py-16 md:py-24">
      <Container>
        <SectionHeader label="What You Get Working With Me" title="My Services" />

        {/* Flex-wrap (not grid) so an incomplete last row is centred */}
        <div className="flex flex-wrap justify-center gap-6">
          {services.map(({ title, description, icon: Icon }, i) => (
            <article
              key={title}
              {...reveal("up", (i % 3) * 120)}
              data-spotlight
              className="service-card group relative z-[1] w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] rounded-2xl bg-[rgba(20,33,61,0.7)] p-6 backdrop-blur-xl transition-[translate,scale,box-shadow] duration-300 ease-(--ease-out-expo) hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4),0_0_50px_rgba(249,115,22,0.15)] md:p-8 md:hover:-translate-y-2.5 light:bg-white/80 light:shadow-[0_8px_32px_rgba(0,0,0,0.06)] light:hover:shadow-[0_20px_50px_rgba(0,0,0,0.1),0_0_50px_rgba(249,115,22,0.1)]"
            >
              <Spotlight />
              <div className="reveal-pop shimmer relative mb-6 flex size-[52px] items-center justify-center overflow-hidden rounded-xl border border-accent/20 bg-linear-135 from-accent/20 to-accent-dark/10 transition-all duration-250 group-hover:scale-105 group-hover:border-accent group-hover:from-accent/35 group-hover:to-accent-dark/25 group-hover:shadow-[0_8px_20px_rgba(249,115,22,0.3),inset_0_0_20px_rgba(249,115,22,0.1)] md:size-[60px] md:group-hover:scale-110 md:group-hover:-rotate-5">
                <Icon className="z-[1] text-2xl text-accent transition-transform duration-250 group-hover:scale-115 group-hover:rotate-5 group-hover:text-accent-light" />
              </div>
              <h3 className="relative mb-3 text-xl font-bold text-ink transition-colors group-hover:text-accent">{title}</h3>
              <p className="relative text-sm leading-[1.7] text-ink-soft transition-colors group-hover:text-ink">
                {description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
