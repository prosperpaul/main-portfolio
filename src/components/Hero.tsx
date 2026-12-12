import type { CSSProperties } from "react";
import Link from "next/link";
import { site, socials, tagline } from "@/data/portfolio";
import TypingText from "./TypingText";
import { buttonClass, Container, ExternalLink, SplitText } from "./ui";

/** Delay for the staggered first-paint entrance (CSS only, see .hero-in in globals.css). */
const enter = (delayMs: number) => ({
  style: { "--reveal-delay": `${delayMs}ms` } as CSSProperties,
});

export default function Hero() {
  return (
    <section
      id="home"
      data-parallax
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-(--header-h) text-center"
    >
      <div className="hero-mesh" />

      {/* Floating blurred shapes: drift on their own, follow the mouse at different depths,
          and lag behind as the page scrolls */}
      <div className="hero-blobs pointer-events-none absolute inset-0">
        <div className="parallax-layer absolute inset-0" style={{ "--depth": -40 } as CSSProperties}>
          <div className="absolute -top-[10%] -right-[5%] size-[300px] animate-float-1 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.25)_0%,transparent_70%)] opacity-60 blur-[60px] md:size-[500px] light:bg-[radial-gradient(circle,rgba(249,115,22,0.15)_0%,transparent_70%)]" />
        </div>
        <div className="parallax-layer absolute inset-0" style={{ "--depth": 30 } as CSSProperties}>
          <div className="absolute bottom-[10%] -left-[5%] size-[200px] animate-float-2 rounded-full bg-[radial-gradient(circle,rgba(251,146,60,0.2)_0%,transparent_70%)] opacity-60 blur-[60px] md:size-[350px] light:bg-[radial-gradient(circle,rgba(251,146,60,0.12)_0%,transparent_70%)]" />
        </div>
        <div className="parallax-layer absolute inset-0" style={{ "--depth": 60 } as CSSProperties}>
          <div className="absolute top-[40%] right-[20%] size-[150px] animate-float-3 rounded-full bg-[radial-gradient(circle,rgba(234,88,12,0.15)_0%,transparent_70%)] opacity-60 blur-[60px] md:size-[250px] light:bg-[radial-gradient(circle,rgba(234,88,12,0.1)_0%,transparent_70%)]" />
        </div>
      </div>

      <Container className="hero-parallax relative z-10">
        <div className="mx-auto max-w-[900px]">
          <h1 {...enter(0)} className="split-play mb-6 text-[clamp(2rem,8vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-ink md:text-[clamp(2.5rem,8vw,4.5rem)]">
            <SplitText text={`${site.name}:`} />
            {/* The title types into a box that grows and shrinks with the text. It stays on one
                line at every screen size, so there's no empty gap and nothing below it moves. */}
            <span {...enter(350)} className="hero-in mt-4 flex justify-center">
              <span className="inline-flex min-w-[1.4em] items-center justify-center rounded-2xl border border-accent/30 bg-accent-subtle px-[0.4em] py-[0.12em] text-[clamp(1.5rem,6.6vw,4.25rem)] whitespace-nowrap text-accent shadow-[0_0_50px_rgba(249,115,22,0.12)] backdrop-blur-sm">
                <TypingText />
              </span>
            </span>
          </h1>

          <p {...enter(500)} className="hero-in mx-auto mb-8 max-w-[600px] text-base text-ink-soft xs:text-lg">
            {tagline}
          </p>

          <div {...enter(650)} className="hero-in mx-auto flex w-full max-w-[300px] flex-col items-center justify-center gap-4 md:max-w-none md:flex-row">
            <Link href="/projects" data-magnetic className={buttonClass("primary", "w-full px-8 py-4 text-base md:w-auto")}>
              View My Work
            </Link>
            <ExternalLink href={site.cv} data-magnetic className={buttonClass("outline", "w-full px-8 py-4 text-base md:w-auto")}>
              Download CV
            </ExternalLink>
          </div>

          <div className="mt-12 flex items-center justify-center gap-4 md:gap-6">
            {socials.map(({ href, label, icon: Icon }, i) => (
              <ExternalLink
                key={label}
                href={href}
                aria-label={label}
                {...enter(800 + i * 90)}
                className="hero-in group flex flex-col items-center gap-2 text-ink-soft transition hover:-translate-y-1 hover:text-accent"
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

      {/* Scroll cue (fades away as soon as scrolling starts) */}
      <div className="scroll-cue absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:[@media(min-height:820px)]:block">
        <a
          href="#portfolio"
          aria-label="Scroll to featured projects"
          {...enter(1300)}
          className="hero-in group flex flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-ink-muted uppercase transition-colors hover:text-accent"
        >
          <span className="flex h-10 w-6 justify-center rounded-full border-2 border-line-strong pt-2 transition-colors group-hover:border-accent">
            <span className="scroll-dot size-1.5 rounded-full bg-accent" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}
