"use client";

import { ProjectAIKey } from "@/data/projectsAI";

interface Props {
  onSelect: (project: ProjectAIKey) => void;
}

export default function ProjectSelector({ onSelect }: Props) {
  const items: { key: ProjectAIKey; title: string; subtitle: string }[] = [
    {
      key: "invoiceChecker",
      title: "The Invoice That Almost Got Paid",
      subtitle: "AI invoice extraction, Decimal verification & duplicate detection.",
    },
    {
      key: "careerPilot",
      title: "CareerPilot AI (In Development)",
      subtitle: "React + FastAPI career copilot with pgvector resume RAG.",
    },
    {
      key: "devflow",
      title: "DevFlow Code Review Platform",
      subtitle: "Automated GitHub PR review, diff parsing & inline comments.",
    },
    {
      key: "dpiGovernance",
      title: "DPI Governance AI",
      subtitle: "NLP classification, Leaflet GIS hotspots & priority scoring.",
    },
    {
      key: "iimbxHelpdesk",
      title: "IIMBx Course Helpdesk",
      subtitle: "Policy-grounded Gemini chatbot with SQLite WAL caching.",
    },
    {
      key: "aivoa",
      title: "AIVOA AI (Prototype)",
      subtitle: "LangGraph + Groq multi-agent complaint triage prototype.",
    },
  ];

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-[#111827] p-5">
      <h2 className="mb-4 text-lg font-bold text-white">
        🚀 Featured Projects
      </h2>

      <div className="space-y-3">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onSelect(item.key)}
            className="w-full rounded-xl border border-cyan-500/20 bg-white/5 p-4 text-left transition hover:bg-cyan-500/10"
          >
            <h3 className="font-semibold text-white">{item.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{item.subtitle}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
