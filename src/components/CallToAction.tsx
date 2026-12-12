import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { site } from "@/data/portfolio";
import { buttonClass, Container, ExternalLink, reveal, Spotlight, SplitText } from "./ui";

/** Closing band that points visitors to the contact page. */
export default function CallToAction() {
  return (
    <section id="contact" className="bg-page py-16 md:py-24">
      <Container>
        <div
          {...reveal("scale")}
          data-spotlight
          className="relative overflow-hidden rounded-3xl border border-accent/30 bg-card px-6 py-12 text-center md:px-12 md:py-16 light:shadow-soft"
        >
          <Spotlight />
          <h2 className="relative mb-4 text-3xl font-bold text-ink md:text-4xl">
            <SplitText text="Have something to build?" />
          </h2>
          <p className="relative mx-auto mb-8 max-w-[520px] leading-relaxed text-ink-soft">
            Tell me what you need, or put together a quick brief, and let&apos;s talk about it.
          </p>
          <div className="relative flex flex-col items-center justify-center gap-4 xs:flex-row">
            <Link href="/contact" data-magnetic className={buttonClass("primary", "px-8 py-4 text-base")}>
              Contact Me <FaArrowRight />
            </Link>
            <ExternalLink href={site.whatsapp} className={buttonClass("outline", "px-8 py-4 text-base")}>
              WhatsApp
            </ExternalLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
