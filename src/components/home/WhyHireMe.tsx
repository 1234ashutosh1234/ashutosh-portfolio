"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, Code2, BarChart3, Sparkles, CheckCircle2 } from "lucide-react";

export interface StrengthCard {
  id: string;
  title: string;
  evidenceText: string;
  proofBadge: string;
  icon: "brain" | "rocket" | "code" | "barchart" | "sparkles";
}

const strengths: StrengthCard[] = [
  {
    id: "ai-data",
    title: "Practical AI & Data Focus",
    evidenceText:
      "Engineers functional data-driven applications—such as the Nifty 100 Financial Intelligence platform and Bluestock Mutual Fund dashboard—using Python, Pandas, and SQLite.",
    proofBadge: "Evidence: N100 & Bluestock Projects",
    icon: "brain",
  },
  {
    id: "end-to-end",
    title: "End-to-End Systems Execution",
    evidenceText:
      "Handles full project lifecycles independently, from structuring database schemas in SQLite to building data transformation pipelines and deploying interactive web interfaces.",
    proofBadge: "Evidence: Full Architecture Pipelines",
    icon: "rocket",
  },
  {
    id: "full-stack",
    title: "Modern Web & UI Engineering",
    evidenceText:
      "Builds responsive, high-performance web applications using Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion for clean recruiter-ready UX.",
    proofBadge: "Evidence: Portfolio & Next.js Stack",
    icon: "code",
  },
  {
    id: "analytical-problem-solving",
    title: "Structured Analytics & Financial Modeling",
    evidenceText:
      "Applies data analytics formulas to solve real evaluation problems—computing annualized CAGR returns, ROE trends, and multi-metric company health scores.",
    proofBadge: "Evidence: Financial Metric Models",
    icon: "barchart",
  },
  {
    id: "continuous-growth",
    title: "Continuous Technical Growth",
    evidenceText:
      "Actively expands technical capabilities into LLM agent workflows, PyTorch deep learning, and cloud pipelines alongside formal Computer Science Engineering studies.",
    proofBadge: "Evidence: Verified Certifications & Coursework",
    icon: "sparkles",
  },
];

export default function WhyHireMe() {
  const getIcon = (iconType: StrengthCard["icon"]) => {
    switch (iconType) {
      case "brain":
        return <Brain className="text-purple-400" size={24} />;
      case "rocket":
        return <Rocket className="text-cyan-400" size={24} />;
      case "code":
        return <Code2 className="text-[#00E5FF]" size={24} />;
      case "barchart":
        return <BarChart3 className="text-blue-400" size={24} />;
      case "sparkles":
        return <Sparkles className="text-pink-400" size={24} />;
      default:
        return <CheckCircle2 className="text-cyan-400" size={24} />;
    }
  };

  return (
    <section id="why-hire" className="py-24 bg-transparent">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            <CheckCircle2 size={14} /> Recruiter Value Proposition
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Why Hire Ashutosh?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-gray-300">
            Core engineering strengths grounded strictly in completed software projects, data pipelines, and technical coursework.
          </p>
        </motion.div>

        {/* Strengths Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {strengths.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group flex flex-col justify-between rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-8 shadow-xl hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300"
            >
              <div>
                {/* Header Icon & Proof Badge */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  <span className="rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 text-[11px] font-medium text-cyan-300">
                    {item.proofBadge}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {item.title}
                </h3>

                {/* Evidence Explanation */}
                <p className="text-sm text-gray-300 leading-relaxed">
                  {item.evidenceText}
                </p>
              </div>

              {/* Verified Evidence Footer Indicator */}
              <div className="mt-6 border-t border-white/5 pt-4 flex items-center gap-2 text-xs font-semibold text-gray-400">
                <CheckCircle2 size={14} className="text-green-400" />
                <span>Supported by Project Codebase</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
