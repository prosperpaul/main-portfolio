import About from "@/components/About";
import CallToAction from "@/components/CallToAction";
import Experience from "@/components/Experience";
import PageHeader from "@/components/PageHeader";
import TechStack from "@/components/TechStack";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About",
  "Meet Chiamaka Prosper Nkwazema, a Frontend Developer with 3+ years of experience in React, Next.js, TypeScript and Tailwind CSS.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <PageHeader label="Get to Know" title="About Chiamaka" />
      <About />
      <Experience />
      <TechStack />
      <CallToAction />
    </>
  );
}
