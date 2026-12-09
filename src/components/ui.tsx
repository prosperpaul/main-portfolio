import { Fragment, type ComponentProps, type CSSProperties } from "react";

type ButtonVariant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-medium transition-all duration-250 hover:-translate-y-0.5 hover:shadow-glow active:translate-y-0 active:scale-[0.97]";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  outline: "border-2 border-accent text-ink hover:bg-accent hover:text-white",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

type RevealVariant = "up" | "blur" | "left" | "right" | "scale" | "fade" | "clip" | "split";

/**
 * Props that make an element animate in when it scrolls into view (see MotionEffects + globals.css).
 * Spread onto any element: <div {...reveal("up", 100)}>. Use on server-rendered elements only.
 */
export function reveal(variant: RevealVariant = "up", delayMs = 0) {
  return {
    "data-reveal": variant,
    style: { "--reveal-delay": `${delayMs}ms` } as CSSProperties,
  };
}

/**
 * Splits text into words that rise one by one from behind a mask.
 * Plays when a [data-reveal] ancestor becomes visible, or on load inside a .split-play parent.
 */
export function SplitText({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="split-word">
        <span className="split-inner" style={{ "--i": i } as CSSProperties}>
          {word}
        </span>
      </span>
      {i < words.length - 1 && " "}
    </Fragment>
  ));
}

/** Soft orange glow that follows the cursor. Place as the first child of a [data-spotlight] card. */
export function Spotlight() {
  return <span aria-hidden className="spotlight" />;
}

/** Opens in a new tab with safe rel attributes. */
export function ExternalLink(props: ComponentProps<"a">) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

export function SectionHeader({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: React.ReactNode;
}) {
  return (
    <div className="mb-12 text-center">
      <p {...reveal("up")} className="mb-2 text-sm font-medium text-ink">
        {label}
      </p>
      <div {...reveal("split", 80)} className="mb-4">
        <h2 className="mb-3 text-3xl font-bold text-accent md:text-4xl">
          <SplitText text={title} />
        </h2>
        <span aria-hidden className="reveal-line mx-auto block h-1 w-12 rounded-full bg-linear-to-r from-accent to-accent-light" />
      </div>
      {intro && (
        <p {...reveal("blur", 250)} className="mx-auto max-w-[600px] leading-relaxed text-ink-soft">
          {intro}
        </p>
      )}
    </div>
  );
}

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 xs:px-6 ${className}`} {...props} />;
}
