import dynamic from "next/dynamic";

// ── Critical path: above-the-fold, always static ──────────────
import Navbar          from "../components/layout/Navbar";
import Hero            from "../components/home/Hero";
import RecruiterSnapshot from "../components/home/RecruiterSnapshot";
import ScrollProgress  from "../components/layout/ScrollProgress";

// ── Below-the-fold: dynamically imported (separate JS chunks) ─
// These are all "use client" components — code-split automatically
const About             = dynamic(() => import("../components/about/About"));
const WhyHireMe         = dynamic(() => import("../components/home/WhyHireMe"));
const Education         = dynamic(() => import("../components/education/Education"));
const Experience        = dynamic(() => import("../components/experience/Experience"));
const Skills            = dynamic(() => import("../components/skills/Skills"));
const Services          = dynamic(() => import("../components/services/Services"));
const Projects          = dynamic(() => import("../components/projects/Projects"));
const GithubContributions = dynamic(() => import("../components/GitHubCalendar"));
const Resume            = dynamic(() => import("../components/common/Resume"));
const Certifications    = dynamic(() => import("../components/certifications/Certifications"));
const Contact           = dynamic(() => import("../components/contact/Contact"));
const Footer            = dynamic(() => import("../components/layout/Footer"));
const BackToTop         = dynamic(() => import("../components/layout/BackToTop"));

// ── AI panel: heaviest bundle — only load when interaction occurs ─
// Uses a client wrapper so ssr:false is legal (docs requirement)
const FullScreenAI      = dynamic(() => import("../components/ai/FullScreenAI"));

export default function Home() {
  return (
    <>
      <ScrollProgress />

      <Navbar />

      <main>

        <Hero />

        <RecruiterSnapshot />

        <About />

        <WhyHireMe />

        <Education />

        <Experience />

        <Skills />

        <Services />

        <Projects />

        <GithubContributions />

        <Resume />

        <Certifications />

        <Contact />

      </main>

      <Footer />

      <BackToTop />

      <FullScreenAI />
    </>
  );
}