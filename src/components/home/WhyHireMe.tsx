"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, Code2, Layers, CheckCircle2 } from "lucide-react";

export interface StrengthCard {
  id: string;
  title: string;
  evidenceText: string;
  proofBadge: string;
  icon: "rocket" | "layers" | "code" | "brain";
}

const strengths: StrengthCard[] = [
  {
    id: "end-to-end",
    title: "1. Security-Tested Full-Stack & APIs",
    evidenceText:
      "Ships React/Next.js and FastAPI + PostgreSQL systems with JWT auth, HMAC-SHA256 webhook verification, Docker containers, GitHub Actions CI, and 148+ automated pytest checks.",
    proofBadge: "DevFlow • IIMBx Helpdesk",
    icon: "rocket",
  },
  {
    id: "python-data",
    title: "2. Cyber Security & Data Internships",
    evidenceText:
      "Completed Cyber Security (XpertIntern & Cyberous, 90% assessment score) and Data Analyst (Bluestock Fintech) internships, automating Python/Pandas NAV pipelines and SQL dashboards.",
    proofBadge: "XpertIntern • Bluestock",
    icon: "layers",
  },
  {
    id: "full-stack",
    title: "3. Structured LLM & Upload Validation",
    evidenceText:
      "Builds deterministic validation pipelines using Pydantic schemas, Gemini/Groq structured JSON extraction, MIME-type/binary signature checks, and 26 offline pytest tests.",
    proofBadge: "Invoice Checker • DPI AI",
    icon: "code",
  },
  {
    id: "ai-tooling",
    title: "4. Agentic AI & pgvector RAG Systems",
    evidenceText:
      "Engineers 8-node LangGraph workflows with PostgreSQL audit trails (23 pytest API tests) and PDF/DOCX section-aware pgvector semantic retrieval with grounded fallbacks.",
    proofBadge: "PharmaGuard / AIVOA • CareerPilot",
    icon: "brain",
  },
];

export default function WhyHireMe() {
  const getIcon = (iconType: StrengthCard["icon"]) => {
    switch (iconType) {
      case "rocket":
        return <Rocket className="text-cyan-400" size={22} />;
      case "layers":
        return <Layers className="text-blue-400" size={22} />;
      case "code":
        return <Code2 className="text-[#00E5FF]" size={22} />;
      case "brain":
        return <Brain className="text-purple-400" size={22} />;
      default:
        return <CheckCircle2 className="text-cyan-400" size={22} />;
    }
  };

  return (
    <section id="why-hire" className="py-20 bg-transparent">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            <CheckCircle2 size={13} /> Recruiter Value Proposition
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Why Hire Ashutosh?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-gray-300">
            Four core engineering strengths grounded directly in completed software projects, data pipelines, and technical coursework.
          </p>
        </motion.div>

        {/* 2x2 Strengths Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {strengths.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-7 shadow-xl hover:border-cyan-500/40 hover:bg-white/[0.07] transition-all duration-300"
            >
              <div>
                {/* Header Icon & Proof Badge */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:scale-105 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 text-[11px] font-semibold text-cyan-300">
                    {item.proofBadge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2.5">
                  {item.title}
                </h3>

                {/* Evidence Explanation */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {item.evidenceText}
                </p>
              </div>

              {/* Verified Codebase Footer Indicator */}
              <div className="mt-5 border-t border-white/5 pt-3.5 flex items-center gap-2 text-xs font-medium text-gray-400">
                <CheckCircle2 size={13} className="text-emerald-400" />
                <span>Verified by repository codebase</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
