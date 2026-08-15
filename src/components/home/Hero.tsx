"use client";

import { useState } from "react";
import FloatingIcons from "./FloatingIcons";
import { motion } from "framer-motion";
import TypingAnimation from "./TypingAnimation";
import ProfileImage from "./ProfileImage";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FileText, Rocket, Mail, Copy, Check } from "lucide-react";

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
      className="relative min-h-[85vh] bg-transparent flex items-center pt-20 md:pt-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#00E5FF15,transparent_40%),radial-gradient(circle_at_bottom_left,#6366F115,transparent_35%)]" />

      <FloatingIcons />

      <div className="container mx-auto grid min-h-[85vh] items-center gap-8 md:gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-12 z-10 max-w-full">
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-full"
        >
          {/* Header Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4 md:mb-6">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wider text-[#00E5FF] uppercase backdrop-blur-md">
              🎓 CS Engineering Student
            </div>

            {/* HIGH PRIORITY #2: Truthful Internship Status Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wider text-emerald-300 uppercase backdrop-blur-md shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to Internship Opportunities
            </div>
          </div>

          {/* Name & Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight text-white break-words">
            ASHUTOSH RAJ
            <span className="block mt-2 bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] bg-clip-text text-xl sm:text-2xl md:text-3xl xl:text-4xl font-bold text-transparent">
              AI • Machine Learning • Data Analytics • Full Stack
            </span>
          </h1>

          {/* Typing Animation */}
          <div className="mt-4 w-full max-w-2xl overflow-hidden text-gray-300">
            <TypingAnimation />
          </div>

          {/* Recruiter Focused Summary */}
          <div className="mt-6 max-w-xl rounded-2xl border border-[#6366F1]/20 bg-white/5 p-4 sm:p-6 backdrop-blur-xl shadow-xl">
            <p className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-200 font-medium">
              &quot;Building practical AI and data-driven applications that solve real-world problems.&quot;
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href="/resume/Ashutosh_Rajj_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#EC4899] px-6 py-3.5 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              <FileText size={18} />
              View Resume
            </a>

            <a
              href="#projects"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#00E5FF] px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-[#00E5FF]/20 text-sm sm:text-base"
            >
              <Rocket size={18} />
              Explore Projects
            </a>

            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#6366F1] px-6 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-[#6366F1]/20 text-sm sm:text-base"
            >
              <Mail size={18} />
              Contact Me
            </a>
          </div>

          {/* HIGH PRIORITY #1: Email Copy Chip & Social Profiles */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            {/* Email Chip */}
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/5 p-1.5 pl-3.5 text-xs sm:text-sm text-gray-200 backdrop-blur-md hover:border-cyan-400/60 transition shadow-md">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 transition font-medium"
                title="Send email via default client"
              >
                <Mail size={15} />
                <span>{email}</span>
              </a>

              <button
                onClick={handleCopyEmail}
                type="button"
                className="flex items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-500/30 hover:text-white transition"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-green-400" />
                    <span className="text-green-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Profile Badges */}
            <a
              href="https://github.com/1234ashutosh1234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs sm:text-sm text-gray-300 transition hover:border-[#00E5FF] hover:text-[#00E5FF] hover:bg-[#00E5FF]/10"
            >
              <FaGithub size={16} />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs sm:text-sm text-gray-300 transition hover:border-[#6366F1] hover:text-[#6366F1] hover:bg-[#6366F1]/10"
            >
              <FaLinkedin size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          className="order-1 flex justify-center lg:order-2 mt-4 lg:mt-0"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <ProfileImage />
        </motion.div>
      </div>
    </section>
  );
}