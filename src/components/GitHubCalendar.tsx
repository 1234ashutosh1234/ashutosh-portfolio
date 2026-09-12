"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { FaGithub, FaCodeBranch } from "react-icons/fa";
import { ExternalLink, CheckCircle2 } from "lucide-react";

const GitHubCalendar = dynamic(
  () =>
    import("react-github-calendar").then((mod) => ({
      default: mod.GitHubCalendar,
    })),
  {
    ssr: false,
  }
);

const featuredRepos = [
  {
    name: "devflow",
    description: "AI-powered PR code review platform with FastAPI, React, PostgreSQL & GitHub Webhooks.",
    tech: "Python • FastAPI • React",
    url: "https://github.com/1234ashutosh1234/devflow",
  },
  {
    name: "dpi-governance-ai",
    description: "Digital public infrastructure decision support platform with NLP, Whisper & GIS hotspot analysis.",
    tech: "Python • Scikit-Learn • Leaflet",
    url: "https://github.com/1234ashutosh1234/dpi-governance-ai",
  },
  {
    name: "N100-Financial-Intelligence-Platform",
    description: "Financial analytics platform calculating fundamental ratios and health scores across Nifty 100 companies.",
    tech: "Python • Streamlit • SQLite",
    url: "https://github.com/1234ashutosh1234/N100-Financial-Intelligence-Platform",
  },
];

export default function GithubContributions() {
  return (
    <section id="proof-of-work" className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            <CheckCircle2 size={13} /> Code Transparency
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Proof of Work
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-gray-300">
            Verifiable open-source contributions, repositories, and development activity tracked directly on GitHub.
          </p>
        </motion.div>

        {/* Featured Repositories Quick Bar */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {featuredRepos.map((repo, idx) => (
            <a
              key={idx}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.08] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm sm:text-base group-hover:text-cyan-300 transition-colors">
                    <FaCodeBranch className="text-cyan-400" size={14} />
                    <span className="truncate">{repo.name}</span>
                  </div>
                  <ExternalLink size={14} className="text-gray-400 group-hover:text-white transition-colors shrink-0" />
                </div>
                <p className="text-xs text-gray-300 leading-relaxed mb-3">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] text-gray-400">
                <span className="text-cyan-300/80 font-medium">{repo.tech}</span>
                <span className="text-emerald-400 font-semibold">Public</span>
              </div>
            </a>
          ))}
        </div>

        {/* Live GitHub Calendar Embed */}
        <div className="rounded-3xl p-6 sm:p-8 bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl overflow-x-auto">
          <div className="flex items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-white font-semibold text-sm sm:text-base">
              <FaGithub size={18} className="text-cyan-400" />
              <span>GitHub Activity Graph</span>
            </div>
            <a
              href="https://github.com/1234ashutosh1234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20 transition"
            >
              <span>@1234ashutosh1234</span>
              <ExternalLink size={11} />
            </a>
          </div>

          <div className="flex justify-center min-w-[680px] py-2">
            <GitHubCalendar
              username="1234ashutosh1234"
              blockSize={12}
              blockMargin={4}
              fontSize={12}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
