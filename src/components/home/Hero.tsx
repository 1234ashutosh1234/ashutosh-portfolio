"use client";

import FloatingIcons from "./FloatingIcons";
import { motion } from "framer-motion";
import ProfileImage from "./ProfileImage";
import About from "../about/About";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Download, Rocket, Mail, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 55% at 22% 38%, rgba(99, 102, 241, 0.16), transparent 65%), radial-gradient(ellipse 50% 50% at 78% 35%, rgba(6, 182, 212, 0.14), transparent 60%), radial-gradient(ellipse 45% 45% at 50% 80%, rgba(139, 92, 246, 0.10), transparent 65%)",
        }}
      />

      <FloatingIcons />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid items-center gap-8 lg:gap-12 lg:grid-cols-12">
          {/* Left Column: Core Value Proposition & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative lg:col-span-7 flex flex-col justify-center"
          >
            {/* Subtle radial glow behind headline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-10 -z-10 h-64 w-80 rounded-full bg-indigo-500/15 blur-3xl sm:h-72 sm:w-[28rem]"
            />
            {/* Availability & Domain Clarification */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Open to Software Engineering / SDE Internships in India
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-300">
                ashutoshvats.in
              </span>
            </div>

            {/* Name Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1]">
              Ashutosh Raj
            </h1>

            {/* Role Positioning */}
            <h2 className="mt-3 text-lg sm:text-2xl font-bold bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
              Associate Software Engineer | Python | React &amp; Next.js | FastAPI | SQL | AI &amp; Security
            </h2>

            {/* Concise Supporting Statement */}
            <p className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed text-gray-300 max-w-2xl">
              Final-year B.Tech CSE student (2027, CGPA: 7.32/10) building full-stack, AI, and security-tested apps with Python, FastAPI, React/Next.js, and PostgreSQL — backed by Cyber Security (90% score) &amp; Data Analytics internships and 148+ automated pytest checks.
            </p>

            {/* Primary CTAs (2 buttons only) */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/30 text-sm sm:text-base"
              >
                <Rocket size={17} />
                View Projects
                <ArrowRight size={15} />
              </a>

              <a
                href="/resume/Ashutosh_Raj_Resume.pdf?v=2026-12"
                download="Ashutosh_Raj_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-white/5 px-6 py-3 font-semibold text-cyan-300 backdrop-blur-md transition-all duration-300 hover:bg-cyan-500/15 hover:border-cyan-400 text-sm sm:text-base"
              >
                <Download size={17} />
                Download Resume
              </a>
            </div>

            {/* Compact Social & Email Icon Links */}
            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-white/10">
              <a
                href="https://github.com/1234ashutosh1234"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300 hover:bg-white/10"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-[#6366F1] hover:text-indigo-300 hover:bg-white/10"
              >
                <FaLinkedin size={17} />
              </a>

              <a
                href="mailto:ashusaggel1234@gmail.com"
                aria-label="Email Ashutosh Raj"
                title="ashusaggel1234@gmail.com"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300 hover:bg-white/10"
              >
                <Mail size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 flex justify-center items-center mt-2 lg:mt-0"
          >
            <ProfileImage />
          </motion.div>
        </div>

        {/* Merged About Summary & 4 Stat Chips */}
        <About />
      </div>
    </section>
  );
}
