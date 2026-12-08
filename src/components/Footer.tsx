import { FaEnvelope, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/data/portfolio";
import { Container, reveal } from "./ui";

const links = [
  { href: site.github, label: "GitHub", icon: FaGithub, external: true },
  { href: site.linkedin, label: "LinkedIn", icon: FaLinkedinIn, external: true },
  { href: site.facebook, label: "Facebook", icon: FaFacebookF, external: true },
  { href: `mailto:${site.email}`, label: "Email", icon: FaEnvelope, external: false },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-page py-8">
      <Container {...reveal("fade")} className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <p className="text-sm text-ink-soft">
          &copy; {new Date().getFullYear()} {site.name}. All Rights Reserved.
        </p>
        <div className="flex items-center gap-4">
          {links.map(({ href, label, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="flex size-10 items-center justify-center rounded-lg border border-line bg-card text-ink-soft transition-all duration-150 hover:-translate-y-1 hover:border-accent hover:bg-accent-subtle hover:text-accent"
            >
              <Icon />
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
