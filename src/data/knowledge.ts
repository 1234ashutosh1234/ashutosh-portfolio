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

1. The Invoice That Almost Got Paid (Invoice Checker) — Live Demo
   • Stack: Python, FastAPI, Google Gemini API, Pydantic Decimal, SQLite
   • Live Demo: https://council-invoice-checker.onrender.com (synthetic sample invoices only)
   • GitHub: https://github.com/1234ashutosh1234/invoice-checker

2. CareerPilot AI — In Development (Phases 0–2 implemented)
   • Stack: React, TypeScript, Vite, Tailwind CSS, FastAPI, PostgreSQL, pgvector, Redis
   • GitHub: https://github.com/1234ashutosh1234/CareerPilot-AI (This project is available on GitHub; a public live demo is not currently listed.)

3. DevFlow — Live Demo
   • Stack: React 19, Vite, FastAPI, PostgreSQL, SQLAlchemy, Alembic, JWT, GitHub Webhooks, Docker, GitHub Actions
   • Live Frontend: https://devflow-1-s18m.onrender.com | API Docs: https://devflow-11ku.onrender.com/docs
   • GitHub: https://github.com/1234ashutosh1234/devflow

4. DPI Governance AI — Live Demo
   • Stack: React 19, Vite, FastAPI, SQLite, Scikit-learn, GeoPandas, Leaflet, Recharts
   • Live Frontend: https://dpi-governance-ai-1.onrender.com | API Docs: https://dpi-governance-ai.onrender.com/docs
   • GitHub: https://github.com/1234ashutosh1234/dpi-governance-ai

5. IIMBx Course Helpdesk — Live Demo
   • Stack: Python, FastAPI, SQLite WAL, Google Gemini API, Pydantic v2
   • Live Demo: https://iimbx-course-helpdesk.onrender.com
   • GitHub: https://github.com/1234ashutosh1234/iimbx-course-helpdesk

6. AIVOA AI (Customer Complaint Management) — Prototype
   • Stack: FastAPI, React 18, Redux Toolkit, LangGraph, Groq, PostgreSQL/SQLite
   • GitHub: https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management (This project is available on GitHub; a public live demo is not currently listed.)`,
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
    answer: `Verified Live Frontend Demos:
• Invoice Checker: https://council-invoice-checker.onrender.com (synthetic sample invoices only)
• DevFlow: https://devflow-1-s18m.onrender.com (API Docs: https://devflow-11ku.onrender.com/docs)
• DPI Governance AI: https://dpi-governance-ai-1.onrender.com (API Docs: https://dpi-governance-ai.onrender.com/docs)
• IIMBx Course Helpdesk: https://iimbx-course-helpdesk.onrender.com

Available on GitHub without a verified public live demo:
• CareerPilot AI (In Development): https://github.com/1234ashutosh1234/CareerPilot-AI
• AIVOA AI (Prototype): https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management
• N100 Financial Intelligence Platform: https://github.com/1234ashutosh1234/N100-Financial-Intelligence-Platform`,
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
• Backend: Python 3.13, FastAPI, Pydantic, SQLAlchemy, Alembic, PostgreSQL
• Auth & Security: JWT (Python-JOSE, Passlib, bcrypt), HMAC-SHA256 webhook verification
• GitHub Integration: GitHub REST API, Pull Request webhooks, inline review publication
• Frontend: React 19, Vite, React Router, Oxlint
• Ops & CI: Docker, Docker Compose, GitHub Actions CI, PostgreSQL 17 integration tests, /health/ready & smoke monitoring`,
  },

  devflowHow: {
    keywords: [
      "how does devflow work",
      "how devflow works",
    ],
    answer: `How DevFlow works:
