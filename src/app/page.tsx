import dynamic from 'next/dynamic';
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BackgroundEffects from "@/components/BackgroundEffects";

// Below-the-fold sections lazy-loaded as user scrolls
const About = dynamic(() => import("@/components/About"));
const Skills = dynamic(() => import("@/components/Skills"));
const Projects = dynamic(() => import("@/components/Projects"));
const Education = dynamic(() => import("@/components/Education"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden">
      {/* Background decorations — client-only, deferred */}
      <BackgroundEffects />

      {/* Critical above-the-fold content */}
      <Navbar />
      <Hero />

      {/* Below-the-fold sections */}
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
