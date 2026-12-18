"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowLeft, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { COLD_START_NOTE, isFreeTierColdStartUrl } from "@/lib/demoHost";

interface ProjectHeroProps {
  title: string;
  subtitle: string;
  image: string;
  github: string;
  demo: string;
  status?: string;
  backendUrl?: string;
  apiDocsUrl?: string;
  safetyNote?: string;
}

export default function ProjectHero({
  title,
  subtitle,
  image,
  github,
  demo,
  status,
  backendUrl,
  apiDocsUrl,
  safetyNote,
}: ProjectHeroProps) {
  const hasDemo = Boolean(demo && demo !== "#" && demo !== "/");
  const hasColdStart = hasDemo && isFreeTierColdStartUrl(demo);
  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-20">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#2563eb20,transparent_40%),radial-gradient(circle_at_bottom_left,#06b6d420,transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-white transition"
        >
          <FaArrowLeft size={18} />
          Back to Portfolio
        </Link>

        <div className="mt-10 grid gap-14 lg:grid-cols-2 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            {status && (
              <span className="mb-4 inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {status}
              </span>
            )}

            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              {title}
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              {subtitle}
            </p>

            {safetyNote && (
              <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                {safetyNote}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 px-7 py-4 font-semibold text-white"
              >
                <FaGithub size={20} />
                View Source
              </a>

              {hasDemo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={hasColdStart ? COLD_START_NOTE : undefined}
                  className="flex items-center gap-3 rounded-full border border-cyan-500 px-7 py-4 font-semibold text-white hover:bg-cyan-500/10 transition"
                >
                  <FaExternalLinkAlt size={18} />
                  Live Demo
                </a>
              )}

              {backendUrl && (
                <a
                  href={backendUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 font-semibold text-gray-200 hover:bg-white/10 transition"
                >
                  Backend API
                </a>
              )}

              {apiDocsUrl && (
                <a
                  href={apiDocsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full border border-indigo-400/40 px-6 py-4 font-semibold text-indigo-300 hover:bg-indigo-500/10 transition"
                >
                  API Docs
                </a>
              )}


            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="overflow-hidden rounded-3xl border border-cyan-500/20 shadow-[0_0_60px_rgba(6,182,212,.25)]"
          >

            <Image
              src={image}
              alt={title}
              width={1600}
              height={900}
              className="w-full object-cover"
              preload
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
}