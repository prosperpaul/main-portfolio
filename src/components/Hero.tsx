import { site, socials, tagline } from "@/data/portfolio";
import TypingText from "./TypingText";
import { buttonClass, Container, ExternalLink } from "./ui";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-(--header-h) text-center"
    >
      <div className="hero-mesh" />

      {/* Floating blurred shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-[10%] -right-[5%] size-[300px] animate-float-1 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.25)_0%,transparent_70%)] opacity-60 blur-[60px] md:size-[500px] light:bg-[radial-gradient(circle,rgba(249,115,22,0.15)_0%,transparent_70%)]" />
        <div className="absolute bottom-[10%] -left-[5%] size-[200px] animate-float-2 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.2)_0%,transparent_70%)] opacity-60 blur-[60px] md:size-[350px] light:bg-[radial-gradient(circle,rgba(251,146,60,0.12)_0%,transparent_70%)]" />
        <div className="absolute top-[40%] right-[20%] size-[150px] animate-float-3 rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.15)_0%,transparent_70%)] opacity-60 blur-[60px] md:size-[250px] light:bg-[radial-gradient(circle,rgba(234,88,12,0.1)_0%,transparent_70%)]" />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto max-w-[900px]">
          <h1 className="mb-6 text-[clamp(2rem,8vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink md:text-[clamp(2.5rem,8vw,4.5rem)]">
            {site.name}:
            <span className="block min-h-[1.2em] text-[clamp(2.5rem,10vw,4rem)] text-accent md:text-[clamp(3rem,10vw,5.5rem)]">
              <TypingText />
            </span>
          </h1>

          <p className="mx-auto mb-8 max-w-[600px] text-base text-ink-soft xs:text-lg">
            {tagline}
          </p>

          <div className="mx-auto flex w-full max-w-[300px] flex-col items-center justify-center gap-4 md:max-w-none md:flex-row">
            <a href="#portfolio" className={buttonClass("primary", "w-full px-8 py-4 text-base md:w-auto")}>
              View My Work
            </a>
            <ExternalLink href={site.cv} className={buttonClass("outline", "w-full px-8 py-4 text-base md:w-auto")}>
              Download CV
            </ExternalLink>
          </div>

          <div className="mt-12 flex items-center justify-center gap-4 md:gap-6">
            {socials.map(({ href, label, icon: Icon }) => (
              <ExternalLink
                key={label}
                href={href}
                aria-label={label}
                className="group flex flex-col items-center gap-2 text-ink-soft transition hover:-translate-y-1 hover:text-accent"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-line bg-card text-lg transition group-hover:border-accent group-hover:bg-accent-subtle group-hover:text-accent md:size-12">
                  <Icon />
                </span>
                <span className="text-xs">{label}</span>
              </ExternalLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
