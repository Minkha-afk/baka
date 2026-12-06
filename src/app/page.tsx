import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Closing from "./components/Closing";
import Marquee from "./components/Marquee";
import Pipeline from "./components/Pipeline";
import KineticBand from "./components/KineticBand";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import PointerFx from "./components/PointerFx";
import Ambient from "./components/Ambient";
import Preloader from "./components/Preloader";
import SocialDock from "./components/SocialDock";
import ClickSpark from "./components/lib/ClickSpark";

export default function Home() {
  return (
    <ClickSpark sparkColor={["#3b5bdb", "#0e8fb0", "#6741d9"]} sparkSize={9} sparkRadius={22} sparkCount={10} duration={480}>
      <Preloader />
      <Ambient />
      <ScrollProgress />
      <PointerFx />
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Pipeline />
        <TechStack />
        <Experience />
        <Projects />
        <KineticBand />
        <Closing />
      </main>
      <SocialDock />
      <BackToTop />
    </ClickSpark>
  );
}
