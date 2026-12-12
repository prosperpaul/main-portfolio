import AboutTeaser from "@/components/AboutTeaser";
import CallToAction from "@/components/CallToAction";
import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <FeaturedProjects />
      <AboutTeaser />
      <Testimonials />
      <CallToAction />
    </>
  );
}
