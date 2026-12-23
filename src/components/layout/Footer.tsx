"use client";

import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <h2 className="bg-gradient-to-r from-[#00E5FF] via-[#6366F1] to-[#A855F7] bg-clip-text text-2xl sm:text-3xl font-black tracking-tight text-transparent">
              Ashutosh Raj
            </h2>

            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-gray-400 max-w-sm">
              Computer Science Engineering student building production-oriented AI systems, full-stack applications, and quantitative data analytics platforms.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
              <a href="#home" className="hover:text-[#00E5FF] transition">Home</a>
              <a href="#about" className="hover:text-[#00E5FF] transition">About</a>
              <a href="#experience" className="hover:text-[#00E5FF] transition">Experience</a>
              <a href="#projects" className="hover:text-[#00E5FF] transition">Projects</a>
              <a href="#skills" className="hover:text-[#00E5FF] transition">Skills</a>
              <a href="#certifications" className="hover:text-[#00E5FF] transition">Certifications</a>
              <a href="#contact" className="hover:text-[#00E5FF] transition">Contact</a>
              <a
                href="/resume/Ashutosh_Raj_Resume.pdf?v=2026-12"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00E5FF] transition"
              >
                Resume PDF
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Connect Directly
            </h3>

            <div className="flex gap-3">
              <a
                href="https://github.com/1234ashutosh1234"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="https://www.linkedin.com/in/ashutosh-raj-90740731a/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:bg-white/10 hover:text-indigo-300 hover:border-[#6366F1]"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="mailto:ashusaggel1234@gmail.com"
                className="rounded-xl border border-white/10 bg-white/5 p-3 text-gray-300 transition hover:bg-white/10 hover:text-cyan-300 hover:border-cyan-400"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
            </div>

            <p className="mt-4 text-xs text-gray-500">
              ashusaggel1234@gmail.com • +91 9304655439 • Katihar, Bihar, India
            </p>
          </div>

        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-gray-500">
          <p className="flex items-center justify-center gap-1.5">
            Designed & Built by Ashutosh Raj
          </p>
          <p className="mt-2 text-[11px] text-gray-600">
            © {new Date().getFullYear()} Ashutosh Raj. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
