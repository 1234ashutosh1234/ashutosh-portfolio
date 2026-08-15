"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { BookOpen, Code2, AlertCircle, CheckCircle, TrendingUp } from "lucide-react";
import { ProjectData } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (project: ProjectData) => void;
}

export default function ProjectCard({
  project,
  onOpenCaseStudy,
}: ProjectCardProps) {
  const {
    title,
    problem,
    solution,
    impactMetrics,
    impactStatement,
    keyFeatures,
    technologies,
    myContribution,
    technicalHighlights,
    image,
    github,
    demo,
  } = project;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl shadow-xl hover:border-cyan-400/50 hover:shadow-2xl hover:shadow-cyan-500/20 h-full"
    >
      <div>
        {/* 1. Project Image */}
        <div className="relative h-64 w-full overflow-hidden cursor-pointer">
          <Image
            src={image}
            alt={title}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width:768px)100vw,(max-width:1200px)50vw,33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between">
            <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 backdrop-blur-md border border-cyan-500/30">
              Engineering Project
            </span>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-7 space-y-6">
          {/* 2. Project Name */}
          <h3 className="text-2xl font-extrabold text-white transition group-hover:text-cyan-400">
            {title}
          </h3>

          {/* 3. Impact & Scope Metrics */}
          {impactMetrics && impactMetrics.length > 0 && (
            <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-green-400 uppercase tracking-wider mb-2">
                <TrendingUp size={14} /> Project Scope & Verifiable Impact
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {impactMetrics.map((metric, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-green-500/20 px-2.5 py-1 text-xs font-semibold text-green-300 border border-green-500/30"
                  >
                    ✓ {metric}
                  </span>
                ))}
              </div>
              <p className="text-xs text-green-200/90 leading-relaxed font-medium">
                {impactStatement}
              </p>
            </div>
          )}

          {/* 4. Problem Statement */}
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              <AlertCircle size={14} /> Problem Statement
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {problem}
            </p>
          </div>

          {/* 5. Solution / What I Built */}
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 uppercase tracking-wider mb-1">
              <CheckCircle size={14} /> Solution Built
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {solution}
            </p>
          </div>

          {/* 6. Key Features */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Key Features
            </h4>
            <ul className="space-y-1.5 text-sm text-gray-300">
              {keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-cyan-400 font-bold">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7. My Contribution */}
          <div className="border-t border-white/10 pt-4">
            <h4 className="flex items-center gap-1.5 text-xs font-bold text-purple-400 uppercase tracking-wider mb-1.5">
              <Code2 size={14} /> My Engineering Contribution
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed">
              {myContribution}
            </p>
          </div>

          {/* 8. Technical Highlights */}
          {technicalHighlights && technicalHighlights.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Technical Highlights
              </h4>
              <ul className="space-y-1 text-xs text-gray-400">
                {technicalHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400">⚡</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 9. Tech Stack Badges */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 border border-cyan-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Action Buttons */}
      <div className="p-7 pt-0 mt-4 border-t border-white/10 pt-6">
        <div className="flex flex-wrap gap-3">
          {/* GitHub */}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:scale-105 shadow-md"
          >
            <FaGithub size={14} /> GitHub
          </a>

          {/* Live Demo */}
          {demo && demo !== "/" && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-green-500/50 bg-green-500/10 px-4 py-2.5 text-xs font-semibold text-green-400 transition hover:bg-green-500/20"
            >
              <FaExternalLinkAlt size={12} /> Live Demo
            </a>
          )}

          {/* View Case Study / Details Button */}
          <button
            onClick={() => onOpenCaseStudy(project)}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/50 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20 hover:border-cyan-400"
          >
            <BookOpen size={14} /> View Case Study
          </button>
        </div>
      </div>
    </motion.div>
  );
}