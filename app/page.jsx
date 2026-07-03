import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import StarBanner from "@/components/StarBanner";
import About from "@/components/About";
import Now from "@/components/Now";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import Toolkit from "@/components/Toolkit";
import GuitarStrings from "@/components/GuitarStrings";
import Hobbies from "@/components/Hobbies";
import Contact from "@/components/Contact";
import { site } from "@/content/site";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <StarBanner text={site.marquee} />
      <About />
      <Now />
      <Timeline />
      <Projects />
      <Toolkit />
      <GuitarStrings />
      <Hobbies />
      <Contact />
    </main>
  );
}
