"use client";

import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";

export default function Resume() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume/Ashutosh_Rajj_Resume.pdf";
    link.download = "Ashutosh_Raj_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="bg-transparent pt-24 pb-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 font-semibold text-xs sm:text-sm">
            Curriculum Vitae
          </p>

          <h2 className="mt-2 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-3xl sm:text-5xl font-extrabold text-transparent">
            My Resume
          </h2>

          <p className="mt-4 text-sm sm:text-base text-gray-400">
            View or download my verified resume PDF.
          </p>
        </motion.div>

        <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-6 sm:p-10 text-center backdrop-blur-xl shadow-xl max-w-full">
          <FileText
            size={64}
            className="mx-auto mb-4 sm:mb-6 text-cyan-400"
          />

          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Ashutosh Raj Resume
          </h3>

          <p className="mt-3 text-sm sm:text-base text-gray-400">
            Click below to preview or download the official PDF.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            {/* Preview */}
            <a
              href="/resume/Ashutosh_Rajj_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-8 py-3.5 text-sm sm:text-base font-semibold text-white transition hover:scale-105 shadow-md"
            >
              <Eye size={18} />
              Preview Resume
            </a>

            {/* Download */}
            <button
              onClick={handleDownload}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-cyan-500 px-8 py-3.5 text-sm sm:text-base font-semibold text-white transition hover:bg-cyan-500/20"
            >
              <Download size={18} />
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}