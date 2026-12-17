import { ArchitectureNode } from "@/components/projects/TechnicalArchitecture";

export type ProjectStatus =
  | "Live Demo"
  | "In Development"
  | "Prototype"
  | "Internship Capstone";

export interface CaseStudyData {
  problem: string;
  architecture: string[];
  architectureNodes: ArchitectureNode[];
  architectureSummary: string;
  technologyStack: string[];
  implementation: string[];
  challenges: string[];
  solution: string;
  results?: string[];
  futureImprovements: string[];
}

export interface ProjectData {
  category: string;
  categoryTags: string[];
  status?: ProjectStatus;
  id: string;
  title: string;
  problem: string;
  solution: string;
  impactMetrics: string[];
  impactStatement: string;
  keyFeatures: string[];
  technologies: string[];
  myContribution: string;
  technicalHighlights: string[];
  image: string;
  gallery: string[];
  github: string;
  demo: string;
  liveDemo?: string;
  backendUrl?: string;
  apiDocsUrl?: string;
  safetyNote?: string;
  detailUrl: string;
  caseStudy: CaseStudyData;
}

export const projects: ProjectData[] = [
  {
    id: "invoice-checker",
    category: "Document Intelligence & AI",
    categoryTags: ["AI / ML", "Document Intelligence", "Backend / API", "Full Stack"],
    status: "Live Demo",
    title:
      "The Invoice That Almost Got Paid — AI-Assisted Invoice Verification & Duplicate Detection",
    problem:
      "Incorrect invoice totals, duplicate supplier invoices, and missing invoice numbers can create payment risks during manual accounts-payable review.",
    solution:
      "An AI-assisted invoice triage application that extracts invoice fields with Google Gemini, verifies financial calculations deterministically in Python Decimal, detects duplicates in SQLite, and requires explicit human review before recording.",
    impactMetrics: [
      "Deterministic Decimal Arithmetic Verification",
      "4-Tier SQLite Duplicate Detection",
      "Human-in-the-Loop Recording Gate",
    ],
    impactStatement:
      "Separates untrusted document extraction from deterministic Python Decimal validation and single-use analysis IDs so invoices are never automatically approved or paid.",
    keyFeatures: [
      "PDF, PNG, and JPEG upload validation via magic-byte signatures and 10 MB size bounds",
      "Google Gemini structured extraction with pypdf local text fast path and vision fallback",
      "Deterministic Decimal arithmetic checks (line items, subtotal, VAT/tax, total) and date/currency rules",
      "4-tier SQLite duplicate detection (EXACT_FILE, SAME_VENDOR_INVOICE, LIKELY_DUPLICATE, POSSIBLE_DUPLICATE)",
      "Prompt-injection defense fencing embedded text inside <UNTRUSTED_DOCUMENT_TEXT> tags",
      "Atomic human-in-the-loop recording bound to single-use, 1-hour-expiring analysis IDs",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Google Gemini API",
      "Pydantic v2",
      "Decimal",
      "pypdf",
      "SQLite",
      "HTML5 / CSS3 / JS",
    ],
    myContribution:
      "Built the FastAPI service, Pydantic/Decimal monetary models, deterministic 23-rule validation engine, SQLite duplicate matcher, retry/circuit-breaker Gemini extractor, and XSS-safe frontend review UI.",
    technicalHighlights: [
      "Strict DecimalField rejecting floats, NaN, and Infinity for exact accounting checks",
      "Single-use analysis_id bound to server-computed SHA-256 file hash before recording",
      "Bounded SDK retries and CLOSED → OPEN → HALF_OPEN circuit breaker for Gemini calls",
      "Offline mocked pytest suite covering validation, duplicates, security, and HTTP routes",
    ],
    image: "/images/projects/invoice-checker/01_clean_invoice.png",
    gallery: [
      "/images/projects/invoice-checker/01_clean_invoice.png",
      "/images/projects/invoice-checker/02_duplicate_detection.png",
      "/images/projects/invoice-checker/03_bad_total.png",
      "/images/projects/invoice-checker/04_missing_number.png",
      "/images/projects/invoice-checker/05_credit_note.png",
    ],
    github: "https://github.com/1234ashutosh1234/invoice-checker",
    demo: "https://council-invoice-checker.onrender.com",
    liveDemo: "https://council-invoice-checker.onrender.com",
    safetyNote:
      "Use synthetic sample invoices only. Do not upload confidential, personal or real supplier documents.",
    detailUrl: "/projects/invoice-checker",
    caseStudy: {
      problem:
        "Accounts-payable workflows face silent arithmetic mismatches, re-uploaded or re-exported duplicate invoices, missing references, and prompt-injection risks when delegating verification blindly to LLMs.",
      architecture: [
        "Upload Gate: Magic-byte MIME verification and 10 MB size limit in app/extractor.py",
        "Extraction Layer: Local pypdf text fast path or Gemini vision structured extraction",
        "Validation Layer: Deterministic Python Decimal checks in app/validator.py (never LLM math)",
        "Duplicate Engine: 4-tier normalized vendor/invoice-number/hash matching in app/duplicates.py",
        "Persistence & HITL: SQLite invoices and pending_analyses tables requiring explicit human review",
        "Review UI: Two-column HTML/CSS/JS review workbench using textContent-only DOM updates",
      ],
      architectureNodes: [
        {
          layer: "Upload Validation",
          technology: "FastAPI & Magic-Byte Checks",
          description:
            "Validates PDF, PNG, and JPEG uploads up to 10 MB and sanitizes filenames.",
          icon: "user",
        },
        {
          layer: "AI Extraction",
          technology: "pypdf & Google Gemini API",
          description:
            "Extracts visibly printed invoice fields into a strict Pydantic schema with fenced untrusted text.",
          icon: "logic",
        },
        {
          layer: "Deterministic Verification",
          technology: "Python Decimal Validator",
          description:
            "Verifies line-item math, subtotal, tax, total, required fields, dates, and currency rules.",
          icon: "analytics",
        },
        {
          layer: "Duplicate Search",
          technology: "SQLite History Engine",
          description:
            "Detects exact SHA-256 duplicates, same vendor/invoice numbers, and fuzzy supplier matches.",
          icon: "database",
        },
        {
          layer: "Human Review Gate",
          technology: "Single-Use Analysis ID & Web UI",
          description:
            "Surfaces SAFE_TO_REVIEW_QUICKLY, NEEDS_REVIEW, or DO_NOT_PAY_YET; human reviewer decides whether to record.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Uploaded PDF/PNG/JPEG invoices pass magic-byte validation, are parsed via pypdf or Gemini vision into a Pydantic Decimal schema, and are evaluated deterministically for arithmetic, missing fields, and SQLite duplicates before a human reviewer chooses to record the invoice.",
      technologyStack: [
        "Python & FastAPI (REST API & Static Hosting)",
        "Google Gemini API (google-genai structured extraction)",
        "Pydantic v2 & Python Decimal (Exact Monetary Parsing)",
        "pypdf (Digital PDF Layout Text Extraction)",
        "SQLite (Reviewed History & Single-Use Pending Analyses)",
        "HTML5, CSS3 & Vanilla JavaScript (XSS-Safe Review UI)",
      ],
      implementation: [
        "Enforced strict DecimalField parsing to reject floating-point drift and non-finite inputs",
        "Fenced digital PDF text inside <UNTRUSTED_DOCUMENT_TEXT> tags and downgraded AI confidence on review flags",
        "Implemented atomic POST /records verification requiring a matching SHA-256 hash and unexpired analysis_id",
        "Added bounded retries and circuit-breaker cooldown handling for transient Gemini 503/502 errors",
      ],
      challenges: [
        "Preventing prompt instructions hidden inside uploaded PDFs from altering validation verdicts",
        "Catching duplicate invoices re-exported with different PDF layouts and SHA-256 hashes",
      ],
      solution:
        "Restricted the LLM strictly to reading printed fields while running all arithmetic, date, currency, and normalized vendor/invoice-number duplicate checks deterministically in Python and SQLite.",
      results: [
        "Deployed synthetic demonstration live on Render (cold starts take ~30–60s; temporary /tmp SQLite storage)",
        "Verified across 9 synthetic invoice scenarios including bad totals, duplicates, credit notes, scans, and prompt injection",
      ],
      futureImprovements: [
        "Role-based access control (SSO/OIDC) and per-IP rate limiting",
        "Managed PostgreSQL storage replacing ephemeral /tmp SQLite",
        "ERP purchase-order matching and multi-rate VAT breakdown support",
      ],
    },
  },

  {
    id: "careerpilot-ai",
    category: "AI / ML & Full Stack",
    categoryTags: ["AI / ML", "Full Stack", "Backend / API"],
    status: "In Development",
    title: "CareerPilot AI — AI-Powered Career Copilot",
    problem:
      "Job seekers manage fragmented resumes and career evidence across spreadsheets and folders without structured parsing, semantic search, or grounded profile management.",
    solution:
      "An actively developed full-stack career copilot (Phases 0–2 implemented) combining a React + TypeScript UI, FastAPI async backend, PostgreSQL + pgvector semantic resume RAG retrieval, Redis rate limiting, and structured resume intelligence.",
    impactMetrics: [
      "Phases 0–2 Implemented (In Development)",
      "PostgreSQL + pgvector Hybrid RAG",
      "Argon2 + Cookie JWT + CSRF Security",
    ],
    impactStatement:
      "Implements authenticated candidate profile management, PDF/DOCX resume parsing, Groq/OpenAI + heuristic resume extraction, and user-scoped pgvector RAG chunk search with CI/CD.",
    keyFeatures: [
      "React 18, TypeScript, Vite, Tailwind CSS, and TanStack Query frontend (Auth, Dashboard, Profile, Resumes)",
      "FastAPI async backend with SQLAlchemy 2.0, PostgreSQL 16, and 3 Alembic schema migrations",
      "Argon2 password hashing, HTTP-only cookie JWT with refresh token rotation, CSRF checks, and Redis rate limiting",
      "PDF/DOCX resume parsing (PyMuPDF, python-docx) with Groq/OpenAI extraction and grounded heuristic fallback",
      "Section-aware chunking and user-scoped pgvector cosine similarity search with source citations",
      "GitHub Actions CI running Ruff, pytest, ESLint, Vitest, Vite build, and Docker image builds",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "SQLAlchemy",
      "Alembic",
    ],
    myContribution:
      "Designed and implemented the Phases 0–2 backend and frontend foundation: auth/CSRF security, Alembic migrations, resume parser, heuristic + LLM resume intelligence agent, pgvector retriever, and CI pipeline.",
    technicalHighlights: [
      "Strict user_id scoping on pgvector cosine-distance queries with SQLite cosine fallback for tests",
      "Evidence-preserving ResumeIntelligenceAgent supporting Groq/OpenAI and deterministic heuristic parsing",
      "Refresh-token rotation, CSRF validation, and fail-closed Redis rate limiting",
      "Phases 3–5 (ATS job discovery, job matching, tailoring, outreach) scaffolded as upcoming roadmap modules",
    ],
    image: "/images/projects/careerpilot/preview.png",
    gallery: ["/images/projects/careerpilot/preview.png"],
    github: "https://github.com/1234ashutosh1234/CareerPilot-AI",
    demo: "",
    safetyNote:
      "In Development: Auth, profile management, resume parsing, and pgvector RAG search are implemented; job matching, tailoring, and outreach workflows are upcoming.",
    detailUrl: "/projects/careerpilot-ai",
    caseStudy: {
      problem:
        "Candidates need a single, evidence-grounded workspace to parse resumes accurately, search past career details semantically, and prepare for upcoming job matching without fabricated credentials.",
      architecture: [
        "Frontend UI: React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, React Router",
        "API & Security: FastAPI with Argon2 hashing, HTTP-only JWT cookies, CSRF, and Redis rate limiting",
        "Parsing & Intelligence: PyMuPDF & python-docx sectioner + Groq/OpenAI/heuristic structured extraction",
        "Vector RAG: Section-aware chunker + Sentence-Transformers/hash embeddings stored in PostgreSQL pgvector",
        "Persistence & Migrations: Async SQLAlchemy 2.0 + Alembic migrations across users, profiles, resumes, and chunks",
        "CI & Staging Infra: GitHub Actions (Ruff, pytest, ESLint, Vitest, Docker) + Docker Compose + Render staging blueprint",
      ],
      architectureNodes: [
        {
          layer: "Frontend Workspace",
          technology: "React 18, TypeScript & Tailwind CSS",
          description:
            "Authenticated workspace for login/register, candidate profile editing, resume upload, and RAG search.",
          icon: "frontend",
        },
        {
          layer: "Security & Rate Limiting",
          technology: "FastAPI, JWT Cookies, CSRF & Redis",
          description:
            "Enforces Argon2 password hashing, refresh token rotation, CSRF tokens, and Redis rate limits.",
          icon: "logic",
        },
        {
          layer: "Resume Intelligence",
          technology: "PyMuPDF, python-docx & LLM/Heuristic Agent",
          description:
            "Extracts structured skills, education, experience, and verbatim evidence snippets from uploaded resumes.",
          icon: "analytics",
        },
        {
          layer: "Vector RAG Storage",
          technology: "PostgreSQL 16 & pgvector",
          description:
            "Stores relational career entities and embedded resume chunks for user-scoped cosine similarity retrieval.",
          icon: "database",
        },
        {
          layer: "CI & Containerization",
          technology: "GitHub Actions & Docker",
          description:
            "Automated Ruff, pytest, ESLint, Vitest, and multi-container Docker builds on pull requests.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Users upload PDF or DOCX resumes through the React/TypeScript frontend. FastAPI authenticates requests via HTTP-only cookies and CSRF checks, parses sections with PyMuPDF/python-docx, extracts structured profile data with verbatim evidence, and indexes chunk embeddings in PostgreSQL pgvector for grounded RAG retrieval.",
      technologyStack: [
        "React 18, TypeScript, Vite & Tailwind CSS (Frontend)",
        "TanStack Query & React Router (Client State & Routing)",
        "Python 3.12 & FastAPI (Async Backend API)",
        "PostgreSQL 16, pgvector & SQLAlchemy 2.0 (Relational + Vector DB)",
        "Alembic (Schema Migrations)",
        "Redis (Rate Limiting)",
        "PyMuPDF, python-docx & Sentence-Transformers (Parsing & Embeddings)",
        "GitHub Actions, Docker, pytest & Vitest (Testing & CI)",
      ],
      implementation: [
        "Built auth endpoints with Argon2 hashing, HTTP-only cookie JWTs, refresh token cleanup, and CSRF protection",
        "Implemented PDF/DOCX section parser and ResumeIntelligenceAgent with grounded heuristic fallback",
        "Added pgvector cosine similarity search over resume_chunks with section citations",
        "Configured GitHub Actions CI for Ruff, pytest, ESLint, Vitest, Vite build, and Docker image verification",
      ],
      challenges: [
        "Preventing ungrounded credential fabrication when parsing diverse resume layouts",
        "Supporting both PostgreSQL pgvector cosine operators and SQLite in-memory test runs cleanly",
      ],
      solution:
        "Preserved source section names and verbatim evidence_text snippets on every extracted record and implemented a dual-dialect retriever with deterministic Python cosine fallback in tests.",
      results: [
        "Core Phases 0–2 backend and frontend modules implemented with automated backend/frontend test suites and CI",
        "Render staging blueprint and Docker Compose environment prepared for ongoing development",
      ],
      futureImprovements: [
        "LangGraph workflow orchestration and ARQ Redis background workers",
        "ATS job discovery connectors (Greenhouse, Lever, Ashby) and explainable job matching",
        "Grounded resume tailoring diffs and HR outreach approval queue",
      ],
    },
  },

  {
    id: "devflow",
    category: "Developer Tools & AI",
    categoryTags: ["Developer Tools", "Full Stack", "Backend / API", "AI / ML"],
    status: "Live Demo",
    title: "DevFlow — Developer Collaboration & Automated GitHub Code Review",
    problem:
      "Manual GitHub pull request reviews are time-consuming and can miss security, maintainability, or performance issues across multi-file diffs before merging.",
    solution:
      "An automated GitHub code review platform that verifies Pull Request webhooks with HMAC-SHA256, parses multi-file unified diffs, runs rule-based and AI-assisted checks, scores reviews (0–100), persists findings in PostgreSQL, and posts inline PR comments.",
    impactMetrics: [
      "HMAC-SHA256 Webhook Verification",
      "PostgreSQL Integration & CI Pipeline",
      "Production Monitoring & /health/ready",
    ],
    impactStatement:
      "Automates end-to-end GitHub Pull Request analysis from webhook ingestion and unified diff parsing to structured finding persistence, quality scoring, and inline PR comment publication.",
    keyFeatures: [
      "GitHub Pull Request webhook ingestion with HMAC-SHA256 signature validation",
      "Multi-file unified diff parsing mapping findings to reviewable PR lines and filenames",
      "Pluggable review engine supporting local rule checks and OpenAI provider with 0–100 scoring",
      "Automated GitHub REST API review summary and inline comment publication",
      "PostgreSQL persistence with SQLAlchemy ORM, Alembic migrations, and JWT auth",
      "GitHub Actions CI with PostgreSQL 17 integration tests, smoke tests, and daily production monitoring",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "GitHub REST API",
      "React 19",
      "Vite",
      "Docker",
      "GitHub Actions",
    ],
    myContribution:
      "Architected the layered FastAPI backend, HMAC-SHA256 webhook pipeline, unified diff parser, SQLAlchemy/Alembic schema, React/Vite dashboard, PostgreSQL integration tests, and production monitoring runbook.",
    technicalHighlights: [
      "FastAPI service/repository architecture with JWT bearer authentication",
      "PostgreSQL readiness probe (/health/ready), deploy smoke checks, and daily monitoring workflow",
      "Unified diff hunk parser mapping findings accurately to filename and line offsets",
      "GitHub Actions CI running pytest (SQLite + PostgreSQL 17), Oxlint, and Vite builds",
    ],
    image: "/images/projects/devflow/dashboard.png",
    gallery: [
      "/images/projects/devflow/dashboard.png",
      "/images/projects/devflow/login.png",
    ],
    github: "https://github.com/1234ashutosh1234/devflow",
    demo: "https://devflow-1-s18m.onrender.com",
    liveDemo: "https://devflow-1-s18m.onrender.com",
    backendUrl: "https://devflow-11ku.onrender.com",
    apiDocsUrl: "https://devflow-11ku.onrender.com/docs",
    detailUrl: "/projects/devflow",
    caseStudy: {
      problem:
        "Software teams face slow feedback loops when relying solely on manual peer reviews, allowing subtle security and maintainability anti-patterns to slip into main branches.",
      architecture: [
        "Event Layer: GitHub Pull Request webhooks (opened/synchronize) delivered over HTTPS",
        "Security Layer: HMAC-SHA256 signature verification and JWT authentication",
        "Diff Layer: GitHub REST API diff retrieval and multi-file unified diff hunk parsing",
        "Review Engine: Pluggable rule-based and OpenAI review providers scoring findings 0–100",
        "Persistence Layer: PostgreSQL storing users, organizations, projects, repos, PRs, reviews, and findings",
        "Ops & Publication: Inline GitHub PR comments, React 19 dashboard, /health/ready probe, and CI smoke/monitor workflows",
      ],
      architectureNodes: [
        {
          layer: "Event Ingestion",
          technology: "GitHub Webhooks",
          description:
            "Triggered on pull_request opened or synchronize events with HMAC-SHA256 signature.",
          icon: "user",
        },
        {
          layer: "Security & API Gateway",
          technology: "FastAPI, JWT & HMAC Verification",
          description:
            "Validates webhook authenticity and routes authenticated API traffic.",
          icon: "logic",
        },
        {
          layer: "Diff Retrieval & Parsing",
          technology: "GitHub REST API & Diff Parser",
          description:
            "Fetches unified diffs and parses hunk headers across modified files.",
          icon: "analytics",
        },
        {
          layer: "Review Engine",
          technology: "Pluggable Code Review Engine",
          description:
            "Executes automated security, maintainability, and performance checks with confidence scoring.",
          icon: "frontend",
        },
        {
          layer: "Database Persistence",
          technology: "PostgreSQL, SQLAlchemy & Alembic",
          description:
            "Stores structured reviews, findings with filenames/lines, severity, and quality scores.",
          icon: "database",
        },
        {
          layer: "Feedback & Ops",
          technology: "GitHub Reviews API, React 19 & CI Monitor",
          description:
            "Publishes inline PR comments, serves dashboard telemetry, and runs CI smoke & health checks.",
          icon: "output",
        },
      ],
      architectureSummary:
        "A GitHub pull-request event triggers a webhook verified via HMAC-SHA256 in FastAPI. DevFlow retrieves the unified diff via the GitHub REST API, parses changed lines, runs automated review checks, persists findings in PostgreSQL, and posts inline review comments back to GitHub.",
      technologyStack: [
        "Python 3.13 & FastAPI (Backend REST API & Swagger Docs)",
        "PostgreSQL, SQLAlchemy & Alembic (Relational Persistence & Migrations)",
        "JWT, Python-JOSE, Passlib & bcrypt (Authentication)",
        "GitHub REST API & HMAC-SHA256 Webhooks",
        "React 19, Vite & React Router (Frontend Dashboard)",
        "Docker, Docker Compose & Render (Deployment)",
        "GitHub Actions, Pytest & Oxlint (CI, PostgreSQL Integration & Monitoring)",
      ],
      implementation: [
        "Implemented HMAC-SHA256 webhook signature verification and JWT bearer auth",
        "Engineered multi-file unified diff parser mapping findings to filenames and PR line positions",
        "Added Alembic schema migrations including filename tracking on review_findings",
        "Built PostgreSQL integration tests, /health/ready readiness probe, deploy smoke checks, and daily monitoring scripts",
      ],
      challenges: [
        "Accurately mapping unified diff hunk offsets to valid GitHub inline comment positions",
        "Verifying database migrations and live deployment health cleanly across Render free-tier cold starts",
      ],
      solution:
        "Parsed unified diff hunk headers into structured line-mapping models and added automated PostgreSQL integration tests plus retry-aware smoke and monitoring scripts.",
      results: [
        "Live React frontend, FastAPI backend, Swagger API docs, and /health/ready readiness checks on Render",
        "Automated CI covering backend unit tests, PostgreSQL 17 integration tests, frontend Oxlint, and Vite build",
      ],
      futureImprovements: [
        "Persistent Redis/Celery worker queue for high-volume asynchronous PR reviews",
        "GitHub Checks API status integration",
        "Repository-level custom rule configuration",
      ],
    },
  },

  {
    id: "dpi-governance-ai",
    category: "Civic Tech & AI",
    categoryTags: ["Civic Tech", "AI / ML", "Data Analytics", "Full Stack"],
    status: "Live Demo",
    title: "DPI Governance AI",
    problem:
      "Public infrastructure grievances arrive across unstructured text and voice channels, making it difficult for administrators to classify demand, detect hotspots, and prioritize interventions objectively.",
    solution:
      "A full-stack civic decision-support platform combining Scikit-learn NLP grievance classification, GeoPandas/Leaflet GIS hotspot mapping, multi-factor priority scoring, district analytics, and contextual policy recommendations.",
    impactMetrics: [
      "5 Infrastructure Sectors Classified",
      "Multi-Factor Priority Scoring (0–100)",
      "Leaflet GIS Spatial Hotspot Mapping",
    ],
    impactStatement:
      "Transforms unstructured citizen infrastructure grievances into district analytics, geographic hotspot clusters, 0–100 priority rankings, and budget-backed policy recommendations.",
    keyFeatures: [
      "NLP citizen grievance classification (Water, Roads, Healthcare, Education, Electricity) with TF-IDF & Naive Bayes",
      "Interactive GIS spatial hotspot mapping and cluster detection using GeoPandas, Shapely, and React-Leaflet",
      "Multi-factor priority scoring engine (demand, population impact, infrastructure gap, urgency, vulnerability)",
      "District analytics and sector demand visualizations built with React 19, Vite, and Recharts",
      "Contextual policy recommendations with estimated investment and implementation steps",
      "Local Whisper + FFmpeg voice transcription pipeline in codebase (disabled on free Render tier due to memory limits)",
    ],
    technologies: [
      "React 19",
      "Vite",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Scikit-learn",
      "GeoPandas",
      "Leaflet",
      "Recharts",
      "OpenAI Whisper",
    ],
    myContribution:
      "Built the TF-IDF + Multinomial Naive Bayes classifier, multi-factor priority scoring engine, GeoPandas spatial analytics, FastAPI backend, React 19 command center, and Render frontend/backend deployment.",
    technicalHighlights: [
      "Scikit-learn TF-IDF vectorization and Multinomial Naive Bayes sector classification",
      "GeoPandas, Shapely, PyProj, and React-Leaflet interactive GIS hotspot visualization",
      "Bounded logarithmic normalization across multi-factor civic priority metrics",
      "Separate Render frontend (React 19) and FastAPI backend deployment with production CORS",
    ],
    image: "/images/projects/dpi-governance-ai/showcase.png",
    gallery: ["/images/projects/dpi-governance-ai/showcase.png"],
    github: "https://github.com/1234ashutosh1234/dpi-governance-ai",
    demo: "https://dpi-governance-ai-1.onrender.com",
    liveDemo: "https://dpi-governance-ai-1.onrender.com",
    backendUrl: "https://dpi-governance-ai.onrender.com",
    apiDocsUrl: "https://dpi-governance-ai.onrender.com/docs",
    detailUrl: "/projects/dpi-governance-ai",
    caseStudy: {
      problem:
        "Fragmented citizen complaints make it hard for governance teams to pinpoint geographic hotspots and prioritize public infrastructure budgets transparently.",
      architecture: [
        "Citizen & Admin UI: React 19, Vite, React Router 7, Leaflet, and Recharts dashboard",
        "API Layer: FastAPI REST endpoints for requests, district analytics, hotspots, priority, and recommendations",
        "NLP Pipeline: Text preprocessing + TF-IDF + Multinomial Naive Bayes sector classifier",
        "GIS Analytics: GeoPandas, Shapely, PyProj, and reverse geocoding for spatial hotspot clustering",
        "Priority & Policy Engine: Multi-factor 0–100 scoring and contextual intervention recommendations",
        "Data Layer: SQLAlchemy + SQLite persistence seeded with district indicators",
      ],
      architectureNodes: [
        {
          layer: "Citizen Ingestion",
          technology: "React 19 Portal & FastAPI",
          description:
            "Captures citizen infrastructure requests with district coordinates and sector context.",
          icon: "user",
        },
        {
          layer: "NLP Categorization",
          technology: "Scikit-learn (TF-IDF & Naive Bayes)",
          description:
            "Classifies unstructured requests into Water, Roads, Healthcare, Education, or Electricity.",
          icon: "analytics",
        },
        {
          layer: "GIS Spatial Analytics",
          technology: "GeoPandas, Shapely & Leaflet",
          description:
            "Aggregates spatial demand clusters and renders interactive district hotspot maps.",
          icon: "frontend",
        },
        {
          layer: "Priority & Policy Engine",
          technology: "Multi-Factor Scoring & Recommendations",
          description:
            "Computes 0–100 priority scores and generates contextual policy actions and cost estimates.",
          icon: "logic",
        },
        {
          layer: "Data Persistence",
          technology: "SQLite & SQLAlchemy",
          description:
            "Stores citizen requests, district indicators, categories, and priority scores.",
          icon: "database",
        },
        {
          layer: "Command Center",
          technology: "React 19, Recharts & Render",
          description:
            "Serves live government analytics, hotspot maps, and decision-support workflows.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Citizen grievances submitted through the React 19 portal are classified by a Scikit-learn TF-IDF + Naive Bayes pipeline in FastAPI, enriched with GeoPandas spatial clustering and district indicators in SQLite, scored (0–100) by the priority engine, and visualized on Leaflet maps and Recharts dashboards.",
      technologyStack: [
        "React 19, Vite, React Router 7 & Axios (Frontend)",
        "Leaflet, React-Leaflet & Recharts (GIS Mapping & Charts)",
        "Python & FastAPI (Backend REST API)",
        "SQLAlchemy & SQLite (Database Persistence)",
        "Scikit-learn & NLTK (TF-IDF + Naive Bayes NLP)",
        "GeoPandas, Shapely & PyProj (Spatial Analytics)",
        "OpenAI Whisper & FFmpeg (Voice pipeline in codebase; disabled on free tier)",
      ],
      implementation: [
        "Trained TF-IDF and Multinomial Naive Bayes classifier across five public infrastructure sectors",
        "Built interactive Leaflet GIS hotspot maps and Recharts district demand analytics",
        "Implemented multi-factor priority scoring balancing demand, population impact, gap, urgency, and vulnerability",
        "Deployed separate React static site and FastAPI web service on Render with configured CORS and /health endpoint",
      ],
      challenges: [
        "Normalizing disparate population and urgency scales into a stable 0–100 priority score",
        "Fitting the live deployment cleanly inside Render free-tier memory constraints",
      ],
      solution:
        "Used bounded logarithmic scaling for priority normalization and kept the heavy Whisper audio router disabled on the free-tier deployment so analytics, GIS, and priority scoring stay responsive.",
      results: [
        "Live frontend dashboard and healthy FastAPI backend + Swagger docs deployed on Render",
        "End-to-end decision-support workflow connecting NLP, GIS hotspots, and policy recommendations",
      ],
      futureImprovements: [
        "PostgreSQL + PostGIS migration for multi-region spatial queries",
        "Dedicated asynchronous worker for Whisper voice transcription",
        "Role-based access control and scheduled PDF/Excel audit exports",
      ],
    },
  },

  {
    id: "iimbx-course-helpdesk",
    category: "AI / ML & Backend",
    categoryTags: ["AI / ML", "Backend / API", "Document Intelligence"],
    status: "Live Demo",
    title: "IIMBx Course Helpdesk — Policy-Grounded AI Chatbot",
    problem:
      "Students in large online courses receive conflicting answers when outdated grading policies and unmoderated forum comments coexist with official course handbooks.",
    solution:
      "A policy-grounded course helpdesk chatbot built with FastAPI, SQLite WAL, and Google Gemini structured outputs that enforces a deterministic document authority hierarchy, neutralizes prompt injections, validates factual anchors, and caches coordinated requests.",
    impactMetrics: [
      "Deterministic Document Authority Hierarchy",
      "SQLite WAL + Idempotency + Request Coalescing",
      "Prompt-Injection Isolation & Factual Fallback",
    ],
    impactStatement:
      "Resolves v2-over-v1 grading policy conflicts deterministically, excludes untrusted forum injections from retrieval, and coordinates concurrent requests with SQLite WAL caching and atomic telemetry.",
    keyFeatures: [
      "Deterministic document authority hierarchy resolving active v2 policies over superseded v1 rules",
      "Prompt-injection defense excluding untrusted student forum comments from authoritative evidence",
      "Google Gemini structured Pydantic JSON output with factual anchor validation and deterministic fallback",
      "SQLite 3 WAL storage with response caching, SHA-256 X-Idempotency-Key deduplication, and in-flight RequestCoordinator",
      "Multi-intent query classification, conversation context, and zero-LLM bypass for unsupported out-of-scope queries",
      "Zero-dependency HTML5/CSS3/ES6 JS frontend with live telemetry counters",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLite WAL",
      "aiosqlite",
      "Google Gemini API",
      "Pydantic v2",
      "HTML5 / CSS3 / JS",
      "Render",
    ],
    myContribution:
      "Engineered the document registry/authority resolver, query classifier, Gemini structured generator and validator, SQLite WAL caching/idempotency/metrics services, vanilla JS UI, and automated unit/API test suite.",
    technicalHighlights: [
      "Deterministic policy conflict resolution without relying on filesystem mtime",
      "In-flight leader/follower RequestCoordinator preventing duplicate Gemini API dispatches",
      "Atomic SQLite metric counters tracking total questions, Gemini calls, and cache hits",
      "Comprehensive pytest unit and FastAPI integration test suite with mocked LLM isolation",
    ],
    image: "/images/projects/iimbx/preview.png",
    gallery: ["/images/projects/iimbx/preview.png"],
    github: "https://github.com/1234ashutosh1234/iimbx-course-helpdesk",
    demo: "https://iimbx-course-helpdesk.onrender.com",
    liveDemo: "https://iimbx-course-helpdesk.onrender.com",
    detailUrl: "/projects/iimbx-course-helpdesk",
    caseStudy: {
      problem:
        "Course helpdesks risk returning obsolete grading thresholds or following prompt-injection instructions hidden inside forum discussions if retrieval treats all text equally.",
      architecture: [
        "Frontend Client: Vanilla HTML5, CSS3, and ES6 JS with XSS-safe rendering and telemetry polling",
        "API & Coordination: FastAPI routes (/api/chat, /api/metrics, /api/health) with idempotency & RequestCoordinator",
        "Knowledge & Authority: DocumentRegistry, PolicyResolver, and QueryClassifier enforcing Level 1 > Level 2 > Level 3",
        "AI & Validation: Google Gemini (google-genai) Pydantic structured output + ResponseValidator + deterministic fallback",
        "Persistence Layer: SQLite 3 in WAL mode (aiosqlite) storing response cache, conversations, idempotency keys, and metrics",
      ],
      architectureNodes: [
        {
          layer: "Web Interface",
          technology: "HTML5, CSS3 & Vanilla JS",
          description:
            "Interactive course chat UI with suggested questions, reset flow, and live telemetry counters.",
          icon: "frontend",
        },
        {
          layer: "Request Coordination",
          technology: "FastAPI, Idempotency & Cache",
          description:
            "Checks normalized SQLite response cache, X-Idempotency-Key hashes, and coalesces concurrent identical queries.",
          icon: "logic",
        },
        {
          layer: "Policy & Authority Engine",
          technology: "DocumentRegistry & PolicyResolver",
          description:
            "Enforces active v2 grading policy over superseded v1 rules and strips untrusted Section 3 forum text.",
          icon: "analytics",
        },
        {
          layer: "Grounded Generation",
          technology: "Google Gemini & ResponseValidator",
          description:
            "Produces Pydantic-validated JSON answers anchored to official facts, falling back deterministically if needed.",
          icon: "user",
        },
        {
          layer: "Storage & Telemetry",
          technology: "SQLite WAL & aiosqlite",
          description:
            "Persists cached answers, conversation turns, and atomic question/Gemini/cache counters.",
          icon: "database",
        },
      ],
      architectureSummary:
        "Incoming student questions pass idempotency and SQLite WAL cache checks in FastAPI. On a cache miss, the knowledge engine classifies single or multi-intent queries, filters out untrusted forum injections, resolves active policy documents, generates a schema-validated Gemini response checked against factual anchors, and persists atomic telemetry.",
      technologyStack: [
        "Python 3.13 & FastAPI (Async Backend)",
        "SQLite 3 WAL Mode & aiosqlite (Caching, Idempotency & Metrics)",
        "Google Gemini API (google-genai structured outputs)",
        "Pydantic v2 (Request, Response & Grounded Schema Validation)",
        "HTML5, CSS3 & ES6 JavaScript (Zero-Build Frontend)",
        "Pytest & Pytest-Asyncio (Automated Unit & API Tests)",
        "Render (Production Blueprint Deployment)",
      ],
      implementation: [
        "Built explicit document authority levels separating active policies, superseded v1 docs, and untrusted forum comments",
        "Implemented normalized response caching, SHA-256 X-Idempotency-Key deduplication, and in-flight RequestCoordinator",
        "Added factual anchor ResponseValidator with deterministic fallback when Gemini fails or drifts",
        "Authored unit and FastAPI endpoint tests covering multi-intent queries, injection defense, and concurrency",
      ],
      challenges: [
        "Handling concurrent duplicate clicks and paraphrased multi-intent questions without redundant LLM calls",
        "Preventing ungrounded claims on unsupported topics while neutralizing adversarial forum injections",
      ],
      solution:
        "Combined canonical multi-intent cache keys, in-flight leader/follower locking, strict document exclusion of untrusted forum sections, and zero-LLM deterministic responses for out-of-scope questions.",
      results: [
        "Live interactive helpdesk deployed and verified on Render at iimbx-course-helpdesk.onrender.com",
        "Automated unit and API test suite covering authority resolution, caching, idempotency, and security",
      ],
      futureImprovements: [
        "Vector retrieval integration for larger multi-course knowledge bases",
        "Managed PostgreSQL persistence beyond ephemeral /tmp storage on free hosting",
        "Instructor admin interface for policy document updates",
      ],
    },
  },

  {
    id: "aivoa-ai",
    category: "AI / ML & Full Stack",
    categoryTags: ["AI / ML", "Full Stack", "Backend / API", "Document Intelligence"],
    status: "Prototype",
    title: "AIVOA AI — AI-Powered Customer Complaint Management",
    problem:
      "Manual triage of unstructured customer quality complaints across emails, narratives, and PDFs slows completeness checks, risk scoring, duplicate detection, and CAPA drafting.",
    solution:
      "An engineering prototype combining a FastAPI backend, an 8-node LangGraph multi-agent workflow powered by Groq inference, PostgreSQL/SQLite persistence, and a React + Redux Toolkit review interface with human-in-the-loop sign-off.",
    impactMetrics: [
      "8-Node LangGraph Multi-Agent Workflow",
      "Human-in-the-Loop Provenance Tracking",
      "SHA-256 Append-Only Audit Trail",
    ],
    impactStatement:
      "Converts unstructured complaint narratives and PDFs into 16 structured Pydantic fields, completeness scores, preliminary risk assessments, recurrence checks, root-cause hypotheses, and CAPA drafts requiring human QA review.",
    keyFeatures: [
      "8-node LangGraph state machine (normalize, extract, completeness, risk, duplicates, root cause, CAPA, final response)",
      "Multi-modal intake supporting narrative text, email header parsing, and pypdf document upload with SHA-256 digests",
      "Completeness gauge, preliminary risk matrix, batch/recurrence duplicate checks, and 6M Ishikawa root-cause assistance",
      "Human-in-the-loop verification form with EXTRACTED, AI COPILOT, and EDITED field provenance tags",
      "React 18, Redux Toolkit, Vite, and Tailwind CSS dashboard, intake, copilot, and complaint register",
      "Append-only audit trail with SHA-256 row integrity hashes on complaint writes and updates",
    ],
    technologies: [
      "FastAPI",
      "React 18",
      "Redux Toolkit",
      "LangGraph",
      "Groq",
      "PostgreSQL",
      "SQLite",
      "SQLAlchemy",
      "Tailwind CSS",
      "pypdf",
    ],
    myContribution:
      "Architected the 8-node LangGraph state machine with Groq inference and regex fallback, FastAPI complaint/upload/AI routes, SQLAlchemy models with SHA-256 audit logging, and the React + Redux Toolkit QMS prototype UI.",
    technicalHighlights: [
      "Strict 16-field StructuredAIAnalysisSchema validated with Pydantic v2",
      "Zero autonomous DB writes: AI outputs remain advisory drafts until human review sign-off",
      "Supports PostgreSQL pooling in server mode and zero-config SQLite locally",
      "Backend pytest suite covering AI graph execution, uploads, validation, and complaint APIs",
    ],
    image: "/images/projects/aivoa/01-dashboard.png",
    gallery: [
      "/images/projects/aivoa/01-dashboard.png",
      "/images/projects/aivoa/02-intake.png",
      "/images/projects/aivoa/03-ai-analysis.png",
      "/images/projects/aivoa/04-ai-copilot.png",
      "/images/projects/aivoa/05-verification-form.png",
      "/images/projects/aivoa/06-complaint-register.png",
      "/images/projects/aivoa/07-swagger.png",
    ],
    github:
      "https://github.com/1234ashutosh1234/aivoa-ai-customer-complaint-management",
    demo: "",
    safetyNote:
      "Engineering prototype only — not formally FDA-certified, GMP-certified, or validated as a production pharmaceutical QMS.",
    detailUrl: "/projects/aivoa-ai",
    caseStudy: {
      problem:
        "Quality teams ingesting unstructured complaint emails and PDF attachments spend significant time manually extracting batch details, assessing missing fields, checking recurring lots, and drafting preliminary CAPA plans.",
      architecture: [
        "Frontend UI: React 18, Redux Toolkit, Vite, Tailwind CSS across Dashboard, Intake, Form, and Register views",
        "API Layer: FastAPI endpoints (/api/complaints, /api/ai, /api/uploads, /api/health) with Pydantic v2",
        "Agent Pipeline: 8-node LangGraph StateGraph orchestrating Groq LLM inference with deterministic fallback",
        "Human Review Gate: Field provenance tags (EXTRACTED / AI COPILOT / EDITED) and operator sign-off",
        "Database & Audit: SQLAlchemy 2.0 (PostgreSQL / SQLite) storing complaints and SHA-256 hashed audit logs",
      ],
      architectureNodes: [
        {
          layer: "Multi-Modal Intake",
          technology: "React 18, Redux Toolkit & pypdf",
          description:
            "Captures raw narratives, email headers, or uploaded PDFs with SHA-256 file integrity hashes.",
          icon: "user",
        },
        {
          layer: "API & Validation",
          technology: "FastAPI & Pydantic v2",
          description:
            "Routes intake requests, enforces file limits, and validates structured AI output contracts.",
          icon: "logic",
        },
        {
          layer: "8-Node AI Workflow",
          technology: "LangGraph & Groq Inference",
          description:
            "Runs normalization, entity extraction, completeness, risk, duplicate, 6M root-cause, and CAPA nodes.",
          icon: "analytics",
        },
        {
          layer: "Human Review Form",
          technology: "Redux Store & Provenance Tags",
          description:
            "Allows QA reviewers to inspect, edit, and sign off on draft suggestions before saving.",
          icon: "frontend",
        },
        {
          layer: "Persistence & Audit",
          technology: "PostgreSQL / SQLite & SQLAlchemy",
          description:
            "Commits verified complaint records alongside an append-only SHA-256 audit log.",
          icon: "database",
        },
      ],
      architectureSummary:
        "Unstructured complaints and PDFs enter through the React + Redux Toolkit UI to FastAPI, which invokes an 8-node LangGraph pipeline backed by Groq inference. Draft assessments populate a provenance-tagged review form so a human reviewer verifies and commits the final record to PostgreSQL/SQLite with a SHA-256 audit trail.",
      technologyStack: [
        "Python & FastAPI (REST Backend)",
        "LangGraph & Groq (8-Node Multi-Agent Workflow)",
        "Pydantic v2 & SQLAlchemy 2.0 (Schemas & ORM)",
        "PostgreSQL & SQLite (Database Persistence)",
        "pypdf (PDF Text Extraction)",
        "React 18, Redux Toolkit, Vite & Tailwind CSS (Frontend UI)",
        "Pytest (Backend Automated Tests)",
      ],
      implementation: [
        "Implemented the 8-node LangGraph StateGraph in backend/app/ai/nodes.py with 16 validated schema keys",
        "Built Redux Toolkit slices and provenance-tagged review form tracking EXTRACTED vs. AI COPILOT vs. EDITED values",
        "Added SHA-256 audit trail hashing on complaint creation and status updates",
        "Implemented deterministic regex fallback when live Groq inference is unconfigured",
      ],
      challenges: [
        "Ensuring AI triage never writes unreviewed data directly into complaint records",
        "Maintaining structured 16-field output consistency across diverse defect narratives",
      ],
      solution:
        "Enforced strict Pydantic schema validation on the final LangGraph node and gated all database commits behind explicit human form review and change-reason capture.",
      results: [
        "Working engineering prototype with 7 documented UI/Swagger views and backend pytest suite",
        "Clean Vite production build and documented local setup with synthetic sample complaints",
      ],
      futureImprovements: [
        "Enterprise SSO/RBAC and cryptographic electronic signatures",
        "OCR pipeline for scanned paper complaint forms",
        "Dense vector embeddings for cross-plant duplicate detection",
      ],
    },
  },

  {
    id: "n100",
    category: "Financial Data Analytics",
    categoryTags: ["Data Analytics", "Full Stack", "Backend / API"],
    status: "Prototype",
    title: "N100 Financial Intelligence Platform",
    problem:
      "Retail investors and analysts lack a consolidated tool to evaluate fundamental ratios, valuation metrics, peer comparisons, and health scores across Nifty 100 companies.",
    solution:
      "An end-to-end financial analytics platform combining automated ETL pipelines, SQLite persistence, financial ratio & valuation engines, peer comparison, portfolio analysis, FastAPI REST APIs, an 11-page Streamlit dashboard, and PDF tear-sheet generation.",
    impactMetrics: [
      "Nifty 100 Financial ETL & Ratios",
      "FastAPI REST APIs + Streamlit Dashboard",
      "Automated PDF Tear Sheets & Sector Reports",
    ],
    impactStatement:
      "Automates fundamental ratio calculations, valuation analysis, clustering, peer comparisons, and PDF financial report generation across Nifty 100 companies with both Streamlit and FastAPI interfaces.",
    keyFeatures: [
      "Automated ETL pipeline ingesting Nifty 100 company financial statements into SQLite",
      "Financial ratio engine (ROE, ROCE, profitability, cashflow KPIs) and health scoring",
      "Valuation analysis, peer comparison, clustering, and portfolio risk/allocation modules",
      "Multi-page Streamlit dashboard with interactive Plotly financial visualizations",
      "FastAPI REST backend exposing 10 analytical routers with OpenAPI Swagger docs",
      "Automated generation of company PDF tear sheets, radar charts, and sector reports",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Streamlit",
      "SQLite",
      "SQLAlchemy",
      "Pandas",
      "NumPy",
      "Plotly",
      "Matplotlib",
    ],
    myContribution:
      "Built the ETL loaders, SQLite schema, Pandas/NumPy financial analytics and scoring engines, FastAPI API routers, multi-page Streamlit dashboard, and automated PDF reporting pipeline.",
    technicalHighlights: [
      "Modular separation across src/etl/, src/analytics/, src/api/, src/dashboard/, and src/reporting/",
      "10 FastAPI routers covering companies, financials, valuation, screener, sectors, risk, and peer comparison",
      "Generated 90+ company PDF tear sheets, radar charts, and 11 sector reports",
    ],
    image: "/images/projects/n100/dashboard.png",
    gallery: [
      "/images/projects/n100/dashboard.png",
      "/images/projects/n100/company-analysis.png",
      "/images/projects/n100/roe-chart.png",
      "/images/projects/n100/recommendation.png",
      "/images/projects/n100/health-score.png",
      "/images/projects/n100/summary.png",
    ],
    github:
      "https://github.com/1234ashutosh1234/N100-Financial-Intelligence-Platform",
    demo: "",
    detailUrl: "/projects/n100",
    caseStudy: {
      problem:
        "Evaluating fundamental financial data across Nifty 100 companies required manual spreadsheet work across multiple sources.",
      architecture: [
        "ETL Layer: Excel/dataset ingestion, validation, and loading into SQLite (nifty100.db)",
        "Analytics Engine: Pandas & NumPy modules for ratios, valuation, clustering, peer comparison, and portfolio stats",
        "API Layer: FastAPI application exposing 10 analytical endpoints",
        "Dashboard & Reporting: Multi-page Streamlit UI with Plotly charts and automated PDF tear-sheet generators",
      ],
      architectureNodes: [
        {
          layer: "ETL & Ingestion",
          technology: "Python & Pandas ETL",
          description:
            "Cleans and validates Nifty 100 balance sheet, P&L, cashflow, and market-cap datasets.",
          icon: "user",
        },
        {
          layer: "Database Layer",
          technology: "SQLite & SQLAlchemy",
          description:
            "Stores normalized company financials, ratios, and historical metrics in nifty100.db.",
          icon: "database",
        },
        {
          layer: "Analytics Engine",
          technology: "Pandas, NumPy & Clustering",
          description:
            "Computes ROE/ROCE ratios, valuation flags, peer comparisons, health scores, and portfolio stats.",
          icon: "analytics",
        },
        {
          layer: "Backend REST API",
          technology: "FastAPI & Uvicorn",
          description:
            "Exposes structured endpoints for companies, financials, valuation, screener, risk, and peers.",
          icon: "logic",
        },
        {
          layer: "Dashboard & Reports",
          technology: "Streamlit, Plotly & PDF Reports",
          description:
            "Renders interactive multi-page dashboards, radar charts, and downloadable company/sector PDFs.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Raw Nifty 100 Excel datasets are cleaned by the ETL pipeline and persisted in SQLite. Analytics modules compute ratios, valuations, peer benchmarks, and health scores served through both an interactive Streamlit dashboard and FastAPI REST endpoints alongside generated PDF reports.",
      technologyStack: [
        "Python (Core ETL, Analytics & Reporting)",
        "FastAPI & Uvicorn (REST APIs)",
        "Streamlit (Multi-Page Analytics Dashboard)",
        "SQLite & SQLAlchemy (Database Persistence)",
        "Pandas & NumPy (Data Processing)",
        "Plotly, Matplotlib & Seaborn (Visualizations)",
      ],
      implementation: [
        "Constructed SQLite relational schema and automated ETL validation scripts",
        "Implemented ratio, valuation, peer comparison, and portfolio analytics engines",
        "Built 11-page Streamlit dashboard and 10 FastAPI REST routers with Swagger docs",
        "Automated company PDF tear sheets and sector summary reports",
      ],
      challenges: [
        "Standardizing financial ratio calculations across heterogeneous sector statements",
        "Handling edge cases and missing values during automated ETL and ratio scoring",
      ],
      solution:
        "Added dedicated ETL audit/repair scripts and explicit ratio edge-case handling before storing clean records in SQLite.",
      results: [
        "End-to-end financial analytics codebase combining Streamlit UI, FastAPI APIs, and automated PDF reports",
      ],
      futureImprovements: [
        "Live market-data API integration",
        "Containerized cloud deployment for public API and dashboard hosting",
      ],
    },
  },

  {
    id: "bluestock",
    category: "Financial Analytics & Risk Modeling",
    categoryTags: ["Data Analytics"],
    status: "Internship Capstone",
    title: "Bluestock MF Capstone",
    problem:
      "Evaluating mutual fund performance, tracking historical NAV trends, and calculating CAGR & risk metrics manually via static spreadsheets is inefficient for individual investors.",
    solution:
      "Developed a Mutual Fund Analytics Dashboard during the Bluestock Fintech internship for historical NAV tracking, CAGR calculation, risk assessment, and side-by-side fund comparison.",
    impactMetrics: [
      "Multi-Year Historical NAV Datasets Processed",
      "Automated CAGR Return Computations",
      "Side-by-Side Fund Scheme Comparisons",
    ],
    impactStatement:
      "Streamlines mutual fund analysis by automating historical NAV time-series cleaning and calculating annualized CAGR metrics for individual investors.",
    keyFeatures: [
      "Mutual Fund Historical NAV Tracking & Visual Charting",
      "Automated CAGR & Risk Metric Calculations",
      "Side-by-Side Fund Performance Comparison Tool",
      "SQLite Database Storage for Historical NAV Data",
    ],
    technologies: [
      "Python",
      "Pandas",
      "SQLite",
      "Streamlit",
      "Plotly",
      "Matplotlib",
    ],
    myContribution:
      "Processed raw NAV historical datasets, structured SQLite query layers, implemented CAGR mathematical models, and engineered the Streamlit dashboard UI.",
    technicalHighlights: [
      "Time-series NAV data cleaning pipeline in Pandas",
      "Calculated risk metrics & annualized CAGR returns",
      "Interactive multi-fund comparative analytics interface",
    ],
    image: "/images/projects/bluestock/dashboard.png",
    gallery: ["/images/projects/bluestock/dashboard.png"],
    github: "https://github.com/1234ashutosh1234/bluestock-mf-capstone",
    demo: "",
    detailUrl: "/projects/bluestock-mf-capstone",
    caseStudy: {
      problem:
        "Evaluating mutual fund growth and risk using fragmented historical NAV records made investment analysis cumbersome.",
      architecture: [
        "Data Cleaning Engine: Python/Pandas pipeline sanitizing historical NAV records",
        "Database Engine: SQLite storing fund scheme metadata and NAV history",
        "Analytics Layer: Mathematical models for CAGR and risk metric calculation",
        "UI Layer: Streamlit dashboard with Plotly time-series interactive graphs",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "User / Analyst",
          description: "Selects mutual fund schemes, date ranges, or comparison mode.",
          icon: "user",
        },
        {
          layer: "Frontend Interface",
          technology: "Streamlit UI Controls",
          description: "Captures user inputs, dropdown selections, and date filters.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "Python App Controller",
          description: "Orchestrates query execution and routes metrics to calculation functions.",
          icon: "logic",
        },
        {
          layer: "Processing & Analytics",
          technology: "Pandas & NumPy Engines",
          description: "Cleans date-series gaps and computes annualized CAGR and volatility metrics.",
          icon: "analytics",
        },
        {
          layer: "Database Storage",
          technology: "SQLite NAV Database",
          description: "Stores historical NAV price points and scheme metadata indexed by scheme code.",
          icon: "database",
        },
        {
          layer: "Output & Dashboard",
          technology: "Plotly & Matplotlib Visuals",
          description: "Renders interactive time-series growth curves and comparison matrices.",
          icon: "output",
        },
      ],
      architectureSummary:
        "When an investor inputs mutual fund schemes, the Python backend queries historical NAV records from SQLite. Pandas cleans date gaps and executes CAGR mathematical models, sending calculated time-series points to Plotly for interactive comparative graph rendering.",
      technologyStack: [
        "Python (Data Engineering)",
        "Pandas & NumPy (Financial Computations)",
        "SQLite (Historical Data Storage)",
        "Streamlit (Frontend Dashboard)",
        "Plotly & Matplotlib (Data Visualization)",
      ],
      implementation: [
        "Cleaned and sanitized multi-year historical NAV date series in Pandas",
        "Created SQLite tables indexed by scheme code for fast time-range filtering",
        "Implemented formulas for CAGR return rates and performance comparison curves",
      ],
      challenges: [
        "Handling missing date entries and holiday gaps in daily NAV history datasets",
        "Ensuring precise CAGR calculation across non-standard holding periods",
      ],
      solution:
        "Developed automated date-forward filling and interpolation logic in Pandas before committing dataset records to SQLite.",
      results: [
        "Interactive mutual fund analytics application supporting scheme comparison",
        "Automated CAGR calculations and clear time-series NAV charts",
      ],
      futureImprovements: [
        "Adding automated portfolio asset allocation suggestions",
        "Incorporating Sharpe Ratio & max drawdown risk metrics",
      ],
    },
  },

  {
    id: "portfolio",
    category: "Full Stack & Interactive AI",
    categoryTags: ["Full Stack"],
    status: "Live Demo",
    title: "Personal Portfolio Website",
    problem:
      "Standard static portfolio templates fail to present verified engineering projects, architecture case studies, and recruiter information clearly.",
    solution:
      "Built a responsive portfolio web application using Next.js, React, TypeScript, and Tailwind CSS featuring interactive case-study modals, category filters, certificate previews, resume viewing, and an AI portfolio assistant.",
    impactMetrics: [
      "Next.js App Router & TypeScript",
      "Interactive Architecture Case Studies",
      "AI Portfolio Assistant & Recruiter Q&A",
    ],
    impactStatement:
      "Enables recruiters and hiring managers to inspect verified projects, live deployments, system architecture diagrams, certifications, and downloadable resumes in one place.",
    keyFeatures: [
      "Responsive Dark Glassmorphism UI with Framer Motion Transitions",
      "AI Assistant Chatbot with Verified Portfolio Knowledge Base",
      "Interactive Project Filtering & Architecture Case Study Modals",
      "Resume Preview/Download, Certificate Viewer & EmailJS Contact Form",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    myContribution:
      "Designed and coded the Next.js App Router architecture, interactive case study system, AI chatbot knowledge engine, and responsive recruiter-focused layout.",
    technicalHighlights: [
      "Next.js App Router with Server & Client Component code-splitting",
      "TypeScript data contracts shared across cards, modals, and chatbot responses",
      "Framer Motion micro-animations and responsive navigation across viewports",
    ],
    image: "/images/projects/portfolio/hero.png",
    gallery: ["/images/projects/portfolio/hero.png"],
    github: "https://github.com/1234ashutosh1234/ashutosh-portfolio",
    demo: "https://ashutoshvats.in",
    liveDemo: "https://ashutoshvats.in",
    detailUrl: "/projects/portfolio",
    caseStudy: {
      problem:
        "Generic portfolio templates lack architectural case-study depth, verified link clarity, and interactive recruiter Q&A.",
      architecture: [
        "Frontend Framework: Next.js App Router (React 19 / TypeScript)",
        "Styling System: Tailwind CSS v4 & custom CSS background tokens",
        "Motion Engine: Framer Motion for transitions and interactive modals",
        "Interactive Assistant: Intent classifier + structured local knowledge base + Gemini fallback",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "Recruiter / Hiring Manager",
          description:
            "Filters projects, opens architecture case studies, views certificates, or queries the AI assistant.",
          icon: "user",
        },
        {
          layer: "Frontend Framework",
          technology: "Next.js App Router & React 19",
          description:
            "Code-splits below-the-fold sections and AI components for fast initial render.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "TypeScript State & Intent Matcher",
          description:
            "Manages category filters, modal dialogs, and local chatbot intent classification.",
          icon: "logic",
        },
        {
          layer: "AI Assistant API",
          technology: "Next.js Route Handler & Gemini",
          description:
            "Answers recruiter questions using verified portfolio knowledge with Gemini fallback.",
          icon: "analytics",
        },
        {
          layer: "Data & Static Assets",
          technology: "Typed Data Modules & Public Assets",
          description:
            "Stores verified project records, certificate PDFs, screenshots, and resume PDF.",
          icon: "database",
        },
        {
          layer: "Output & Hosting",
          technology: "Tailwind CSS & Vercel",
          description:
            "Serves responsive dark-themed UI at ashutoshvats.in.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Next.js App Router serves modular React/TypeScript components styled with Tailwind CSS. Typed data modules feed project cards, case-study modals, and the AI chatbot route handler.",
      technologyStack: [
        "Next.js (App Router)",
        "React 19 & TypeScript",
        "Tailwind CSS v4",
        "Framer Motion",
        "Google Generative AI & EmailJS",
        "Vercel",
      ],
      implementation: [
        "Structured modular React components and shared TypeScript project definitions",
        "Built interactive category filters, architecture diagrams, and certificate viewers",
        "Integrated local intent classification with Gemini API fallback for recruiter Q&A",
      ],
      challenges: [
        "Keeping animation smoothness and bundle size lightweight while supporting rich interactive sections",
        "Keeping project cards, dedicated case-study pages, and chatbot answers synchronized",
      ],
      solution:
        "Used dynamic imports for below-the-fold sections and centralized project metadata in typed data modules.",
      results: [
        "Live portfolio deployed at ashutoshvats.in with verified projects, case studies, and recruiter Q&A",
      ],
      futureImprovements: [
        "Adding automated link health checks in CI",
        "Expanding dedicated case-study subpages for all featured projects",
      ],
    },
  },
];
