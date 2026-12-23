"use client";

import { motion } from "framer-motion";
import { Download, Eye, FileText, CheckCircle2 } from "lucide-react";

export default function Resume() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume/Ashutosh_Raj_Resume.pdf?v=2026-12";
    link.download = "Ashutosh_Raj_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="bg-transparent py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            <CheckCircle2 size={13} /> Official Credentials
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Resume
          </h2>

          <p className="mt-3 text-sm sm:text-base text-gray-300">
            Comprehensive curriculum vitae detailing software engineering projects, data analytics pipelines, and technical education.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10 text-center backdrop-blur-xl shadow-2xl"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <FileText size={32} />
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Ashutosh Raj — Curriculum Vitae
          </h3>

          <p className="mt-2 text-xs sm:text-sm text-cyan-300/90 font-medium">
            Updated for 2026 • PDF Format
          </p>

          <p className="mt-2 text-xs text-gray-400 max-w-md mx-auto">
            Includes Cyber Security &amp; Bluestock Fintech internships, B.Tech CSE (7.32 CGPA), technical skills, certifications, achievements, and project highlights.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-3.5">
            {/* Download Resume */}
            <button
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02] cursor-pointer"
            >
              <Download size={16} />
              Download Resume
            </button>

            {/* View Resume */}
            <a
              href="/resume/Ashutosh_Raj_Resume.pdf?v=2026-12"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/10 hover:border-cyan-400 cursor-pointer"
            >
              <Eye size={16} />
              View Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
