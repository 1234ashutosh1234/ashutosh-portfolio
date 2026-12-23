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
  devflow: {
    title: "DevFlow – AI-Assisted Code Review & Collaboration Platform",
    image: "/images/projects/devflow/dashboard.png",
    description:
      "Full-stack app (React, Vite, FastAPI, SQLAlchemy, PostgreSQL) with JWT auth, Swagger REST APIs, HMAC-SHA256 webhook verification, rule-based PR checks (security, performance), Docker, GitHub Actions CI, and Render deployment.",
    demo: "https://devflow-1-s18m.onrender.com",
    liveDemo: "https://devflow-1-s18m.onrender.com",
    github: "https://github.com/1234ashutosh1234/devflow",
  },

  aivoa: {
    title: "PharmaGuard / AIVOA – AI Customer Complaint Management",
    image: "/images/projects/aivoa/01-dashboard.png",
    description:
      "Engineered an 8-node LangGraph workflow (React, Redux Toolkit, FastAPI, Groq API, PostgreSQL) with Groq structured outputs, human-in-the-loop review, PostgreSQL audit trail, and 23 pytest API tests. Engineering prototype only.",
    demo: "",
    github:
      "https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management",
  },

  dpiGovernance: {
    title: "DPI Governance AI – NLP & Decision Support Platform",
    image: "/images/projects/dpi-governance-ai/showcase.png",
    description:
      "Built TF-IDF + Naive Bayes grievance classification (React, FastAPI, scikit-learn, SQLite, Leaflet), multi-factor priority scoring, district analytics, and Leaflet hotspot maps on Render.",
    demo: "https://dpi-governance-ai-1.onrender.com",
    liveDemo: "https://dpi-governance-ai-1.onrender.com",
    github: "https://github.com/1234ashutosh1234/dpi-governance-ai",
  },

  careerPilot: {
    title: "CareerPilot AI – Full-Stack RAG & Document Intelligence",
    image: "/images/projects/careerpilot/preview.png",
    description:
      "Developed PDF/DOCX parsing, section-aware chunking, pgvector semantic retrieval (Sentence Transformers, PostgreSQL, FastAPI, React), grounded fallbacks, Alembic migrations, and tests.",
    demo: "",
    github: "https://github.com/1234ashutosh1234/CareerPilot-AI",
  },

  iimbxHelpdesk: {
    title: "IIMBx Course Helpdesk – AI Safety & Reliability Suite",
    image: "/images/projects/iimbx/preview.png",
    description:
      "Hardened an AI helpdesk backend (Python, Pytest, REST APIs, Render) with 148 pytest checks covering validation, caching, idempotency, prompt-injection defense, and error handling.",
    demo: "https://iimbx-course-helpdesk.onrender.com",
    liveDemo: "https://iimbx-course-helpdesk.onrender.com",
    github: "https://github.com/1234ashutosh1234/iimbx-course-helpdesk",
  },

  invoiceChecker: {
    title: "Invoice Checker – Structured LLM Extraction & Validation API",
    image: "/images/projects/invoice-checker/01_clean_invoice.png",
    description:
      "Automated invoice JSON extraction via Gemini API (Python, FastAPI, Pydantic, Pytest, Render) with MIME-type/binary signature checks, Pydantic schemas, and 26 offline pytest tests. Use synthetic sample invoices only.",
    demo: "https://council-invoice-checker.onrender.com",
    liveDemo: "https://council-invoice-checker.onrender.com",
    github: "https://github.com/1234ashutosh1234/invoice-checker",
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
      "Mutual Fund Analytics Dashboard built during the Bluestock Fintech internship for historical NAV cleaning, CAGR calculation, and scheme comparisons.",
    demo: "",
    github: "https://github.com/1234ashutosh1234/bluestock-mf-capstone",
  },
};
