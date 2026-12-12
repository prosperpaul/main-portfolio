import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";
import { about, currentRole, site } from "@/data/portfolio";
import { buttonClass, Container, reveal, SectionHeader } from "./ui";

/** Short introduction on the home page; the full story is on /about. */
export default function AboutTeaser() {
  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeader label="Get to Know" title="About Chiamaka" />
        <div className="mx-auto flex max-w-[860px] flex-col items-center gap-8 text-center md:flex-row md:gap-12 md:text-left">
          <div {...reveal("clip")} className="relative size-44 shrink-0 overflow-hidden rounded-full border-4 border-accent md:size-56">
            <Image src="/assets/prof.me.jpg" alt={site.name} fill sizes="224px" className="reveal-zoom -scale-x-100 object-cover object-top" />
          </div>
          <div {...reveal("blur", 120)}>
            <p className="mb-4 leading-[1.8] text-ink-soft">{about[0]}</p>
            <p className="mb-6 font-medium text-ink">{currentRole}</p>
            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <Link href="/about" className={buttonClass("primary")}>
                More About Me <FaArrowRight />
              </Link>
              <Link href="/services" className={buttonClass("outline")}>
                What I Do
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
