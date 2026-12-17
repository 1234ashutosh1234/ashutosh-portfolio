"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { BookOpen, CheckCircle2, FileCode2, ShieldAlert } from "lucide-react";
import { ProjectData } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (project: ProjectData) => void;
}

const statusStyles: Record<string, string> = {
  "Live Demo": "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  "In Development": "bg-amber-500/20 text-amber-300 border-amber-500/40",
  "Prototype": "bg-purple-500/20 text-purple-300 border-purple-500/40",
  "Internship Capstone": "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
};

export default function ProjectCard({
  project,
  onOpenCaseStudy,
}: ProjectCardProps) {
  const {
    title,
    category,
    status,
    impactStatement,
    solution,
    keyFeatures,
    technologies,
    image,
    github,
    demo,
    liveDemo,
    apiDocsUrl,
    safetyNote,
  } = project;

  const demoUrl = liveDemo || demo;

  // Use impactStatement or first sentence of solution as one-line value proposition
  const valueProposition = impactStatement || solution;
  // Pick top 3 key features for 10-second scan
  const highlights = keyFeatures ? keyFeatures.slice(0, 3) : [];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl hover:border-cyan-400/40 hover:bg-white/[0.07] hover:shadow-2xl hover:shadow-cyan-500/10 h-full transition-all duration-300"
    >
      <div>
        {/* 1. Project Image with Category Badge */}
        <div
          onClick={() => onOpenCaseStudy(project)}
          className="relative h-52 w-full overflow-hidden cursor-pointer"
        >
          <Image
            src={image}
            alt={title}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width:768px)100vw,(max-width:1200px)50vw,33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/30 to-transparent" />

          {/* Category Badge */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md border border-cyan-500/30 shadow-md truncate">
              {category || "Engineering Project"}
            </span>
            {status && (
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-md border shadow-md ${
                  statusStyles[status] || "bg-white/10 text-gray-200 border-white/20"
                }`}
              >
                {status}
              </span>
            )}
          </div>
        </div>

        {/* 2. Content Body */}
        <div className="p-6 space-y-4">
          {/* Project Title */}
          <h3
            onClick={() => onOpenCaseStudy(project)}
            className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300 cursor-pointer line-clamp-2"
          >
            {title}
          </h3>

          {/* One-line Value Proposition */}
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-2">
            {valueProposition}
          </p>

          {/* 3-4 Key Highlights */}
          {highlights.length > 0 && (
            <div className="space-y-2 pt-1 border-t border-white/5">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{highlight}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="pt-2 border-t border-white/5">
            <div className="flex flex-wrap gap-1.5">
              {technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-medium text-cyan-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 5 && (
                <span className="rounded-lg bg-white/5 px-2 py-1 text-[11px] font-medium text-gray-400 border border-white/10">
                  +{technologies.length - 5}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Action Buttons */}
      <div className="p-6 pt-4 border-t border-white/5 space-y-2.5">
        {safetyNote && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200/90 leading-snug">
            <ShieldAlert size={13} className="text-amber-400 shrink-0 mt-0.5" />
            <span>{safetyNote}</span>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* GitHub Link */}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15 hover:border-cyan-400"
          >
            <FaGithub size={13} />
            <span>GitHub</span>
          </a>

          {/* Live Demo Link (only if non-empty and not root) */}
          {demoUrl && demoUrl !== "/" && demoUrl !== "#" && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              <FaExternalLinkAlt size={10} />
              <span>Live Demo</span>
            </a>
          )}

          {/* API Docs Link (when available) */}
          {apiDocsUrl && (
            <a
              href={apiDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
            >
              <FileCode2 size={12} />
              <span>API Docs</span>
            </a>
          )}

          {/* View Case Study Modal Trigger */}
          <button
            onClick={() => onOpenCaseStudy(project)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110 shadow-md cursor-pointer"
          >
            <BookOpen size={13} />
            <span>View Architecture Case Study</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
