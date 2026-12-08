"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { FaLeaf, FaPhone, FaXmark } from "react-icons/fa6";
import { navLinks, site } from "@/data/portfolio";
import ThemeToggle from "./ThemeToggle";
import { Container, ExternalLink } from "./ui";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Header background, active section highlighting and the reading-progress bar
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    const header = document.getElementById("header");

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      const headerHeight = header?.offsetHeight ?? 0;
      for (const section of sections) {
        const top = section.offsetTop - headerHeight - 100;
        if (y >= top && y < top + section.offsetHeight) setActiveId(section.id);
      }
      // Written straight to the DOM so scrolling doesn't re-render the header
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    document.body.style.overflow = "";
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Mobile menu overlay */}
      <div
        aria-hidden
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-[999] bg-black/50 transition-all duration-250 md:hidden ${
          menuOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      />

      <header
        id="header"
        className={`header-in fixed top-0 left-0 z-[1000] h-(--header-h) w-full border-b border-line transition-[background-color,box-shadow] duration-250 ${
          scrolled ? "bg-page/95 shadow-lg backdrop-blur-md" : "bg-page"
        }`}
      >
        {/* Reading progress */}
        <span
          ref={progressRef}
          aria-hidden
          style={{ transform: "scaleX(0)" }}
          className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-linear-to-r from-accent-dark via-accent to-accent-light"
        />
        <Container className="flex h-full items-center justify-between">
          <ExternalLink
            href={site.linkedin}
            className="font-script text-2xl font-bold whitespace-nowrap text-ink transition-colors hover:text-accent xs:text-3xl"
          >
            {site.name}
          </ExternalLink>

          <nav
            id="nav-menu"
            className={`max-md:fixed max-md:top-0 max-md:z-[1001] max-md:h-screen max-md:w-4/5 max-md:max-w-[300px] max-md:border-l max-md:border-line max-md:bg-surface max-md:px-6 max-md:py-20 max-md:transition-[right] max-md:duration-500 max-md:ease-(--ease-out-expo) ${
              menuOpen ? "max-md:right-0" : "max-md:-right-full"
            }`}
          >
            <ul className="flex items-center gap-8 max-md:flex-col max-md:items-start max-md:gap-6">
              {navLinks.map(({ href, label }, i) => {
                const active = activeId === href.slice(1);
                return (
                  <li
                    key={href}
                    // Mobile: links slide in one after another as the drawer opens
                    style={{ transitionDelay: menuOpen ? `${120 + i * 60}ms` : "0ms" }}
                    className={`max-md:transition-[opacity,translate] max-md:duration-500 max-md:ease-(--ease-out-expo) ${
                      menuOpen ? "max-md:translate-x-0 max-md:opacity-100" : "max-md:translate-x-8 max-md:opacity-0"
                    }`}
                  >
                    <a
                      href={href}
                      onClick={(e) => handleNavClick(e, href)}
                      aria-current={active ? "location" : undefined}
                      className={`relative rounded-lg px-4 py-2 text-lg font-medium transition-all duration-250 after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:-translate-x-1/2 after:rounded-full after:bg-accent after:transition-[width] after:duration-300 after:ease-(--ease-out-expo) hover:bg-accent-subtle hover:text-accent md:text-base ${
                        active ? "font-semibold text-accent after:w-5" : "text-ink-soft after:w-0"
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="absolute top-6 right-6 flex size-10 items-center justify-center rounded-lg bg-card text-xl text-ink transition-[rotate,color] duration-300 hover:rotate-90 hover:text-accent md:hidden"
            >
              <FaXmark />
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${site.phone}`}
              aria-label="Call me"
              className="flex size-11 items-center justify-center rounded-full text-lg text-ink-soft transition-all duration-250 hover:bg-accent hover:text-white"
            >
              <FaPhone />
            </a>

            <ThemeToggle />

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
              className="flex size-10 items-center justify-center rounded-full border border-accent bg-accent-subtle text-lg text-accent transition-all duration-250 hover:scale-110 hover:rotate-[20deg] hover:bg-accent hover:text-white hover:shadow-glow md:hidden"
            >
              <FaLeaf />
            </button>
          </div>
        </Container>
      </header>
    </>
  );
}
