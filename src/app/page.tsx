import dynamic from "next/dynamic";

// ── Critical path: above-the-fold, always static ──────────────
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import ScrollProgress from "../components/layout/ScrollProgress";

// ── Below-the-fold: dynamically imported (separate JS chunks) ─
const Experience = dynamic(() => import("../components/experience/Experience"));
const Projects = dynamic(() => import("../components/projects/Projects"));
const Skills = dynamic(() => import("../components/skills/Skills"));
const Certifications = dynamic(() => import("../components/certifications/Certifications"));
const Contact = dynamic(() => import("../components/contact/Contact"));
const Footer = dynamic(() => import("../components/layout/Footer"));
const BackToTop = dynamic(() => import("../components/layout/BackToTop"));

// ── AI panel: collapsed corner trigger, loads on demand ──────
const FullScreenAI = dynamic(() => import("../components/ai/FullScreenAI"));

export default function Home() {
  return (
    <>
      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />

        <Experience />

        <Projects />

        <Skills />

        <Certifications />

        <Contact />
      </main>

      <Footer />

      <BackToTop />

      <FullScreenAI />
    </>
  );
}
