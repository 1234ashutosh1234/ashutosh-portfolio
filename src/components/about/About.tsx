"use client";

import { motion } from "framer-motion";
import { GraduationCap, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

const statChips = [
  { label: "B.Tech CSE 2027 • CGPA 7.32/10", icon: GraduationCap, accent: "text-cyan-300" },
  { label: "Cyber Security (90%) & Data Intern", icon: ShieldCheck, accent: "text-emerald-300" },
  { label: "Amazon ML • Google Ambassador", icon: Sparkles, accent: "text-indigo-300" },
  { label: "148+ Automated Pytest Checks", icon: CheckCircle2, accent: "text-purple-300" },
];

export default function About() {
  return (
    <motion.div
      id="about"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="mt-10 sm:mt-12 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6 backdrop-blur-md shadow-xl scroll-mt-24"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <p className="text-sm sm:text-base leading-relaxed text-gray-300 max-w-3xl">
          Final-year B.Tech CSE student (2027, CGPA: 7.32/10) at Katihar Engineering College, Bihar Engineering University, Amazon ML Summer School shortlistee, and Google Student Ambassador 2026. Completed internships in Cyber Security (90% score) and Data Analytics; shipped REST APIs with JWT auth, HMAC-SHA256 webhooks, RAG/agentic workflows, CI/CD, and 148+ automated pytest checks.
        </p>

        <div className="flex flex-wrap gap-2.5 lg:justify-end shrink-0">
          {statChips.map(({ label, icon: Icon, accent }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white"
            >
              <Icon size={14} className={accent} />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
