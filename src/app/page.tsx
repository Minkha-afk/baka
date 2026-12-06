import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Closing from "./components/Closing";
import Marquee from "./components/Marquee";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import PointerFx from "./components/PointerFx";
import Ambient from "./components/Ambient";

export default function Home() {
  return (
    <>
      <Ambient />
      <ScrollProgress />
      <PointerFx />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Closing />
      </main>
      <BackToTop />
    </>
  );
}
