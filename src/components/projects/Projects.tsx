"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import CaseStudyModal from "./CaseStudyModal";
import { projects, ProjectData } from "@/data/projects";

const filterOptions = [
  "All",
  "AI / ML",
  "Full Stack",
  "Backend / API",
  "Developer Tools",
  "Data Analytics",
  "Document Intelligence",
  "Civic Tech",
];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === "All") return true;
    return project.categoryTags?.includes(selectedFilter);
  });

  return (
    <section
      id="projects"
      className="bg-transparent py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
            Engineering Portfolio
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Featured Engineering Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-gray-300">
            Real software systems, developer tooling, and quantitative data platforms built with Python, FastAPI, React 19, and Next.js. Click <strong className="text-cyan-300">&quot;View Architecture Case Study&quot;</strong> for deep-dive diagrams and technical findings.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                selectedFilter === filter
                  ? "bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 text-white shadow-lg shadow-cyan-500/20 scale-105"
                  : "border border-white/10 bg-white/5 text-gray-300 hover:bg-white/10 hover:border-cyan-400/40"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id || index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="h-full"
            >
              <ProjectCard
                project={project}
                onOpenCaseStudy={(proj) => setSelectedProject(proj)}
              />
            </motion.div>
          ))}
        </div>

        {/* Case Study Modal (Deploys architecture diagrams & full details) */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
}