1. Webhook Ingestion: GitHub sends pull_request events to FastAPI.
2. HMAC-SHA256 Verification: Validates payload signature before processing.
3. Diff Retrieval & Parsing: Fetches unified diffs via GitHub REST API and maps modified lines and filenames.
4. Automated Review & Scoring: Executes security, maintainability, and performance checks with a 0–100 score.
5. PostgreSQL Persistence & Publication: Stores findings in PostgreSQL and posts inline comments to the PR.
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
• Frontend: React 19, Vite, React Router 7, Leaflet, React-Leaflet, Recharts, Axios
• Backend: Python, FastAPI, Uvicorn, SQLAlchemy, Pydantic v2, SQLite
• ML / NLP: Scikit-learn (TF-IDF Vectorizer & Multinomial Naive Bayes), NLTK
• GIS / Spatial: GeoPandas, Shapely, PyProj, Reverse Geocoding
• Voice (in codebase): OpenAI Whisper & FFmpeg (disabled on free Render tier due to memory constraints)`,
  },

  dpiGovernanceHow: {
    keywords: [
      "how does dpi governance ai work",
      "how dpi governance ai works",
      "how does dpi work",
    ],
    answer: `How DPI Governance AI works:
1. Grievance Ingestion: Collects citizen infrastructure reports via the React 19 portal.
2. NLP Classification: Categorizes grievances into 5 sectors (Water, Roads, Healthcare, Education, Electricity) with TF-IDF & Naive Bayes.
3. GIS Hotspot Mapping: Clusters spatial demand with GeoPandas and plots hotspots on Leaflet maps.
4. Multi-Factor Priority Scoring: Computes a 0–100 score balancing demand, population impact, gap, urgency, and vulnerability.
5. Policy Recommendations: Surfaces budget-backed action plans on the command center dashboard.
Live Frontend: https://dpi-governance-ai-1.onrender.com | API Docs: https://dpi-governance-ai.onrender.com/docs`,
  },

  experience: {
    keywords: [
      "experience",
      "internship",
      "bluestock intern",
      "work experience",
    ],
    answer: `Ashutosh's Verified Experience & Programs:
• Internship: Data Analyst Intern at Bluestock Fintech (May 2026 – July 2026) — cleaned financial datasets with Python & Pandas, queried SQLite, and built Streamlit/Plotly mutual fund dashboards.
• Independent Projects: Full-Stack & AI Systems (2026 – Present) — Invoice Checker, CareerPilot AI (In Development), DevFlow, DPI Governance AI, IIMBx Course Helpdesk, AIVOA AI, and N100.
• Job Simulations (separate from employment): Deloitte Technology & Tata Data Analytics Virtual Job Simulations (2026).
• Learning Program (not employment): AI & Data Analytics Learner on Microsoft Learn (2026 – Present).`,
  },

  education: {
    keywords: [
      "education",
      "college",
      "university",
      "degree",
      "graduation",
    ],
    answer: `Education:
• Bachelor of Technology (B.Tech) in Computer Science & Engineering
• Katihar Engineering College (KEC), Bihar Engineering University, Patna
• Expected Graduation: 2027`,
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
    ],
    answer: `Availability & Target Roles:
• Open to Software Engineering / SDE Internships and Entry-Level Opportunities in India.
• Primary Target: Software Engineer Intern / SDE Intern
• Additional Interests: Backend Developer Intern, Full-Stack Developer Intern, AI / ML Engineering Intern, Data Analyst / Data Analytics roles.`,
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
• Programming: Python, JavaScript, TypeScript, SQL, Java
• Frontend: React, Next.js, Vite, Tailwind CSS, Redux Toolkit
• Backend: FastAPI, REST APIs, Pydantic, SQLAlchemy, Alembic
• AI / ML: Scikit-learn, NLP (TF-IDF, Naive Bayes), LangGraph, Google Gemini API, Groq, Whisper, RAG
• Data Analytics: Pandas, NumPy, Matplotlib, Plotly, Streamlit, Power BI
• Databases: PostgreSQL, SQLite, Redis, pgvector
• Tools / DevOps: Git, GitHub, Docker, Docker Compose, GitHub Actions, Render, Vercel`,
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
