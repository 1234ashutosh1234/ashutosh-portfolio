"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Award,
  Code2,
  BookOpen,
} from "lucide-react";
import { experiences, ExperienceItem } from "@/data/experience";

const typeBadgeStyles: Record<ExperienceItem["type"], string> = {
  Internship: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  "Independent Projects": "border-cyan-500/40 bg-cyan-500/15 text-cyan-300",
  "Job Simulation": "border-purple-500/40 bg-purple-500/15 text-purple-300",
  "Learning Program": "border-blue-500/40 bg-blue-500/15 text-blue-300",
};

const typeIcons: Record<ExperienceItem["type"], typeof Briefcase> = {
  Internship: Briefcase,
  "Independent Projects": Code2,
  "Job Simulation": Award,
  "Learning Program": BookOpen,
};

export default function Experience() {
  return (
    <section id="experience" className="bg-transparent py-24">
      <div className="mx-auto max-w-6xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[8px] text-cyan-400">
            Journey
          </p>

          <h2 className="mt-3 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-5xl font-bold text-transparent">
            Experience
          </h2>
        </motion.div>

        <div className="relative border-l-2 border-cyan-500/30 pl-8">

          {experiences.map((item, index) => {
            const Icon = typeIcons[item.type];
            return (
              <motion.div
                key={item.title + item.company}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="relative mb-12"
              >
                <div className="absolute -left-[46px] flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-[#0F172A]">
                  <Icon size={20} />
                </div>

                <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-8 backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${typeBadgeStyles[item.type]}`}
                    >
                      {item.type}
                    </span>
                  </div>

                  <p className="mt-2 text-cyan-400 font-medium">
                    {item.company}
                  </p>

                  <p className="mt-1 text-sm text-gray-400">
                    {item.year} • {item.location}
                  </p>

                  <p className="mt-5 leading-8 text-gray-300 whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
