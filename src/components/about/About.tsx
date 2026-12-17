"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Layers, Award } from "lucide-react";

const statChips = [
  { label: "B.Tech CSE 2027", icon: GraduationCap, accent: "text-cyan-300" },
  { label: "Bluestock Intern", icon: Briefcase, accent: "text-emerald-300" },
  { label: "4 Production Apps", icon: Layers, accent: "text-blue-300" },
  { label: "Oracle & NPTEL Certified", icon: Award, accent: "text-purple-300" },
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
          Computer Science undergraduate at Bihar Engineering University focused on building production AI systems, asynchronous FastAPI &amp; PostgreSQL backends, and automated data analytics pipelines. Previously a Data Analyst Intern at Bluestock Fintech, shipping end-to-end Python, React, and machine learning applications.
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
