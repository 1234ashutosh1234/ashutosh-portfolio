"use client";

import ProjectHero from "@/components/projects/ProjectHero";
import TechnicalArchitecture from "@/components/projects/TechnicalArchitecture";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function DevFlowProject() {
  const devflowData = projects.find((p) => p.id === "devflow");

  return (
    <main className="min-h-screen bg-[#0F172A] text-white">
      <ProjectHero
        title="DevFlow — Developer Collaboration & Automated GitHub Code Review"
        subtitle="Automated GitHub Pull Request analysis that detects security, maintainability, and performance issues, persists structured findings in PostgreSQL, and publishes actionable inline comments directly to GitHub."
        image="/images/projects/devflow/dashboard.png"
        github="https://github.com/1234ashutosh1234/devflow"
        demo="https://devflow-1-s18m.onrender.com"
        status="Live Demo"
        backendUrl="https://devflow-11ku.onrender.com"
        apiDocsUrl="https://devflow-11ku.onrender.com/docs"
      />

      {/* Overview */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-8 text-4xl font-bold">
          🚀 Project Overview
        </h2>
        <p className="text-lg leading-9 text-gray-300">
          DevFlow is an end-to-end developer collaboration and code review platform
          built around real GitHub Pull Request workflows. When a commit is pushed to a
          Pull Request, GitHub notifies DevFlow via webhooks. DevFlow validates payload
          integrity with HMAC-SHA256, retrieves multi-file unified diffs, runs rule-based
          and AI-assisted code analysis, records structured review findings in PostgreSQL,
          and automatically publishes inline comments directly back to the GitHub PR.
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
              Manual code reviews can become a bottleneck in fast-moving engineering teams.
              Subtle security flaws, maintainability regressions, and formatting antipatterns
              can slip through manual inspections across complex multi-file pull requests,
              increasing technical debt and slowing release cycles.
            </p>
          </div>

          <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-8">
            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
              ✅ The Solution
            </h3>
            <p className="text-base leading-relaxed text-gray-300">
              DevFlow automates the initial feedback loop by listening to GitHub pull request
              events, parsing unified diffs, running security and quality rules, assigning
              severity and confidence metrics, calculating a 0–100 quality score, and publishing
              line-level review comments directly onto GitHub.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Architecture */}
      {devflowData && (
        <section className="mx-auto max-w-7xl px-6 pb-20">
          <TechnicalArchitecture
            projectTitle={devflowData.title}
            nodes={devflowData.caseStudy.architectureNodes}
            summary={devflowData.caseStudy.architectureSummary}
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
            "Python 3.13",
            "FastAPI",
            "PostgreSQL",
            "SQLAlchemy",
            "Alembic",
            "Pydantic",
            "JWT / Passlib",
            "Docker",
            "GitHub REST API",
            "GitHub Webhooks",
            "React 19",
            "Vite",
            "GitHub Actions CI",
            "Render",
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
            "Automated GitHub Webhook Ingestion & HMAC-SHA256 Signature Verification",
            "Unified Diff Parsing across Multi-File Pull Requests",
            "Automated Code Review Engine with Security & Quality Rules",
            "Direct GitHub Review Publication with Inline Line Comments",
            "PostgreSQL Persistence with SQLAlchemy ORM & Alembic Migrations",
            "0–100 Review Quality Scoring & Confidence Classification",
            "JWT-Secured REST API with OpenAPI / Swagger Documentation",
            "Production React Dashboard with Telemetry & Review History",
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

      {/* Dashboard & Preview Gallery */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">
          📊 Platform Screenshots
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-cyan-500/20 shadow-xl">
            <Image
              src="/images/projects/devflow/dashboard.png"
              alt="DevFlow Recruiter Dashboard"
              width={1200}
              height={700}
              className="w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-cyan-500/20 shadow-xl">
            <Image
              src="/images/projects/devflow/login.png"
              alt="DevFlow Authentication Screen"
              width={1200}
              height={700}
              className="w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="mb-8 text-4xl font-bold">
          💡 Technical Challenges
        </h2>
        <ul className="space-y-4 text-lg text-gray-300">
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <strong className="text-cyan-400">Diff Line Mapping:</strong> Accurately calculating git unified diff hunk headers to map review findings to valid changed line numbers on GitHub PRs.
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <strong className="text-cyan-400">Webhook Security & Idempotency:</strong> Implementing cryptographic HMAC-SHA256 signature verification and handling duplicate GitHub delivery events.
          </li>
          <li className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <strong className="text-cyan-400">Database Schema Migrations:</strong> Managing structured relational relationships between users, repositories, pull requests, reviews, and findings using Alembic.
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
            "Integrating LLM-backed context-aware reasoning for repository-wide code review",
            "Adding GitHub Checks API integration and commit status reporting",
            "Background asynchronous review worker queue using Redis / Celery",
            "Configurable repository review rules via custom .devflow.yml file",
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
