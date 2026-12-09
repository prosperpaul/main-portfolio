import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CustomCursor from "@/components/motion/CustomCursor";
import Intro from "@/components/motion/Intro";
import MotionEffects from "@/components/motion/MotionEffects";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import TechMarquee from "@/components/TechMarquee";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <MotionEffects />
      <CustomCursor />
    </>
  );
}
