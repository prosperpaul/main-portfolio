import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3 text-sm font-medium transition-all duration-250 hover:-translate-y-0.5 hover:shadow-glow active:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  outline: "border-2 border-accent text-ink hover:bg-accent hover:text-white",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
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
      <p className="mb-2 text-sm font-medium text-ink">{label}</p>
      <h2 className="mb-3 text-3xl font-bold text-accent">{title}</h2>
      {intro && <p className="mx-auto max-w-[600px] leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}

export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 xs:px-6 ${className}`} {...props} />;
}
