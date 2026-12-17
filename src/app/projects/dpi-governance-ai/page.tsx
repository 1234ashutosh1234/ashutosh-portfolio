"use client";

import ProjectHero from "@/components/projects/ProjectHero";
import TechnicalArchitecture from "@/components/projects/TechnicalArchitecture";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function DPIGovernanceProject() {
  const dpiData = projects.find((p) => p.id === "dpi-governance-ai");

  return (
    <main className="min-h-screen bg-[#0F172A] text-white">
      <ProjectHero
        title="DPI Governance AI"
        subtitle="AI-powered decision-support platform for Digital Public Infrastructure that transforms unstructured citizen infrastructure grievances into structured, actionable governance intelligence."
        image="/images/projects/dpi-governance-ai/showcase.png"
        github="https://github.com/1234ashutosh1234/dpi-governance-ai"
        demo="https://dpi-governance-ai-1.onrender.com"
        status="Live Demo"
        backendUrl="https://dpi-governance-ai.onrender.com"
        apiDocsUrl="https://dpi-governance-ai.onrender.com/docs"
      />

      {/* Overview */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-4xl font-bold">
          🚀 Project Overview
        </h2>
        <p className="text-lg leading-9 text-gray-300">
          DPI Governance AI is a full-stack decision-support platform engineered to
          help government administrators prioritize public infrastructure investments. It converts
          unstructured citizen reports (submitted via text or voice) into structured intelligence
          through multilingual NLP classification, speech transcription, GIS hotspot cluster detection,
          and a multi-factor priority scoring engine that balances citizen demand, population reach,
          and infrastructure gap severity.
        </p>
      </section>

      {/* Problem & Solution */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-amber-500/20 bg-amber-500/5 p-8">
            <h3 className="mb-4 text-2xl font-bold text-amber-400">
              ⚠️ The Problem
            </h3>
            <p className="text-base leading-relaxed text-gray-300">
              In public infrastructure administration, citizen grievances arrive via diverse
              channels (text, voice, local dialects) and remain largely unstructured. Governance
              teams struggle to aggregate thousands of disparate reports into data-driven development
              priorities, leading to resource misallocation and delayed civic interventions.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-8">
            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
              ✅ The Solution
            </h3>
            <p className="text-base leading-relaxed text-gray-300">
              DPI Governance AI builds an automated intelligence pipeline: transcribing spoken
              audio with local OpenAI Whisper, classifying text into five key sectors via TF-IDF
              and Naive Bayes, mapping geographic hotspots with GeoPandas and Leaflet, and computing
              objective priority scores (0–100) with policy recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Architecture */}
      {dpiData && (
        <section className="mx-auto max-w-7xl px-6 pb-20">
          <TechnicalArchitecture
            projectTitle={dpiData.title}
            nodes={dpiData.caseStudy.architectureNodes}
            summary={dpiData.caseStudy.architectureSummary}
          />
        </section>
      )}

      {/* Tech Stack */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">
          🛠 Tech Stack
        </h2>
        <div className="flex flex-wrap gap-4">
          {[
            "Python 3.12",
            "FastAPI",
            "SQLite",
            "SQLAlchemy",
            "Pydantic v2",
            "Scikit-Learn",
            "NLTK",
            "OpenAI Whisper",
            "FFmpeg",
            "GeoPandas",
            "Shapely",
            "React 19",
            "Vite",
            "Leaflet",
            "Recharts",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-cyan-500 bg-cyan-500/10 px-6 py-3 font-medium text-cyan-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">
          ⭐ Key Features
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            "Citizen Request Submission with Sector Tagging & District Mapping",
            "Multilingual NLP Categorization (Water, Roads, Healthcare, Education, Electricity)",
            "Local Voice Audio Transcription using OpenAI Whisper & FFmpeg",
            "Reverse Geocoding from Coordinates to Administrative District Boundaries",
            "Government Command Center Dashboard with Real-Time Civic Metrics",
            "Interactive GIS Hotspot Spatial Cluster Detection with Leaflet",
            "Multi-Factor Algorithmic Priority Scoring Engine (0–100 scale)",
            "Contextual Policy Recommendations with Budget Projections & Action Items",
          ].map((feature) => (
            <div
              key={feature}
              className="rounded-2xl border border-cyan-500/20 bg-white/5 p-6 text-gray-200"
            >
              ✅ {feature}
            </div>
          ))}
        </div>
      </section>

      {/* Showcase Image Gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">
          📊 Platform Showcase
        </h2>
        <p className="mb-8 text-lg text-gray-300">
          Consolidated view of the DPI Governance AI command center, decision-support
          engine, GIS hotspot analysis, priority projects, and citizen portal.
        </p>
        <div className="overflow-hidden rounded-3xl border border-cyan-500/20 shadow-2xl">
          <Image
            src="/images/projects/dpi-governance-ai/showcase.png"
            alt="DPI Governance AI Showcase"
            width={1600}
            height={900}
            className="w-full object-cover transition duration-700 hover:scale-105"
            priority
          />
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">
          💡 Technical Challenges
        </h2>
        <ul className="space-y-4 text-lg text-gray-300">
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <strong className="text-cyan-400">Multilingual & Noisy Text:</strong> Preprocessing citizen grievances with colloquial vernacular phrasing, typos, and mixed languages before TF-IDF vectorization.
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <strong className="text-cyan-400">Mathematical Normalization:</strong> Balancing widely differing numerical scales (such as census population numbers vs. category urgency levels) into a stable 0–100 priority score using bounded logarithmic functions.
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <strong className="text-cyan-400">Local Voice Transcription:</strong> Executing OpenAI Whisper locally with FFmpeg audio streaming without relying on costly external speech APIs.
          </li>
        </ul>
      </section>

      {/* Future Improvements */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="mb-8 text-4xl font-bold">
          🔮 Future Improvements
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            "Cloud containerization with Docker and deployment to AWS / GCP",
            "PostgreSQL & PostGIS migration for multi-region spatial database querying",
            "Automated PDF and Excel governance audit summary generation",
            "Continuous model evaluation and active learning retraining pipeline",
          ].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-purple-500/20 bg-purple-500/10 p-6 text-purple-200"
            >
              ⚡ {item}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
