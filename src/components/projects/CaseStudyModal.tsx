"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, Trophy, Sparkles, TrendingUp, FileCode2, Server, ShieldAlert } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { ProjectData } from "@/data/projects";
import { COLD_START_NOTE, isFreeTierColdStartUrl } from "@/lib/demoHost";
import TechnicalArchitecture from "./TechnicalArchitecture";

interface CaseStudyModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null;

  const { caseStudy, impactMetrics, impactStatement } = project;
  const demoUrl = project.liveDemo || project.demo;
  const hasColdStart = isFreeTierColdStartUrl(demoUrl);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-cyan-500/30 bg-[#0F172A] p-6 text-white shadow-2xl md:p-10 scrollbar-thin scrollbar-thumb-cyan-500/30"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-6 top-6 rounded-full border border-white/10 bg-white/5 p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                <Sparkles size={14} /> Case Study & Technical Architecture
              </span>
              {project.status && (
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white uppercase tracking-wider">
                  {project.status}
                </span>
              )}
            </div>
            <h2 className="text-3xl font-extrabold md:text-4xl bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {project.title}
            </h2>
            <p className="mt-3 text-lg text-gray-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {project.safetyNote && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
              <ShieldAlert size={18} className="text-amber-400 shrink-0 mt-0.5" />
              <span>{project.safetyNote}</span>
            </div>
          )}

          {/* Verifiable Impact Banner */}
          {impactMetrics && impactMetrics.length > 0 && (
            <div className="mb-8 rounded-2xl border border-green-500/30 bg-green-500/10 p-5">
              <h4 className="flex items-center gap-2 text-sm font-bold text-green-400 uppercase tracking-wider mb-3">
                <TrendingUp size={16} /> Verifiable Engineering Impact & Scope
              </h4>
              <div className="flex flex-wrap gap-2.5 mb-3">
                {impactMetrics.map((metric, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-green-500/20 px-3.5 py-1.5 text-xs font-semibold text-green-300 border border-green-500/30"
                  >
                    ✓ {metric}
                  </span>
                ))}
              </div>
              <p className="text-sm text-green-200/90 leading-relaxed">
                {impactStatement}
              </p>
            </div>
          )}

          {/* Featured Image */}
          <div className="relative mb-10 h-64 md:h-96 w-full overflow-hidden rounded-2xl border border-cyan-500/20 shadow-xl">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Quick Action Links */}
          <div className="mb-10 flex flex-wrap gap-4 border-b border-white/10 pb-8">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 font-semibold text-white transition hover:scale-105"
            >
              <FaGithub size={18} /> View Source Code
            </a>
            {demoUrl && demoUrl !== "/" && demoUrl !== "#" && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={hasColdStart ? COLD_START_NOTE : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-green-500 bg-green-500/10 px-6 py-3 font-semibold text-green-400 transition hover:bg-green-500/20"
              >
                <ExternalLink size={18} /> Live Demo
              </a>
            )}
            {project.backendUrl && (
              <a
                href={project.backendUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-6 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
              >
                <Server size={18} /> Backend API
              </a>
            )}
            {project.apiDocsUrl && (
              <a
                href={project.apiDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-6 py-3 font-semibold text-indigo-300 transition hover:bg-indigo-500/20"
              >
                <FileCode2 size={18} /> API Docs (Swagger)
              </a>
            )}
          </div>

          {/* Case Study Sections */}
          <div className="space-y-10">
            {/* 1. Problem Statement */}
            <div>
              <h3 className="flex items-center gap-3 text-2xl font-bold text-cyan-300 mb-3">
                <AlertTriangle size={22} className="text-amber-400" />
                Problem Statement
              </h3>
              <p className="text-gray-300 leading-relaxed text-base bg-white/5 p-5 rounded-2xl border border-white/10">
                {caseStudy.problem}
              </p>
            </div>

            {/* 2. Technical Architecture Diagram & Flow */}
            {caseStudy.architectureNodes && caseStudy.architectureNodes.length > 0 && (
              <div>
                <TechnicalArchitecture
                  projectTitle={project.title}
                  nodes={caseStudy.architectureNodes}
                  summary={caseStudy.architectureSummary}
                />
              </div>
            )}

            {/* 3. Technology Stack */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-300 mb-3">
                Technology Stack & Frameworks
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {caseStudy.technologyStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* 4. Implementation */}
            <div>
              <h3 className="flex items-center gap-3 text-2xl font-bold text-cyan-300 mb-3">
                <CheckCircle2 size={22} className="text-blue-400" />
                Engineering Implementation
              </h3>
              <ul className="space-y-3">
                {caseStudy.implementation.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/5 p-4 text-gray-300"
                  >
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 5 & 6. Challenges & Solution */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
                <h4 className="flex items-center gap-2 text-xl font-bold text-amber-400 mb-3">
                  <AlertTriangle size={20} /> Key Engineering Challenges
                </h4>
                <ul className="space-y-2 text-gray-300 text-sm">
                  {caseStudy.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6">
                <h4 className="flex items-center gap-2 text-xl font-bold text-green-400 mb-3">
                  <Lightbulb size={20} /> Implemented Solution
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>

            {/* 7. Results (Only rendered when available) */}
            {caseStudy.results && caseStudy.results.length > 0 && (
              <div>
                <h3 className="flex items-center gap-3 text-2xl font-bold text-green-400 mb-3">
                  <Trophy size={22} /> Delivered Results & Outcomes
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {caseStudy.results.map((res, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-green-200"
                    >
                      <CheckCircle2 size={18} className="text-green-400 shrink-0" />
                      <span className="text-sm font-medium">{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. Future Improvements */}
            <div>
              <h3 className="text-2xl font-bold text-cyan-300 mb-3">
                Future Engineering Enhancements
              </h3>
              <ul className="space-y-2 text-gray-300">
                {caseStudy.futureImprovements.map((imp, idx) => (
                  <li key={idx} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-3.5 text-sm">
                    <span className="text-cyan-400 font-bold">🚀</span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="mt-10 border-t border-white/10 pt-6 text-center">
            <button
              onClick={onClose}
              className="rounded-full bg-white/10 px-8 py-3 font-semibold text-white transition hover:bg-white/20"
            >
              Close Case Study
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
