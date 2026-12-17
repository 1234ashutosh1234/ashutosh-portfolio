"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  GraduationCap,
  Brain,
  Code2,
  Trophy,
} from "lucide-react";

const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    value: "B.Tech CSE (2027)",
  },
  {
    icon: Brain,
    title: "Internship",
    value: "Bluestock Fintech (2026)",
  },
  {
    icon: Code2,
    title: "Engineering Projects",
    value: "9 Verified Systems",
  },
  {
    icon: Trophy,
    title: "Certifications",
    value: "12+ Verified Credentials",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-transparent py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            Engineering Profile
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            About Ashutosh Raj
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-10 lg:grid-cols-12">

          {/* Left Side — 7 Cols */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Software Engineer & AI Developer based in{" "}
              <span className="text-cyan-400">Bihar, India</span>
            </h3>

            {/* Evidence-oriented 2 short paragraphs */}
            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-gray-300">
              <p>
                I build reliable backend services, full-stack web applications, and grounded AI/data workflows. My engineering work spans Python and FastAPI APIs, PostgreSQL/SQLite persistence, deterministic validation and financial calculation pipelines, and responsive React/Next.js/TypeScript interfaces.
              </p>

              <p>
                Having completed a Data Analyst Internship at Bluestock Fintech (May–July 2026), I am targeting Software Engineer / SDE Internships and entry-level roles in India—with strong interest across Backend, Full-Stack, AI/ML Engineering, and Data Analytics.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition duration-300 hover:border-cyan-400/40 hover:bg-white/[0.07]"
                >
                  <card.icon
                    size={26}
                    className="text-cyan-400"
                  />

                  <h4 className="mt-3 text-base font-semibold text-white">
                    {card.title}
                  </h4>

                  <p className="mt-1 text-xs text-gray-400">
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side — 5 Cols Quick Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl"
          >
            <h3 className="mb-6 text-xl font-bold text-white border-b border-white/10 pb-4">
              Quick Candidate Profile
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">Candidate</span>
                <span className="font-semibold text-white">Ashutosh Raj</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">Degree</span>
                <span className="font-semibold text-cyan-300">B.Tech CSE</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">University</span>
                <span className="font-semibold text-white text-right">Bihar Engineering University</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">Expected Graduation</span>
                <span className="font-semibold text-white">2027</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">Location</span>
                <span className="font-semibold text-white">Bihar, India</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">Primary Target</span>
                <span className="font-semibold text-cyan-400 text-right">SDE / SWE Intern (India)</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-gray-400">Also Open To</span>
                <span className="font-semibold text-white text-right">Full-Stack • Backend • AI/ML • Data</span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-gray-400">Availability</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Internships & Entry-Level
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Verified Metric Badges */}
        <div className="mt-16 grid gap-4 grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-cyan-400">
              <CountUp end={9} duration={2} />
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-300 font-medium">
              Verified Portfolio Projects
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-cyan-400">
              <CountUp end={4} duration={2} />
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-300 font-medium">
              Live Deployed Web Demos
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-cyan-400">
              <CountUp end={12} duration={2} />+
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-300 font-medium">
              Verified Certifications
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl">
            <h4 className="text-3xl sm:text-4xl font-extrabold text-cyan-400">
              <CountUp end={11} duration={2} />
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-300 font-medium">
              Public GitHub Repositories
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
