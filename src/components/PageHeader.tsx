import type { CSSProperties, ReactNode } from "react";
import { Container, SplitText } from "./ui";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

/** Title block at the top of every inner page. Plays on load, like the hero. */
export default function PageHeader({ label, title, intro }: { label: string; title: string; intro?: ReactNode }) {
  return (
    <header className="relative overflow-hidden bg-page pt-[calc(var(--header-h)+3.5rem)] pb-4 text-center md:pt-[calc(var(--header-h)+5rem)]">
      <div className="hero-mesh" />
      <Container className="relative">
        <p style={delay(0)} className="hero-in mb-3 text-sm font-medium text-ink">
          {label}
        </p>
        <h1 style={delay(80)} className="split-play mb-4 text-[clamp(2.25rem,8vw,3.75rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-accent">
          <SplitText text={title} />
        </h1>
        <span aria-hidden style={delay(250)} className="hero-in mx-auto mb-5 block h-1 w-12 rounded-full bg-linear-to-r from-accent to-accent-light" />
        {intro && (
          <p style={delay(350)} className="hero-in mx-auto max-w-[640px] leading-relaxed text-ink-soft">
            {intro}
          </p>
        )}
      </Container>
    </header>
  );
}
