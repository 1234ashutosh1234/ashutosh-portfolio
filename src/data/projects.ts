import { ArchitectureNode } from "@/components/projects/TechnicalArchitecture";

export type ProjectStatus =
  | "Live Demo"
  | "Prototype"
  | "In Development"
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
  featuredLead?: boolean;
  id: string;
  title: string;
  problem: string;
  solution: string;
  impactMetric: string;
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
    id: "devflow",
    category: "Developer Tools & Security",
    categoryTags: ["Developer Tools", "Full Stack", "AI / ML", "Security & Testing"],
    status: "Live Demo",
    featuredLead: true,
    title: "DevFlow – AI-Assisted Code Review & Collaboration Platform",
    problem:
      "Manual GitHub pull request reviews are slow and can miss security, maintainability, or performance issues across multi-file diffs before merging.",
    solution:
      "Built full-stack app with JWT auth, Swagger REST APIs, HMAC-SHA256 webhook verification, and rule-based PR checks (security, performance). Containerized with Docker, added GitHub Actions CI, debugged startup race conditions, and deployed frontend/backend on Render.",
    impactMetric:
      "JWT auth, Swagger REST APIs, HMAC-SHA256 webhook verification, rule-based security & performance PR checks, Dockerized with GitHub Actions CI on Render.",
    impactMetrics: [
      "HMAC-SHA256 Webhook Verification",
      "JWT Auth & Swagger REST APIs",
      "Docker + GitHub Actions CI on Render",
    ],
    impactStatement:
      "Built full-stack app with JWT auth, Swagger REST APIs, HMAC-SHA256 webhook verification, and rule-based PR checks (security, performance), containerized with Docker and deployed on Render.",
    keyFeatures: [
      "JWT authentication, Swagger REST APIs, and HMAC-SHA256 GitHub webhook verification",
      "Rule-based PR checks covering security and performance across unified diffs",
      "Docker containerization, GitHub Actions CI, startup race-condition fixes, and Render deployment",
    ],
    technologies: [
      "React",
      "Vite",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
    ],
    myContribution:
      "Architected the React + Vite frontend, FastAPI + SQLAlchemy + PostgreSQL backend, JWT auth, HMAC-SHA256 webhook pipeline, Docker containers, GitHub Actions CI, and Render frontend/backend deployment.",
    technicalHighlights: [
      "JWT authentication and Swagger OpenAPI documentation",
      "HMAC-SHA256 GitHub webhook signature verification and GitHub API diff retrieval",
      "Containerized with Docker, automated via GitHub Actions CI, and debugged startup race conditions",
      "Deployed separate frontend and backend services on Render",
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
        "Software teams face slow feedback loops when relying solely on manual peer reviews, allowing subtle security and performance issues to slip into main branches.",
      architecture: [
        "Event Layer: GitHub Pull Request webhooks delivered over HTTPS",
        "Security Layer: HMAC-SHA256 webhook signature verification and JWT authentication",
        "Diff Layer: GitHub API diff retrieval and multi-file unified diff parsing",
        "Review Engine: Rule-based PR checks targeting security and performance findings",
        "Persistence Layer: PostgreSQL + SQLAlchemy storing users, repos, PRs, and review findings",
        "Ops & CI: Docker containerization, GitHub Actions CI, and Render frontend/backend deployment",
      ],
      architectureNodes: [
        {
          layer: "Event Ingestion",
          technology: "GitHub API & Webhooks",
          description:
            "Triggered on pull_request events with HMAC-SHA256 signature verification.",
          icon: "user",
        },
        {
          layer: "Security & API Gateway",
          technology: "FastAPI, JWT Auth & Swagger",
          description:
            "Validates webhook authenticity and exposes documented REST endpoints.",
          icon: "logic",
        },
        {
          layer: "Rule-Based Review Engine",
          technology: "Security & Performance Checks",
          description:
            "Parses multi-file diffs and flags security and performance issues.",
          icon: "analytics",
        },
        {
          layer: "Database Persistence",
          technology: "PostgreSQL & SQLAlchemy",
          description:
            "Stores structured reviews, findings, severity, and repository state.",
          icon: "database",
        },
        {
          layer: "CI & Deployment",
          technology: "React, Vite, Docker & GitHub Actions CI",
          description:
            "Containerized frontend/backend deployed on Render with CI verification.",
          icon: "output",
        },
      ],
      architectureSummary:
        "A GitHub pull-request event triggers a webhook verified via HMAC-SHA256 in FastAPI. DevFlow retrieves the diff via the GitHub API, runs rule-based security and performance checks, persists findings in PostgreSQL via SQLAlchemy, and surfaces results in the React + Vite dashboard.",
      technologyStack: [
        "React",
        "Vite",
        "FastAPI",
        "SQLAlchemy",
        "PostgreSQL",
        "GitHub API",
        "Webhooks (HMAC-SHA256)",
        "GitHub Actions CI",
        "Docker",
        "Render",
      ],
      implementation: [
        "Built full-stack app with JWT auth, Swagger REST APIs, and HMAC-SHA256 webhook verification",
        "Implemented rule-based PR checks covering security and performance",
        "Containerized services with Docker and added GitHub Actions CI pipelines",
        "Debugged startup race conditions and deployed frontend/backend on Render",
      ],
      challenges: [
        "Resolving database/service startup race conditions during container initialization",
        "Mapping unified diff offsets reliably for automated PR review findings",
      ],
      solution:
        "Added startup readiness handling, containerized with Docker, wired GitHub Actions CI, and deployed separate frontend/backend services on Render.",
      results: [
        "Live React + Vite frontend, FastAPI Swagger APIs, and PostgreSQL persistence on Render",
        "Automated security and performance PR checks backed by GitHub Actions CI",
      ],
      futureImprovements: [
        "Persistent async worker queue for high-volume PR bursts",
        "Custom repository-level rule thresholds",
      ],
    },
  },

  {
    id: "aivoa-ai",
    category: "Agentic AI & Workflow Automation",
    categoryTags: ["AI / ML", "Full Stack", "Security & Testing"],
    status: "Prototype",
    title: "PharmaGuard / AIVOA – AI Customer Complaint Management",
    problem:
      "Customer and regulated-domain complaint intake is manual and error-prone without structured extraction, deterministic human review gates, and verifiable audit trails.",
    solution:
      "Engineered an 8-node LangGraph workflow with Groq structured outputs, human-in-the-loop review, PostgreSQL audit trail, and 23 pytest API tests.",
    impactMetric:
      "8-node LangGraph workflow with Groq structured outputs, human-in-the-loop review, PostgreSQL audit trail, and 23 pytest API tests.",
    impactMetrics: [
      "8-Node LangGraph Workflow",
      "Groq Structured Outputs + HITL Review",
      "23 Pytest API Tests & PostgreSQL Audit Trail",
    ],
    impactStatement:
      "Engineered an 8-node LangGraph workflow with Groq structured outputs, human-in-the-loop review, PostgreSQL audit trail, and 23 pytest API tests.",
    keyFeatures: [
      "8-node LangGraph multi-step workflow powered by Groq structured outputs",
      "Human-in-the-loop verification form before finalizing complaint records",
      "PostgreSQL audit trail and 23 automated pytest API tests",
    ],
    technologies: [
      "React",
      "Redux Toolkit",
      "FastAPI",
      "LangGraph",
      "Groq API",
    ],
    myContribution:
      "Engineered the 8-node LangGraph workflow, Groq structured extraction integration, React + Redux Toolkit state machine UI, PostgreSQL audit logging, and 23 pytest API tests.",
    technicalHighlights: [
      "8-node stateful LangGraph workflow with Groq structured JSON outputs",
      "Redux Toolkit frontend managing intake, AI copilot, and human verification",
      "PostgreSQL persistence with immutable audit trail",
      "23 pytest API tests validating workflow endpoints and audit integrity",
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
      "Engineering prototype only — NOT FDA-certified, GMP-certified, or validated as a production pharmaceutical QMS.",
    detailUrl: "/projects/aivoa-ai",
    caseStudy: {
      problem:
        "High-stakes complaint management workflows require structured classification, root-cause support, and mandatory human sign-off rather than opaque black-box LLM output.",
      architecture: [
        "Frontend: React + Redux Toolkit dashboard, intake portal, and human verification UI",
        "API Layer: FastAPI REST backend with Swagger docs",
        "Agentic Engine: 8-node LangGraph workflow calling Groq API with structured outputs",
        "Audit & Persistence: PostgreSQL storing complaints, provenance, and audit trail",
        "Verification: 23 pytest API tests covering workflow states and validation",
      ],
      architectureNodes: [
        {
          layer: "Complaint Intake UI",
          technology: "React & Redux Toolkit",
          description:
            "Captures complaint intake details and manages multi-step review state.",
          icon: "user",
        },
        {
          layer: "API Layer",
          technology: "FastAPI REST Endpoints",
          description:
            "Validates payloads and orchestrates workflow execution and verification.",
          icon: "logic",
        },
        {
          layer: "Agentic Triage",
          technology: "8-Node LangGraph + Groq API",
          description:
            "Executes structured extraction, risk scoring, and CAPA drafting.",
          icon: "analytics",
        },
        {
          layer: "Audit Persistence",
          technology: "PostgreSQL Audit Trail",
          description:
            "Records human-in-the-loop sign-off and immutable audit logs.",
          icon: "database",
        },
        {
          layer: "Quality Assurance",
          technology: "23 Pytest API Tests",
          description:
            "Verifies endpoint contracts, schema bounds, and state transitions.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Incoming complaints enter the React + Redux Toolkit portal and trigger a FastAPI-hosted 8-node LangGraph workflow using Groq structured outputs. Every AI-extracted field goes through human-in-the-loop review and is recorded in a PostgreSQL audit trail verified by 23 pytest API tests.",
      technologyStack: [
        "React",
        "Redux Toolkit",
        "FastAPI",
        "LangGraph",
        "Groq API",
        "PostgreSQL",
        "Pytest",
      ],
      implementation: [
        "Engineered an 8-node LangGraph workflow with Groq structured outputs",
        "Built React + Redux Toolkit human-in-the-loop verification interface",
        "Implemented PostgreSQL audit trail persistence",
        "Wrote 23 pytest API tests covering workflow endpoints and error paths",
      ],
      challenges: [
        "Enforcing deterministic structured outputs across multi-step LLM nodes",
        "Preserving human-in-the-loop provenance alongside automated extraction",
      ],
      solution:
        "Constrained Groq responses to strict schemas inside an 8-node LangGraph state machine with explicit human verification gates and PostgreSQL audit logging.",
      results: [
        "End-to-end 8-node LangGraph complaint triage prototype",
        "23 passing pytest API tests and verifiable PostgreSQL audit trail",
      ],
      futureImprovements: [
        "Public cloud demo deployment with role-based access control",
        "Automated PDF regulatory report export",
      ],
    },
  },

  {
    id: "dpi-governance-ai",
    category: "NLP & Decision Support",
    categoryTags: ["AI / ML", "Data Analytics", "Full Stack"],
    status: "Live Demo",
    title: "DPI Governance AI – NLP & Decision Support Platform",
    problem:
      "Public infrastructure grievances arrive across unstructured channels, making it difficult for administrators to classify demand, detect hotspots, and prioritize interventions objectively.",
    solution:
      "Built TF-IDF + Naive Bayes grievance classification, multi-factor priority scoring, district analytics, and Leaflet hotspot maps on Render.",
    impactMetric:
      "TF-IDF + Naive Bayes grievance classification, multi-factor priority scoring, district analytics, and Leaflet hotspot maps deployed on Render.",
    impactMetrics: [
      "TF-IDF + Naive Bayes Classification",
      "Multi-Factor Priority Scoring",
      "District Analytics & Leaflet Hotspot Maps",
    ],
    impactStatement:
      "Built TF-IDF + Naive Bayes grievance classification, multi-factor priority scoring, district analytics, and Leaflet hotspot maps on Render.",
    keyFeatures: [
      "scikit-learn TF-IDF + Naive Bayes automated grievance classification",
      "Multi-factor priority scoring and district analytics engine",
      "Interactive Leaflet GIS hotspot maps deployed on Render",
    ],
    technologies: [
      "React",
      "FastAPI",
      "scikit-learn",
      "SQLite",
      "Leaflet",
    ],
    myContribution:
      "Built the scikit-learn TF-IDF + Naive Bayes classifier, multi-factor priority scoring engine, district analytics, FastAPI + SQLite backend, Leaflet hotspot maps, and Render deployment.",
    technicalHighlights: [
      "scikit-learn TF-IDF vectorization and Naive Bayes grievance classifier",
      "Multi-factor priority scoring across district infrastructure demand",
      "Interactive Leaflet hotspot visualization and district analytics",
      "FastAPI + SQLite backend and React frontend deployed on Render",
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
        "Frontend: React + Leaflet interactive GIS hotspot maps and district analytics",
        "API Layer: FastAPI REST endpoints for requests, analytics, hotspots, and scoring",
        "NLP Pipeline: scikit-learn TF-IDF + Naive Bayes grievance classifier",
        "Priority Engine: Multi-factor priority scoring across districts",
        "Data Layer: SQLite persistence seeded with district indicators",
      ],
      architectureNodes: [
        {
          layer: "Citizen Ingestion",
          technology: "React Portal & FastAPI",
          description:
            "Captures citizen infrastructure requests with district coordinates.",
          icon: "user",
        },
        {
          layer: "NLP Classification",
          technology: "scikit-learn (TF-IDF + Naive Bayes)",
          description:
            "Classifies unstructured grievances across infrastructure domains.",
          icon: "analytics",
        },
        {
          layer: "GIS Spatial Mapping",
          technology: "Leaflet Hotspot Maps",
          description:
            "Visualizes regional demand clusters and district hotspot maps.",
          icon: "frontend",
        },
        {
          layer: "Priority Engine",
          technology: "Multi-Factor Priority Scoring",
          description:
            "Computes objective priority rankings across district analytics.",
          icon: "logic",
        },
        {
          layer: "Data & Hosting",
          technology: "SQLite & Render",
          description:
            "Persists district grievances and serves live analytics on Render.",
          icon: "database",
        },
      ],
      architectureSummary:
        "Citizen grievances submitted through React are classified by a scikit-learn TF-IDF + Naive Bayes pipeline in FastAPI, persisted in SQLite, ranked by multi-factor priority scoring, and displayed via district analytics and Leaflet hotspot maps on Render.",
      technologyStack: [
        "React",
        "FastAPI",
        "scikit-learn",
        "TF-IDF",
        "Naive Bayes",
        "SQLite",
        "Leaflet",
        "Render",
      ],
      implementation: [
        "Built TF-IDF + Naive Bayes grievance classification pipeline in scikit-learn",
        "Implemented multi-factor priority scoring and district analytics endpoints",
        "Built interactive Leaflet hotspot maps in React",
        "Deployed frontend and FastAPI + SQLite backend on Render",
      ],
      challenges: [
        "Normalizing disparate population and urgency scales into stable priority scores",
        "Keeping spatial analytics responsive inside Render free-tier memory limits",
      ],
      solution:
        "Used bounded logarithmic normalization for priority scoring and lightweight SQLite + Leaflet rendering on Render.",
      results: [
        "Live React dashboard, FastAPI + SQLite backend, and Leaflet hotspot maps on Render",
        "Automated TF-IDF + Naive Bayes classification and district priority analytics",
      ],
      futureImprovements: [
        "PostgreSQL + PostGIS migration for larger regional datasets",
        "Scheduled district summary exports",
      ],
    },
  },

  {
    id: "careerpilot-ai",
    category: "RAG & Document Intelligence",
    categoryTags: ["AI / ML", "Full Stack"],
    status: "In Development",
    title: "CareerPilot AI – Full-Stack RAG & Document Intelligence",
    problem:
      "Generic LLM career tools hallucinate resume advice because they lack structured document parsing, section-aware retrieval, and grounded fallback guarantees.",
    solution:
      "Developed PDF/DOCX parsing, section-aware chunking, pgvector semantic retrieval, grounded fallbacks, Alembic migrations, and tests.",
    impactMetric:
      "PDF/DOCX parsing, section-aware chunking, pgvector semantic retrieval, grounded fallbacks, Alembic migrations, and automated tests.",
    impactMetrics: [
      "PDF/DOCX Section-Aware Chunking",
      "pgvector Semantic Retrieval + Grounded Fallbacks",
      "Alembic Migrations & Automated Tests",
    ],
    impactStatement:
      "Developed PDF/DOCX parsing, section-aware chunking, pgvector semantic retrieval, grounded fallbacks, Alembic migrations, and tests.",
    keyFeatures: [
      "PDF/DOCX resume parsing with section-aware chunking",
      "Sentence Transformers embeddings + PostgreSQL pgvector semantic retrieval",
      "Grounded fallbacks, Alembic schema migrations, and automated tests",
    ],
    technologies: [
      "React",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
    ],
    myContribution:
      "Built the React frontend, Python + FastAPI backend, PDF/DOCX parser, section-aware chunker, Sentence Transformers + pgvector retrieval pipeline, grounded fallbacks, Alembic migrations, and test suite.",
    technicalHighlights: [
      "PDF/DOCX ingestion and section-aware document chunking",
      "Sentence Transformers embeddings indexed in PostgreSQL + pgvector",
      "Grounded heuristic fallbacks when LLM APIs are unavailable",
      "Versioned Alembic migrations and automated backend tests",
    ],
    image: "/images/projects/careerpilot/preview.png",
    gallery: ["/images/projects/careerpilot/preview.png"],
    github: "https://github.com/1234ashutosh1234/CareerPilot-AI",
    demo: "",
    detailUrl: "/projects/careerpilot-ai",
    caseStudy: {
      problem:
        "Unstructured resume text loses critical section context (Experience vs. Skills vs. Education) when fed into naive fixed-size RAG chunkers.",
      architecture: [
        "Frontend: React interface for resume upload, profile view, and RAG queries",
        "API Layer: FastAPI backend with auth and document endpoints",
        "Document Pipeline: PDF/DOCX parsing and section-aware chunking",
        "Vector Retrieval: Sentence Transformers embeddings stored in PostgreSQL + pgvector",
        "Reliability: Grounded deterministic fallbacks, Alembic migrations, and tests",
      ],
      architectureNodes: [
        {
          layer: "Document Upload UI",
          technology: "React Frontend",
          description:
            "Uploads PDF/DOCX documents and displays grounded intelligence.",
          icon: "user",
        },
        {
          layer: "Parsing & Chunking",
          technology: "Python PDF/DOCX + Section Chunker",
          description:
            "Extracts clean text while preserving resume section boundaries.",
          icon: "analytics",
        },
        {
          layer: "Semantic Vector Store",
          technology: "Sentence Transformers & pgvector",
          description:
            "Generates embeddings and runs cosine-similarity retrieval in PostgreSQL.",
          icon: "database",
        },
        {
          layer: "LLM & Grounded Fallbacks",
          technology: "FastAPI & LLM APIs",
          description:
            "Synthesizes answers with grounded deterministic fallbacks.",
          icon: "logic",
        },
        {
          layer: "Migrations & Testing",
          technology: "Alembic & Automated Tests",
          description:
            "Manages PostgreSQL/pgvector schema evolution and verifies retrieval.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Uploaded PDF/DOCX documents are parsed and split by section-aware chunking in Python, embedded with Sentence Transformers into PostgreSQL + pgvector, and queried via FastAPI with LLM APIs and grounded fallbacks backed by Alembic migrations and tests.",
      technologyStack: [
        "React",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "pgvector",
        "Sentence Transformers",
        "Alembic",
        "LLM APIs",
      ],
      implementation: [
        "Developed PDF/DOCX parsing and section-aware chunking pipeline",
        "Implemented Sentence Transformers + pgvector semantic retrieval",
        "Added grounded fallbacks for resilient offline/degraded inference",
        "Configured Alembic schema migrations and automated tests",
      ],
      challenges: [
        "Preserving section headers and multi-column layout order across PDF and DOCX files",
        "Keeping retrieval responses grounded when external LLM APIs rate-limit or fail",
      ],
      solution:
        "Built section-aware chunking metadata tags and deterministic grounded fallback logic alongside Alembic-managed pgvector tables.",
      results: [
        "Full-stack RAG & document intelligence codebase with pgvector, Alembic, and tests",
      ],
      futureImprovements: [
        "Public cloud deployment and interactive job-description matching",
      ],
    },
  },

  {
    id: "iimbx-course-helpdesk",
    category: "AI Safety & Reliability",
    categoryTags: ["AI / ML", "Developer Tools", "Security & Testing"],
    status: "Live Demo",
    title: "IIMBx Course Helpdesk – AI Safety & Reliability Suite",
    problem:
      "Course helpdesk AI systems are vulnerable to prompt-injection attacks, stale or ungrounded answers, duplicate requests, and silent runtime failures.",
    solution:
      "Hardened an AI helpdesk backend with 148 pytest checks covering validation, caching, idempotency, prompt-injection defense, and error handling.",
    impactMetric:
      "Hardened AI helpdesk backend verified by 148 automated pytest checks across validation, caching, idempotency, and prompt-injection defense.",
    impactMetrics: [
      "148 Automated Pytest Checks",
      "Prompt-Injection Defense & Validation",
      "Caching, Idempotency & Error Handling",
    ],
    impactStatement:
      "Hardened an AI helpdesk backend with 148 pytest checks covering validation, caching, idempotency, prompt-injection defense, and error handling.",
    keyFeatures: [
      "148 pytest checks verifying validation, caching, and idempotency",
      "Prompt-injection defense and strict input/output boundary validation",
      "Resilient error handling and REST API deployment on Render",
    ],
    technologies: [
      "Python",
      "Pytest",
      "REST APIs",
      "Render",
    ],
    myContribution:
      "Hardened the Python REST API backend with prompt-injection defenses, request validation, caching, idempotency keys, structured error handling, 148 pytest checks, and Render deployment.",
    technicalHighlights: [
      "148 automated pytest checks validating edge cases and security boundaries",
      "Prompt-injection defense isolating untrusted user/forum content",
      "Response caching, idempotency guarantees, and deterministic error handling",
      "Live REST API service deployed on Render",
    ],
    image: "/images/projects/iimbx/preview.png",
    gallery: ["/images/projects/iimbx/preview.png"],
    github: "https://github.com/1234ashutosh1234/iimbx-course-helpdesk",
    demo: "https://iimbx-course-helpdesk.onrender.com",
    liveDemo: "https://iimbx-course-helpdesk.onrender.com",
    detailUrl: "/projects/iimbx-course-helpdesk",
    caseStudy: {
      problem:
        "Educational AI assistants must strictly enforce course policies while defending against prompt injection, duplicate concurrent requests, and upstream API failures.",
      architecture: [
        "Input & Security Gate: Request validation and prompt-injection defense",
        "Reliability Layer: Response caching and idempotency handling",
        "API Service: Python REST APIs with structured error handling",
        "Test Suite: 148 pytest checks covering safety, reliability, and edge cases",
        "Deployment: Live service hosted on Render",
      ],
      architectureNodes: [
        {
          layer: "Input Validation & Defense",
          technology: "Prompt-Injection Defense",
          description:
            "Sanitizes queries and enforces strict validation boundaries.",
          icon: "user",
        },
        {
          layer: "Caching & Idempotency",
          technology: "Python Reliability Middleware",
          description:
            "Deduplicates concurrent requests and serves cached verified answers.",
          icon: "logic",
        },
        {
          layer: "REST API & Error Handling",
          technology: "Python REST APIs",
          description:
            "Returns predictable, safe responses even under upstream faults.",
          icon: "analytics",
        },
        {
          layer: "Automated Verification",
          technology: "148 Pytest Checks",
          description:
            "Tests validation, caching, idempotency, injection defense, and errors.",
          icon: "database",
        },
        {
          layer: "Live Hosting",
          technology: "Render Deployment",
          description:
            "Serves the hardened helpdesk interface and APIs publicly.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Every query passes through input validation and prompt-injection defenses, checks idempotency and response caches, executes the grounded helpdesk pipeline with structured error handling, and is continuously verified by 148 pytest checks.",
      technologyStack: [
        "Python",
        "Pytest",
        "REST APIs",
        "Render",
      ],
      implementation: [
        "Hardened helpdesk REST APIs with strict validation and error handling",
        "Added prompt-injection defense, response caching, and idempotency controls",
        "Built 148 pytest checks covering safety, caching, idempotency, and failure modes",
        "Deployed live service on Render",
      ],
      challenges: [
        "Preventing prompt-injection payloads from overriding authoritative course policy",
        "Guaranteeing safe, idempotent behavior under duplicate or malformed requests",
      ],
      solution:
        "Built layered validation, prompt-injection isolation, idempotent request handling, and a 148-test pytest suite verifying every reliability invariant.",
      results: [
        "148 passing pytest checks across safety, caching, idempotency, and error handling",
        "Live hardened helpdesk deployed on Render",
      ],
      futureImprovements: [
        "Automated course syllabus diff ingestion pipeline",
      ],
    },
  },

  {
    id: "invoice-checker",
    category: "LLM Extraction & Validation",
    categoryTags: ["AI / ML", "Developer Tools", "Security & Testing"],
    status: "Live Demo",
    title: "Invoice Checker – Structured LLM Extraction & Validation API",
    problem:
      "Unverified file uploads, malformed LLM outputs, and arithmetic discrepancies in invoice processing introduce security and payment risks.",
    solution:
      "Automated invoice JSON extraction via Gemini API with MIME-type/binary signature checks, Pydantic schemas, and 26 offline pytest tests.",
    impactMetric:
      "Automated invoice JSON extraction via Gemini API with MIME-type/binary signature checks, Pydantic schemas, and 26 offline pytest tests.",
    impactMetrics: [
      "Gemini JSON Extraction + Pydantic Schemas",
      "MIME-Type & Binary Signature Checks",
      "26 Offline Pytest Tests",
    ],
    impactStatement:
      "Automated invoice JSON extraction via Gemini API with MIME-type/binary signature checks, Pydantic schemas, and 26 offline pytest tests.",
    keyFeatures: [
      "Automated invoice JSON extraction via Google Gemini API and Pydantic schemas",
      "Upload security via MIME-type and binary file signature (magic-byte) checks",
      "26 offline pytest tests verifying extraction schemas and validation rules",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Google Gemini API",
      "Pydantic",
      "Pytest",
    ],
    myContribution:
      "Built the FastAPI extraction API, MIME-type and binary signature upload validator, Google Gemini structured JSON extraction, Pydantic schemas, 26 offline pytest tests, and Render deployment.",
    technicalHighlights: [
      "MIME-type and binary signature checks preventing spoofed file uploads",
      "Google Gemini API structured JSON extraction validated with Pydantic",
      "26 offline pytest tests requiring zero external API calls",
      "Live demo deployed on Render",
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
      "Use synthetic sample invoices only — do not upload confidential, personal, or real supplier documents.",
    detailUrl: "/projects/invoice-checker",
    caseStudy: {
      problem:
        "Processing uploaded invoices with LLMs requires strict file-upload verification and deterministic schema checks rather than trusting raw file extensions or unvalidated JSON.",
      architecture: [
        "Upload Security: MIME-type and binary signature (magic-byte) checks",
        "Extraction Layer: Google Gemini API returning structured invoice JSON",
        "Validation Layer: Strict Pydantic schemas verifying totals and required fields",
        "Testing: 26 offline pytest tests covering validation and upload security",
        "Deployment: FastAPI service hosted on Render",
      ],
      architectureNodes: [
        {
          layer: "Upload Verification",
          technology: "MIME-Type & Binary Signature Checks",
          description:
            "Inspects actual file magic bytes and MIME headers before processing.",
          icon: "user",
        },
        {
          layer: "LLM Extraction",
          technology: "Google Gemini API",
          description:
            "Extracts structured invoice JSON fields from validated uploads.",
          icon: "analytics",
        },
        {
          layer: "Schema Validation",
          technology: "FastAPI & Pydantic",
          description:
            "Enforces strict field types, totals, and validation rules.",
          icon: "logic",
        },
        {
          layer: "Offline Test Suite",
          technology: "26 Offline Pytest Tests",
          description:
            "Validates schema parsing, error cases, and binary checks offline.",
          icon: "database",
        },
        {
          layer: "Live API & Demo",
          technology: "Render Deployment",
          description:
            "Serves the invoice validation interface and API on Render.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Uploaded files first pass MIME-type and binary signature checks in FastAPI before Google Gemini extracts structured invoice JSON, which is validated against strict Pydantic schemas and covered by 26 offline pytest tests.",
      technologyStack: [
        "Python",
        "FastAPI",
        "Google Gemini API",
        "Pydantic",
        "Pytest",
        "Render",
      ],
      implementation: [
        "Implemented MIME-type and binary signature checks on uploaded invoice files",
        "Automated structured invoice JSON extraction via Google Gemini API",
        "Defined strict Pydantic validation schemas for invoice line items and totals",
        "Built 26 offline pytest tests and deployed on Render",
      ],
      challenges: [
        "Blocking spoofed uploads where file extensions do not match binary content",
        "Testing Gemini extraction pipelines deterministically offline",
      ],
      solution:
        "Combined binary magic-byte inspection with Pydantic schema enforcement and mocked Gemini fixtures in 26 offline pytest tests.",
      results: [
        "26 passing offline pytest tests and live Render demo",
        "Hardened upload validation and strict structured JSON extraction",
      ],
      futureImprovements: [
        "Batch multi-invoice reconciliation export",
      ],
    },
  },
];
