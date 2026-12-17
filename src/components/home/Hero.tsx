"use client";

import { useState } from "react";
import FloatingIcons from "./FloatingIcons";
import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";
import ProfileImage from "./ProfileImage";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Download, Rocket, Mail, Copy, Check, ArrowRight } from "lucide-react";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const email = "ashu953442@gmail.com";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="home"
      className="relative min-h-[80vh] flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#00E5FF10,transparent_45%),radial-gradient(circle_at_bottom_left,#6366F112,transparent_40%)] pointer-events-none" />

      <FloatingIcons />

      <div className="container mx-auto grid items-center gap-8 lg:gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-12 z-10 max-w-7xl">
        {/* Left Column: Core Value Proposition & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Recruiter Availability Badge */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to Software Engineering / SDE Internships & Entry-Level Roles in India
            </div>
          </div>

          {/* Name Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1]">
            Ashutosh Raj
          </h1>

          {/* Role Positioning */}
          <h2 className="mt-2.5 text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
            Software Engineer Intern | Full-Stack, Backend, AI/ML & Data
          </h2>

          {/* Typing Micro-Animation */}
          <div className="mt-2 text-sm sm:text-base text-gray-400 font-medium">
            <TypingAnimation />
          </div>

          {/* Concise Supporting Statement */}
          <p className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed text-gray-300 max-w-2xl font-normal">
            Computer Science undergraduate (B.Tech 2027) &amp; former Data Analyst Intern at Bluestock Fintech. Building reliable backend APIs, full-stack web systems, and grounded AI applications with Python, FastAPI, React, TypeScript, and PostgreSQL.
          </p>

          {/* Primary & Secondary Action CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5">
            {/* View Projects Primary CTA */}
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-cyan-500/30 text-sm sm:text-base"
            >
              <Rocket size={17} />
              View Projects
              <ArrowRight size={15} />
            </a>

            {/* Download Resume Primary CTA */}
            <a
              href="/resume/Ashutosh_Rajj_Resume.pdf"
              download="Ashutosh_Raj_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-white/5 px-6 py-3 font-semibold text-cyan-300 backdrop-blur-md transition-all duration-300 hover:bg-cyan-500/15 hover:border-cyan-400 text-sm sm:text-base"
            >
              <Download size={17} />
              Download Resume
            </a>

            {/* Contact Me Secondary CTA */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-medium text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white text-sm sm:text-base"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          {/* Recruiter Quick Reach: Email Chip + Social Proof */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            {/* Polished Email Copy Chip */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-[#0F172A]/90 p-1.5 pl-3.5 text-xs text-gray-300 backdrop-blur-md shadow-sm">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 transition font-medium"
                title="Send email directly"
              >
                <Mail size={14} />
                <span>{email}</span>
              </a>

              <button
                onClick={handleCopyEmail}
                type="button"
                className="flex items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-500/30 hover:text-white transition cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={12} className="text-emerald-400" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* GitHub */}
            <a
              href="https://github.com/1234ashutosh1234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300 hover:bg-white/10"
            >
              <FaGithub size={14} />
              GitHub
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gray-300 transition hover:border-[#6366F1] hover:text-indigo-300 hover:bg-white/10"
            >
              <FaLinkedin size={14} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Right Column: Refined Profile Image Visual Focal Point */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-5 flex justify-center items-center mt-2 lg:mt-0"
        >
          <ProfileImage />
        </motion.div>
      </div>
    </section>
  );
}
