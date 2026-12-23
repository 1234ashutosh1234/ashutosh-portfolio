import { ProjectAIKey } from "./projectsAI";

export interface KnowledgeItem {
  keywords: string[];
  answer?: string;
  card?: "resume" | "github" | "linkedin" | "contact" | "certificates";
  project?: ProjectAIKey;
}

export const knowledge: Record<string, KnowledgeItem> = {
  latestProjects: {
    keywords: [
      "latest projects",
      "recent projects",
      "new projects",
      "explore projects",
      "what are your projects",
      "show projects",
      "all projects",
    ],
    answer: `Ashutosh's Latest Engineering Projects:

1. DevFlow – AI-Assisted Code Review & Collaboration Platform — Live Demo
   • Tech: React, Vite, FastAPI, SQLAlchemy, PostgreSQL, GitHub API, Webhooks, GitHub Actions CI, Docker
   • Built full-stack app with JWT auth, Swagger REST APIs, HMAC-SHA256 webhook verification, rule-based PR checks (security, performance), Docker, GitHub Actions CI, and Render deployment.
   • Live Frontend: https://devflow-1-s18m.onrender.com | API Docs: https://devflow-11ku.onrender.com/docs
   • GitHub: https://github.com/1234ashutosh1234/devflow

2. PharmaGuard / AIVOA – AI Customer Complaint Management — Prototype
   • Tech: React, Redux Toolkit, FastAPI, LangGraph, Groq API, PostgreSQL, Pytest
   • Engineered an 8-node LangGraph workflow with Groq structured outputs, human-in-the-loop review, PostgreSQL audit trail, and 23 pytest API tests.
   • GitHub: https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management

3. DPI Governance AI – NLP & Decision Support Platform — Live Demo
   • Tech: React, FastAPI, scikit-learn, TF-IDF, Naive Bayes, SQLite, Leaflet
   • Built TF-IDF + Naive Bayes grievance classification, multi-factor priority scoring, district analytics, and Leaflet hotspot maps on Render.
   • Live Frontend: https://dpi-governance-ai-1.onrender.com
   • GitHub: https://github.com/1234ashutosh1234/dpi-governance-ai

4. CareerPilot AI – Full-Stack RAG & Document Intelligence — In Development
   • Tech: React, Python, FastAPI, PostgreSQL, pgvector, Sentence Transformers, Alembic, LLM APIs
   • Developed PDF/DOCX parsing, section-aware chunking, pgvector semantic retrieval, grounded fallbacks, Alembic migrations, and tests.
   • GitHub: https://github.com/1234ashutosh1234/CareerPilot-AI

5. IIMBx Course Helpdesk – AI Safety & Reliability Suite — Live Demo
   • Tech: Python, Pytest, REST APIs, Render
   • Hardened an AI helpdesk backend with 148 pytest checks covering validation, caching, idempotency, prompt-injection defense, and error handling.
   • Live Demo: https://iimbx-course-helpdesk.onrender.com
   • GitHub: https://github.com/1234ashutosh1234/iimbx-course-helpdesk

6. Invoice Checker – Structured LLM Extraction & Validation API — Live Demo
   • Tech: Python, FastAPI, Google Gemini API, Pydantic, Pytest, Render
   • Automated invoice JSON extraction via Gemini API with MIME-type/binary signature checks, Pydantic schemas, and 26 offline pytest tests.
   • Live Demo: https://council-invoice-checker.onrender.com (synthetic sample invoices only)
   • GitHub: https://github.com/1234ashutosh1234/invoice-checker`,
  },

  demoLinks: {
    keywords: [
      "live demo",
      "demo link",
      "deployed",
      "deployment",
      "frontend url",
      "live links",
    ],
    answer: `Verified Live Frontend Demos (may take ~30s to wake on Render free tier):
• DevFlow: https://devflow-1-s18m.onrender.com (API Docs: https://devflow-11ku.onrender.com/docs)
• DPI Governance AI: https://dpi-governance-ai-1.onrender.com (API Docs: https://dpi-governance-ai.onrender.com/docs)
• IIMBx Course Helpdesk: https://iimbx-course-helpdesk.onrender.com
• Invoice Checker: https://council-invoice-checker.onrender.com (synthetic sample invoices only)

Available on GitHub without a public live demo:
• PharmaGuard / AIVOA: https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management
• CareerPilot AI: https://github.com/1234ashutosh1234/CareerPilot-AI`,
  },

  invoiceChecker: {
    keywords: [
      "invoice checker",
      "invoice",
      "council invoice",
      "the invoice that almost got paid",
      "duplicate detection",
    ],
    project: "invoiceChecker",
  },

  careerPilot: {
    keywords: [
      "careerpilot",
      "career pilot",
      "career copilot",
      "resume rag",
      "pgvector",
    ],
    project: "careerPilot",
  },

  iimbxHelpdesk: {
    keywords: [
      "iimbx",
      "course helpdesk",
      "dpm-101",
      "helpdesk chatbot",
      "policy-grounded",
    ],
    project: "iimbxHelpdesk",
  },

  aivoa: {
    keywords: [
      "aivoa",
      "complaint management",
      "capa",
      "langgraph",
      "pharmaguard",
    ],
    project: "aivoa",
  },

  n100: {
    keywords: [
      "n100",
      "financial intelligence",
      "stock analysis",
      "stock screener",
      "financial project",
    ],
    project: "n100",
  },

  bluestock: {
    keywords: [
      "bluestock",
      "mutual fund",
      "nav",
      "mfapi",
      "mutual fund dashboard",
    ],
    project: "bluestock",
  },

  devflow: {
    keywords: [
      "devflow",
      "tell me about devflow",
      "show devflow",
      "code review platform",
      "code review project",
    ],
    project: "devflow",
  },

  devflowTech: {
    keywords: [
      "what technologies does devflow use",
      "devflow technologies",
      "devflow tech",
      "devflow stack",
    ],
    answer: `DevFlow Technologies:
• Frontend: React, Vite
• Backend: FastAPI, SQLAlchemy, PostgreSQL
• Auth & Security: JWT Auth, Swagger REST APIs, HMAC-SHA256 webhook verification
• GitHub Integration: GitHub API, Webhooks, rule-based PR checks (security, performance)
• Ops & CI: Docker, GitHub Actions CI, Render deployment`,
  },

  devflowHow: {
    keywords: [
      "how does devflow work",
      "how devflow works",
    ],
    answer: `How DevFlow works:
1. Webhook Ingestion: GitHub sends pull_request events to FastAPI.
2. HMAC-SHA256 Verification: Validates webhook signature before processing.
3. Diff Retrieval & PR Checks: Fetches PR diffs via GitHub API and runs rule-based security and performance checks.
4. Persistence & CI/CD: Persists reviews in PostgreSQL via SQLAlchemy, exposed via JWT-protected Swagger REST APIs, containerized with Docker, tested with GitHub Actions CI, and deployed on Render.
Live Frontend: https://devflow-1-s18m.onrender.com | API Docs: https://devflow-11ku.onrender.com/docs`,
  },

  dpiGovernance: {
    keywords: [
      "tell me about dpi governance ai",
      "what is dpi governance ai",
      "dpi governance ai",
      "dpi governance",
      "dpi project",
      "governance ai",
    ],
    project: "dpiGovernance",
  },

  dpiGovernanceTech: {
    keywords: [
      "what technologies are used in dpi governance ai",
      "what technologies does dpi governance ai use",
      "dpi governance technologies",
      "dpi governance tech",
      "dpi tech stack",
    ],
    answer: `DPI Governance AI Technologies:
• Frontend: React, Leaflet
• Backend & Storage: FastAPI, SQLite
• ML / NLP: scikit-learn, TF-IDF, Naive Bayes
• Hosting: Render`,
  },

  dpiGovernanceHow: {
    keywords: [
      "how does dpi governance ai work",
      "how dpi governance ai works",
      "how does dpi work",
    ],
    answer: `How DPI Governance AI works:
1. Grievance Ingestion: Collects citizen infrastructure grievances through the React UI.
2. NLP Classification: Classifies grievances using scikit-learn TF-IDF + Naive Bayes.
3. Priority & District Analytics: Computes multi-factor priority scoring and district analytics in FastAPI + SQLite.
4. Spatial Mapping: Plots interactive Leaflet hotspot maps deployed on Render.
Live Frontend: https://dpi-governance-ai-1.onrender.com | API Docs: https://dpi-governance-ai.onrender.com/docs`,
  },

  experience: {
    keywords: [
      "experience",
      "internship",
      "cyber security",
      "xpertintern",
      "cyberous",
      "bluestock intern",
      "work experience",
    ],
    answer: `Ashutosh's Verified Experience:
1. Cyber Security Intern (Offline) — XpertIntern & Cyberous Pvt. Ltd. (Oct 2026 – Nov 2026)
   • Completed 4-week offline Cyber Security assignments and project work (Cert: XP/2026/INT/11549; 90% assessment score, 89% attendance).
2. Data Analyst Intern — Bluestock Fintech (May 2026 – Jul 2026)
   • Automated Python/Pandas cleaning on mutual fund NAV datasets in SQL-backed workflows; built Streamlit/Plotly stakeholder dashboards.
3. Technology Job Simulations — Deloitte • Tata Group (2026)
   • Completed virtual simulations covering software engineering workflows, data cleaning, business visualization, and structured problem solving.`,
  },

  education: {
    keywords: [
      "education",
      "college",
      "university",
      "degree",
      "graduation",
      "cgpa",
    ],
    answer: `Education:
• Bachelor of Technology, Computer Science and Engineering (Expected 2027)
• Katihar Engineering College, Bihar Engineering University
• CGPA: 7.32 / 10`,
  },

  targetRoles: {
    keywords: [
      "target role",
      "looking for",
      "open to",
      "job role",
      "availability",
      "sde intern",
      "software engineer intern",
      "associate software engineer",
    ],
    answer: `Availability & Positioning:
• Positioning: Associate Software Engineer | Python | React & Next.js | FastAPI | SQL | AI & Security
• Open to Software Engineering / SDE Internships and Entry-Level Opportunities in India (Full-Stack, Backend, AI/RAG, Security-Tested APIs, and Data Analytics).`,
  },

  certifications: {
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "certificates",
      "oracle",
      "nptel",
      "tcs ion",
      "pl-300",
      "power bi",
      "achievement",
      "achievements",
      "ambassador",
      "amazon ml",
      "nexus",
    ],
    card: "certificates",
  },

  skills: {
    keywords: [
      "skills",
      "technology",
      "tech stack",
      "languages",
      "technical skills",
    ],
    answer: `Verified Technical Skills:
• Languages & Web: Python, SQL, JavaScript, TypeScript, Java & C++ (Fundamentals), React, Next.js, Vite, Redux Toolkit, Tailwind CSS, Leaflet
• Backend & Data: FastAPI, REST APIs, JWT Auth, HMAC-SHA256 Webhooks, Pydantic, SQLAlchemy, Alembic, PostgreSQL, pgvector, SQLite, Pandas
• AI, Testing & Tools: LangGraph, Groq/Gemini APIs, RAG, Sentence Transformers, scikit-learn, Git, GitHub Actions CI, Docker, Render, Vercel, Pytest, Power BI`,
  },

  resume: {
    keywords: ["resume", "cv"],
    card: "resume",
  },

  github: {
    keywords: ["github", "repositories", "repo"],
    card: "github",
  },

  linkedin: {
    keywords: ["linkedin", "professional profile"],
    card: "linkedin",
  },

  contact: {
    keywords: ["contact", "email", "phone"],
    card: "contact",
  },
};
