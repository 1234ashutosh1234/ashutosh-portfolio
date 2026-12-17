export type ProjectAIKey =
  | "invoiceChecker"
  | "careerPilot"
  | "devflow"
  | "dpiGovernance"
  | "iimbxHelpdesk"
  | "aivoa"
  | "n100"
  | "bluestock";

export const projectsAI: Record<
  ProjectAIKey,
  {
    title: string;
    image: string;
    description: string;
    demo: string;
    liveDemo?: string;
    github: string;
  }
> = {
  invoiceChecker: {
    title: "The Invoice That Almost Got Paid — Invoice Checker",
    image: "/images/projects/invoice-checker/01_clean_invoice.png",
    description:
      "AI-assisted invoice triage app using FastAPI, Google Gemini, Pydantic Decimal verification, SQLite duplicate detection, and human-in-the-loop review. Use synthetic sample invoices only.",
    demo: "https://council-invoice-checker.onrender.com",
    liveDemo: "https://council-invoice-checker.onrender.com",
    github: "https://github.com/1234ashutosh1234/invoice-checker",
  },

  careerPilot: {
    title: "CareerPilot AI — AI-Powered Career Copilot (In Development)",
    image: "/images/projects/careerpilot/preview.png",
    description:
      "In-development React/TypeScript + FastAPI career copilot implementing Argon2/cookie JWT auth, PDF/DOCX resume parsing, Groq/OpenAI + heuristic extraction, and PostgreSQL pgvector RAG retrieval. Public live demo not currently listed.",
    demo: "",
    github: "https://github.com/1234ashutosh1234/CareerPilot-AI",
  },

  devflow: {
    title: "DevFlow — Developer Collaboration & Automated GitHub Code Review",
    image: "/images/projects/devflow/dashboard.png",
    description:
      "Automated GitHub PR review platform with React 19, FastAPI, PostgreSQL, HMAC-SHA256 webhooks, unified diff parsing, inline PR comments, and CI integration/monitoring.",
    demo: "https://devflow-1-s18m.onrender.com",
    liveDemo: "https://devflow-1-s18m.onrender.com",
    github: "https://github.com/1234ashutosh1234/devflow",
  },

  dpiGovernance: {
    title: "DPI Governance AI",
    image: "/images/projects/dpi-governance-ai/showcase.png",
    description:
      "Civic decision-support platform with React 19, FastAPI, Scikit-learn TF-IDF/Naive Bayes NLP, GeoPandas & Leaflet GIS hotspot mapping, and multi-factor priority scoring.",
    demo: "https://dpi-governance-ai-1.onrender.com",
    liveDemo: "https://dpi-governance-ai-1.onrender.com",
    github: "https://github.com/1234ashutosh1234/dpi-governance-ai",
  },

  iimbxHelpdesk: {
    title: "IIMBx Course Helpdesk — Policy-Grounded AI Chatbot",
    image: "/images/projects/iimbx/preview.png",
    description:
      "Policy-grounded course helpdesk built with FastAPI, SQLite WAL, and Google Gemini featuring deterministic authority hierarchy, prompt-injection defense, caching, and factual fallback.",
    demo: "https://iimbx-course-helpdesk.onrender.com",
    liveDemo: "https://iimbx-course-helpdesk.onrender.com",
    github: "https://github.com/1234ashutosh1234/iimbx-course-helpdesk",
  },

  aivoa: {
    title: "AIVOA AI — Customer Complaint Management (Prototype)",
    image: "/images/projects/aivoa/01-dashboard.png",
    description:
      "Engineering prototype combining FastAPI, React, Redux Toolkit, an 8-node LangGraph workflow, Groq inference, and human-in-the-loop audit trails. Not FDA/GMP-certified; public live demo not currently listed.",
    demo: "",
    github:
      "https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management",
  },

  n100: {
    title: "N100 Financial Intelligence Platform",
    image: "/images/projects/n100/dashboard.png",
    description:
      "Nifty 100 analytics platform featuring ETL pipelines, financial ratios, valuation, peer comparison, FastAPI REST APIs, multi-page Streamlit UI, SQLite persistence, and PDF tear sheets.",
    demo: "",
    github:
      "https://github.com/1234ashutosh1234/N100-Financial-Intelligence-Platform",
  },

  bluestock: {
    title: "Bluestock MF Capstone",
    image: "/images/projects/bluestock/dashboard.png",
    description:
      "Mutual Fund Analytics Dashboard built during the Bluestock Fintech internship for historical NAV tracking, CAGR calculation, and scheme comparisons.",
    demo: "",
    github: "https://github.com/1234ashutosh1234/bluestock-mf-capstone",
  },
};
