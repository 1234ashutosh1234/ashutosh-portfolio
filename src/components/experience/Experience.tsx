"use client";

import { motion } from "framer-motion";
import { Briefcase, Award, CheckCircle2 } from "lucide-react";
import { experiences, ExperienceItem } from "@/data/experience";

const typeBadgeStyles: Record<ExperienceItem["type"], string> = {
  Internship: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  "Job Simulation": "border-purple-500/40 bg-purple-500/15 text-purple-300",
};

const typeIcons: Record<ExperienceItem["type"], typeof Briefcase> = {
  Internship: Briefcase,
  "Job Simulation": Award,
};

export default function Experience() {
  return (
    <section id="experience" className="bg-transparent py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            Career Timeline
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Experience
          </h2>
        </motion.div>

        <div className="relative border-l-2 border-cyan-500/30 pl-8 space-y-8">
          {experiences.map((item, index) => {
            const Icon = typeIcons[item.type];
            const isCompact = item.type === "Job Simulation";

            return (
              <motion.div
                key={item.title + item.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.12 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute -left-[46px] flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-[#0F172A] shadow-md shadow-cyan-500/20">
                  <Icon size={19} />
                </div>

                <div
                  className={`rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-md shadow-xl transition-colors duration-300 hover:border-indigo-400/30 ${
                    isCompact ? "p-6" : "p-7 sm:p-8"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-cyan-400 font-semibold text-sm sm:text-base">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs sm:text-sm text-gray-400 font-medium">
                        {item.year} • {item.location}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${typeBadgeStyles[item.type]}`}
                      >
                        {item.type}
                      </span>
                    </div>
                  </div>

                  {item.bullets && item.bullets.length > 0 && (
                    <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-gray-200">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className="text-emerald-400 shrink-0 mt-1"
                          />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-gray-300">
                      {item.description}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
