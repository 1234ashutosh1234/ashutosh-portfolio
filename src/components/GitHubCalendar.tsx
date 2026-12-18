"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { FaGithub, FaCodeBranch } from "react-icons/fa";
import { ExternalLink, CheckCircle2, Clock } from "lucide-react";
import { COLD_START_NOTE, isFreeTierColdStartUrl } from "@/lib/demoHost";

const GitHubCalendar = dynamic(
  () =>
    import("react-github-calendar").then((mod) => ({
      default: mod.GitHubCalendar,
    })),
  {
    ssr: false,
  }
);

interface ProofRepo {
  name: string;
  description: string;
  tech: string;
  status: "Live Demo" | "In Development" | "Prototype";
  url: string;
  demoUrl?: string;
}

const featuredRepos: ProofRepo[] = [
  {
    name: "invoice-checker",
    description:
      "AI-assisted invoice extraction, deterministic Decimal verification, SQLite duplicate detection, and human review triage.",
    tech: "Python • FastAPI • Gemini • SQLite",
    status: "Live Demo",
    url: "https://github.com/1234ashutosh1234/invoice-checker",
    demoUrl: "https://council-invoice-checker.onrender.com",
  },
  {
    name: "CareerPilot-AI",
    description:
      "In-development career copilot with Argon2/cookie JWT auth, PDF/DOCX resume intelligence, and pgvector RAG retrieval.",
    tech: "React • TypeScript • FastAPI • pgvector",
    status: "In Development",
    url: "https://github.com/1234ashutosh1234/CareerPilot-AI",
  },
  {
    name: "devflow",
    description:
      "Automated GitHub PR review platform with HMAC-SHA256 webhooks, unified diff parsing, PostgreSQL persistence, and CI smoke/monitor checks.",
    tech: "Python • FastAPI • PostgreSQL • React",
    status: "Live Demo",
    url: "https://github.com/1234ashutosh1234/devflow",
    demoUrl: "https://devflow-1-s18m.onrender.com",
  },
  {
    name: "dpi-governance-ai",
    description:
      "Digital Public Infrastructure decision-support platform with TF-IDF NLP classification, Leaflet GIS hotspots, and priority scoring.",
    tech: "React 19 • FastAPI • Scikit-learn • Leaflet",
    status: "Live Demo",
    url: "https://github.com/1234ashutosh1234/dpi-governance-ai",
    demoUrl: "https://dpi-governance-ai-1.onrender.com",
  },
  {
    name: "iimbx-course-helpdesk",
    description:
      "Policy-grounded course helpdesk chatbot with document authority hierarchy, prompt-injection defense, and SQLite WAL caching.",
    tech: "Python • FastAPI • SQLite WAL • Gemini",
    status: "Live Demo",
    url: "https://github.com/1234ashutosh1234/iimbx-course-helpdesk",
    demoUrl: "https://iimbx-course-helpdesk.onrender.com",
  },
  {
    name: "aivoa-ai-customer-complaint-management",
    description:
      "Engineering prototype for complaint intake, 8-node LangGraph/Groq triage, CAPA drafting, human verification, and SHA-256 audit logging.",
    tech: "FastAPI • React • Redux • LangGraph • Groq",
    status: "Prototype",
    url: "https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management",
  },
  {
    name: "N100-Financial-Intelligence-Platform",
    description:
      "Nifty 100 analytics platform with ETL pipelines, ratio & valuation engines, FastAPI REST APIs, Streamlit UI, and PDF tear sheets.",
    tech: "Python • FastAPI • Streamlit • SQLite • Pandas",
    status: "Prototype",
    url: "https://github.com/1234ashutosh1234/N100-Financial-Intelligence-Platform",
  },
];

const statusBadgeClass: Record<ProofRepo["status"], string> = {
  "Live Demo": "text-emerald-300 bg-emerald-500/15 border-emerald-500/30",
  "In Development": "text-amber-300 bg-amber-500/15 border-amber-500/30",
  Prototype: "text-purple-300 bg-purple-500/15 border-purple-500/30",
};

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
            Verifiable public repositories, verified tech stacks, deployment status, and GitHub commit activity.
          </p>
        </motion.div>

        {/* Featured Repositories Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {featuredRepos.map((repo) => (
            <div
              key={repo.name}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.08] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm sm:text-base min-w-0">
                    <FaCodeBranch className="text-cyan-400 shrink-0" size={14} />
                    <span className="truncate">{repo.name}</span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusBadgeClass[repo.status]}`}
                  >
                    {repo.status}
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed mb-3">
                  {repo.description}
                </p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-white/5">
                <div className="text-[11px] text-cyan-300/85 font-medium truncate">
                  {repo.tech}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white hover:border-cyan-400 hover:bg-white/10 transition"
                  >
                    <FaGithub size={12} />
                    <span>GitHub</span>
                  </a>
                  {repo.demoUrl && (
                    <a
                      href={repo.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={isFreeTierColdStartUrl(repo.demoUrl) ? COLD_START_NOTE : undefined}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
                    >
                      <ExternalLink size={11} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
                {repo.demoUrl && isFreeTierColdStartUrl(repo.demoUrl) && (
                  <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <Clock size={11} className="shrink-0 text-slate-400/80" />
                    <span>{COLD_START_NOTE}</span>
                  </p>
                )}
              </div>
            </div>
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
