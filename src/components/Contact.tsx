import type { IconType } from "react-icons";
import { FaArrowRight, FaEnvelope, FaWhatsapp } from "react-icons/fa6";
import { site } from "@/data/portfolio";
import Availability from "./contact/Availability";
import ContactInteractive from "./contact/ContactInteractive";
import PageHeader from "./PageHeader";
import { Container, reveal, Spotlight } from "./ui";

const cards: { title: string; value: string; href: string; icon: IconType; external?: boolean }[] = [
  { title: "Email", value: site.email, href: `mailto:${site.email}`, icon: FaEnvelope },
  { title: "WhatsApp", value: site.phoneDisplay, href: site.whatsapp, icon: FaWhatsapp, external: true },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        label="Let’s Work Together"
        title="Contact Me"
        intro={
          <>
            Building something, or need a frontend developer who delivers results? Send me a DM on{" "}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
              LinkedIn
            </a>{" "}
            or{" "}
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
              WhatsApp
            </a>{" "}
            with the word <strong className="font-semibold text-accent">“BUILD”</strong>, or email me at{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-accent hover:underline">
              {site.email}
            </a>
            .
          </>
        }
      />

      <section id="contact" className="bg-page pt-10 pb-16 md:pb-24">
        <Container>
          {/* Revealed as one block: ContactInteractive is a client component that re-mounts its form */}
          <div {...reveal("up")}>
            <ContactInteractive
              aside={
                <>
                  <Availability />
                  {cards.map(({ title, value, href, icon: Icon, external }) => (
                    <div
                      key={title}
                      data-spotlight
                      className="group relative flex gap-5 overflow-hidden rounded-2xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent light:shadow-soft"
                    >
                      <Spotlight />
                      <div className="relative flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent-subtle transition-colors duration-300 group-hover:bg-accent">
                        <Icon className="text-xl text-accent transition-[color,scale] duration-300 group-hover:scale-110 group-hover:text-white" />
                      </div>
                      <div className="relative flex min-w-0 flex-col gap-1">
                        <h4 className="font-semibold text-ink">{title}</h4>
                        <p className="text-sm [overflow-wrap:anywhere] text-ink-soft">{value}</p>
                        <a
                          href={href}
                          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                          className="group/link mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent transition-[gap] duration-150 hover:gap-3"
                        >
                          Send a Message
                          <FaArrowRight className="text-xs transition-transform duration-150 group-hover/link:translate-x-1" />
                        </a>
                      </div>
                    </div>
                  ))}
                </>
              }
            />
          </div>
        </Container>
      </section>
    </>
  );
}
