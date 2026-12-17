"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { BookOpen, CheckCircle2, FileCode2, TrendingUp } from "lucide-react";
import { ProjectData } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectData;
  onOpenCaseStudy: (project: ProjectData) => void;
}

const statusStyles: Record<string, string> = {
  "Live Demo": "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  "Prototype": "bg-purple-500/20 text-purple-300 border-purple-500/40",
  "Internship Capstone": "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
};

export default function ProjectCard({
  project,
  onOpenCaseStudy,
}: ProjectCardProps) {
  const {
    id,
    title,
    category,
    status,
    featuredLead,
    impactMetric,
    impactStatement,
    solution,
    keyFeatures,
    technologies,
    image,
    github,
    demo,
    liveDemo,
    apiDocsUrl,
  } = project;

  const demoUrl = liveDemo || demo;
  const valueProposition = impactStatement || solution;
  const highlights = keyFeatures ? keyFeatures.slice(0, 3) : [];
  const topTechnologies = technologies.slice(0, 5);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className={`group flex flex-col justify-between overflow-hidden rounded-3xl border bg-white/[0.03] backdrop-blur-md shadow-xl hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-indigo-500/10 h-full transition-all duration-300 ${
        featuredLead
          ? "border-cyan-400/35 ring-1 ring-indigo-500/25"
          : "border-white/[0.08] hover:border-indigo-400/35"
      }`}
    >
      <div>
        {/* Preview Media Slot — swap DevFlow screenshot/GIF asset via project.image */}
        <div
          onClick={() => onOpenCaseStudy(project)}
          data-preview-slot={id}
          className="relative h-56 w-full overflow-hidden cursor-pointer bg-[#0B1221]"
        >
          <Image
            src={image}
            alt={title}
            fill
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width:768px)100vw,50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/25 to-transparent" />

          {/* Category & Status Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#0F172A]/85 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md border border-cyan-500/30 shadow-md truncate">
              {featuredLead ? `Lead Project • ${category}` : category}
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

        {/* Content Body */}
        <div className="p-6 space-y-4">
          <h3
            onClick={() => onOpenCaseStudy(project)}
            className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300 cursor-pointer line-clamp-2"
          >
            {title}
          </h3>

          {/* Dedicated Impact / Metric Line */}
          <div className="flex items-start gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-200">
            <TrendingUp size={14} className="text-emerald-400 shrink-0 mt-0.5" />
            <span>
              <strong className="font-semibold text-emerald-300">Impact:</strong>{" "}
              {impactMetric}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed line-clamp-2">
            {valueProposition}
          </p>

          {highlights.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/5">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-snug">{highlight}</span>
                </div>
              ))}
            </div>
          )}

          {/* Top 4–5 Technologies Displayed in Full (No +N Overflow) */}
          <div className="pt-2 border-t border-white/5">
            <div className="flex flex-wrap gap-1.5">
              {topTechnologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-medium text-cyan-200 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-6 pt-4 border-t border-white/5">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15 hover:border-cyan-400"
          >
            <FaGithub size={13} />
            <span>GitHub</span>
          </a>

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
