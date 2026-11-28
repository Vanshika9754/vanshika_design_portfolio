import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Work from "../components/Work";
import About from "../components/About";
import Experience from "../components/Experience";
import Process from "../components/Process";
import DesignSystem from "../components/DesignSystem";
import Skills from "../components/Skills";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Work />
      <About />
      <Experience />
      <Process />
      <DesignSystem />
      <Skills />
      <Testimonials />
      <Contact />
    </>
  );
}
