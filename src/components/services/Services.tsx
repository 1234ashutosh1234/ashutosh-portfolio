"use client";

import { motion } from "framer-motion";
import {
  Brain,
  BarChart3,
  Globe,
  Wrench,
  CheckCircle2,
} from "lucide-react";

const buildCategories = [
  {
    icon: Brain,
    title: "AI Applications",
    description:
      "Intelligent decision-support platforms, NLP classification pipelines, local speech-to-text, and contextual AI assistants.",
    tag: "NLP • Speech • AI Systems",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description:
      "Quantitative analytics engines, benchmark screening platforms, and multi-factor scoring systems using Pandas and Plotly.",
    tag: "Financial • Scoring • EDA",
  },
  {
    icon: Globe,
    title: "Full-Stack Applications",
    description:
      "Responsive, high-performance web applications built with Next.js App Router, React 19, FastAPI, and PostgreSQL.",
    tag: "Next.js • FastAPI • PostgreSQL",
  },
  {
    icon: Wrench,
    title: "Developer / Automation Tools",
    description:
      "Webhook-driven platforms, automated pull request review engines, multi-file diff parsers, and CI/CD pipelines.",
    tag: "GitHub API • Webhooks • DevOps",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-transparent py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            <CheckCircle2 size={13} /> Engineering Capabilities
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            What I Build
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-gray-300">
            Four core software engineering domains I build across backend APIs, full-stack web apps, and grounded AI systems.
          </p>
        </motion.div>

        {/* 4 Compact Cards in 2x2 Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {buildCategories.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.07] flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    <Icon size={22} />
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5">
                  <span className="text-[11px] font-medium text-cyan-300/90">
                    {item.tag}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
