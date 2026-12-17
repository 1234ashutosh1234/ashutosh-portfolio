import { ArchitectureNode } from "@/components/projects/TechnicalArchitecture";

export type ProjectStatus = "Live Demo" | "Prototype" | "Internship Capstone";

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
    category: "Developer Tools & AI",
    categoryTags: ["Developer Tools", "Full Stack", "AI / ML"],
    status: "Live Demo",
    featuredLead: true,
    title: "DevFlow — Automated GitHub PR Code Review Platform",
    problem:
      "Manual GitHub pull request reviews are slow and can miss security, maintainability, or performance issues across multi-file diffs before merging.",
    solution:
      "Automated code review platform that verifies GitHub Pull Request webhooks with HMAC-SHA256, parses multi-file unified diffs, runs security and quality checks, persists structured findings in PostgreSQL, and publishes inline PR comments.",
    impactMetric:
      "Validated on real GitHub Pull Requests with automated HMAC-SHA256 webhook ingestion and 0–100 scoring.",
    impactMetrics: [
      "HMAC-SHA256 Webhook Verification",
      "PostgreSQL Integration & CI Pipeline",
      "Production Monitoring & /health/ready",
    ],
    impactStatement:
      "Automates GitHub Pull Request analysis from HMAC-SHA256 webhook ingestion and unified diff parsing to PostgreSQL persistence and inline GitHub review comments.",
    keyFeatures: [
      "GitHub PR webhook ingestion with HMAC-SHA256 signature verification",
      "Multi-file unified diff parsing mapping findings to reviewable lines",
      "PostgreSQL persistence (SQLAlchemy + Alembic), JWT auth, and inline PR comments",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "GitHub Webhooks",
      "React 19",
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
    categoryTags: ["AI / ML", "Data Analytics", "Full Stack"],
    status: "Live Demo",
    title: "DPI Governance AI",
    problem:
      "Public infrastructure grievances arrive across unstructured channels, making it difficult for administrators to classify demand, detect hotspots, and prioritize interventions objectively.",
    solution:
      "Full-stack decision-support platform combining Scikit-learn NLP grievance classification, GeoPandas/Leaflet GIS hotspot mapping, multi-factor priority scoring, and district analytics.",
    impactMetric:
      "Categorizes grievances across 5 civic domains with local Whisper transcription and GIS hotspot clustering.",
    impactMetrics: [
      "5 Infrastructure Sectors Classified",
      "Multi-Factor Priority Scoring (0–100)",
      "Leaflet GIS Spatial Hotspot Mapping",
    ],
    impactStatement:
      "Transforms citizen infrastructure grievances into district analytics, Leaflet GIS hotspot clusters, 0–100 priority rankings, and contextual policy recommendations.",
    keyFeatures: [
      "NLP grievance classification across 5 infrastructure sectors (TF-IDF & Naive Bayes)",
      "Interactive GIS spatial hotspot mapping using GeoPandas and React-Leaflet",
      "Multi-factor 0–100 priority scoring engine and policy recommendation workflow",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Scikit-learn",
      "React 19",
      "Leaflet",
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
    id: "n100",
    category: "Financial Data Analytics",
    categoryTags: ["Data Analytics", "Full Stack"],
    status: "Prototype",
    title: "N100 Financial Intelligence Platform",
    problem:
      "Retail investors and analysts lack a consolidated tool to evaluate fundamental ratios, valuation metrics, peer comparisons, and health scores across Nifty 100 companies.",
    solution:
      "End-to-end financial analytics platform combining automated ETL pipelines, SQLite persistence, financial ratio & valuation engines, FastAPI REST APIs, an 11-page Streamlit dashboard, and PDF tear-sheet generation.",
    impactMetric:
      "Automates fundamental ratio screening, health scoring, and sector benchmarking across Nifty 100 tickers.",
    impactMetrics: [
      "Nifty 100 Financial ETL & Ratios",
      "FastAPI REST APIs + Streamlit Dashboard",
      "Automated PDF Tear Sheets & Sector Reports",
    ],
    impactStatement:
      "Automates fundamental ratio calculations, valuation analysis, clustering, peer comparisons, and PDF report generation across Nifty 100 companies.",
    keyFeatures: [
      "Automated ETL pipeline ingesting Nifty 100 financial statements into SQLite",
      "Ratio, valuation, clustering, and peer comparison engines exposed via FastAPI",
      "Multi-page Streamlit dashboard with Plotly charts and automated PDF tear sheets",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Pandas",
      "SQLite",
      "Streamlit",
    ],
    myContribution:
      "Built the ETL loaders, SQLite schema, Pandas/NumPy financial analytics and scoring engines, FastAPI API routers, multi-page Streamlit dashboard, and automated PDF reporting pipeline.",
    technicalHighlights: [
      "Modular separation across src/etl/, src/analytics/, src/api/, src/dashboard/, and src/reporting/",
      "10 FastAPI routers covering companies, financials, valuation, screener, sectors, risk, and peer comparison",
      "Generated company PDF tear sheets, radar charts, and 11 sector reports",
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
      "Mutual Fund Analytics Dashboard developed during the Bluestock Fintech internship for automated NAV time-series cleaning, CAGR calculation, risk assessment, and side-by-side fund comparison.",
    impactMetric:
      "Automates historical NAV time-series cleaning, CAGR, and risk metric calculations across mutual funds.",
    impactMetrics: [
      "Multi-Year Historical NAV Datasets Processed",
      "Automated CAGR Return Computations",
      "Side-by-Side Fund Scheme Comparisons",
    ],
    impactStatement:
      "Streamlines mutual fund analysis by automating historical NAV time-series cleaning and calculating annualized CAGR and risk metrics.",
    keyFeatures: [
      "Historical NAV time-series cleaning and validation in Pandas & SQLite",
      "Automated annualized CAGR and risk metric calculation pipelines",
      "Interactive Plotly & Streamlit dashboard for side-by-side fund comparison",
    ],
    technologies: [
      "Python",
      "Pandas",
      "SQLite",
      "Streamlit",
      "Plotly",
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
];
