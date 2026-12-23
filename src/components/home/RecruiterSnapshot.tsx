"use client";

import { motion } from "framer-motion";
import { GraduationCap, BrainCircuit, Code2, CheckCircle2 } from "lucide-react";

export default function RecruiterSnapshot() {
  const snapshotItems = [
    {
      icon: GraduationCap,
      label: "Education & CGPA",
      primary: "B.Tech CSE (2027) • 7.32",
      secondary: "KEC, Bihar Engineering Univ.",
      color: "text-blue-400",
      border: "border-blue-500/20",
      bg: "bg-blue-500/10",
    },
    {
      icon: BrainCircuit,
      label: "Target Role",
      primary: "Associate SWE / Intern",
      secondary: "Python • FastAPI • AI & Security",
      color: "text-purple-400",
      border: "border-purple-500/20",
      bg: "bg-purple-500/10",
    },
    {
      icon: Code2,
      label: "Verified Stack",
      primary: "React • Next.js • FastAPI",
      secondary: "PostgreSQL • pgvector • Pytest",
      color: "text-cyan-400",
      border: "border-cyan-500/20",
      bg: "bg-cyan-500/10",
    },
    {
      icon: CheckCircle2,
      label: "Internships & Honors",
      primary: "Cyber Security & Data",
      secondary: "90% Score • Google Ambassador",
      color: "text-emerald-400",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/10",
      isLive: true,
    },
  ];

  return (
    <section className="relative z-20 -mt-6 sm:-mt-8 md:-mt-10 px-4 sm:px-6 mb-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl border border-white/10 bg-[#0F172A]/80 p-4 sm:p-5 backdrop-blur-xl shadow-2xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {snapshotItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/5 bg-white/[0.03] p-3.5 sm:p-4 hover:border-cyan-500/30 hover:bg-white/[0.05] transition-all"
                >
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.border} border`}>
                    <Icon className={item.color} size={20} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                        {item.label}
                      </span>
                      {item.isLive && (
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-bold text-white truncate">
                      {item.primary}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {item.secondary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
