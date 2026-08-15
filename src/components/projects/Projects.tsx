"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import CaseStudyModal from "./CaseStudyModal";
import { projects, ProjectData } from "@/data/projects";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section
      id="projects"
      className="bg-transparent py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 font-semibold text-sm">
            Engineering Showcase
          </p>

          <h2 className="mt-3 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-4xl md:text-5xl font-extrabold text-transparent">
            Featured Engineering Projects
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base md:text-lg leading-relaxed text-gray-300">
            Real-world software, AI platforms, and data analytics systems engineered using Python, Data Science pipelines, Next.js, and Full Stack technologies. Click <strong className="text-cyan-400">&quot;View Case Study&quot;</strong> for architectural breakdowns.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.id || index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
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

        {/* Case Study Modal */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
}