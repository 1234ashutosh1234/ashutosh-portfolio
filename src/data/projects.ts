import { ArchitectureNode } from "@/components/projects/TechnicalArchitecture";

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
  detailUrl: string;
  caseStudy: CaseStudyData;
}

export const projects: ProjectData[] = [
  {
    id: "devflow",
    category: "Developer Tooling & AI",
    categoryTags: ["Full Stack","Developer Tools","AI / ML"],
    title: "DevFlow — AI-Powered Developer Collaboration & Code Review Platform",
    problem:
      "Manual GitHub pull request reviews are time-consuming and often miss subtle security vulnerabilities, maintainability issues, or performance regressions across complex multi-file diffs before merging.",
    solution:
      "Ashutosh engineered DevFlow, an automated code review platform that captures GitHub Pull Request webhooks, validates signatures with HMAC-SHA256, parses multi-file unified diffs, runs rule-based and AI-assisted analysis, and publishes structured findings as inline comments directly to GitHub.",
    impactMetrics: [
      "12 Automated Review Findings Verified",
      "HMAC-SHA256 Signature Verification",
      "Multi-File Unified Diff Parsing",
    ],
    impactStatement:
      "Validated against real GitHub Pull Requests, parsing multi-file diffs to detect security and maintainability issues, calculating a 0–100 quality score, and posting inline review comments automatically.",
    keyFeatures: [
      "Automated GitHub Pull Request Webhook Ingestion & HMAC-SHA256 Security",
      "Multi-File Unified Diff Parsing & File Change Analysis",
      "Pluggable Review Provider Architecture with Rule-Based & AI Code Review",
      "Automated Inline Review Comment Publication directly on GitHub PRs",
      "PostgreSQL Persistence for Pull Requests, Reviews, and Finding Metrics",
      "Interactive React Dashboard with JWT Authentication & API Docs",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Docker",
      "React 19",
      "Vite",
      "Tailwind CSS",
    ],
    myContribution:
      "Architected the layered FastAPI service and repository architecture, implemented HMAC-SHA256 webhook verification, built unified diff parsing pipelines, designed PostgreSQL schema with Alembic migrations, and integrated the GitHub REST API for review publication.",
    technicalHighlights: [
      "FastAPI service/repository pattern with dependency injection",
      "HMAC-SHA256 cryptographic webhook signature validation",
      "SQLAlchemy ORM with Alembic database schema migrations",
      "GitHub REST API integration for automated inline comments",
    ],
    image: "/images/projects/devflow/dashboard.png",
    gallery: [
      "/images/projects/devflow/dashboard.png",
      "/images/projects/devflow/login.png",
    ],
    github: "https://github.com/1234ashutosh1234/devflow",
    demo: "https://devflow-1-s18m.onrender.com",
    liveDemo: "https://devflow-1-s18m.onrender.com",
    detailUrl: "/projects/devflow",
    caseStudy: {
      problem:
        "Software teams experience delayed feedback loops when relying solely on manual peer reviews for pull requests, allowing security and style anti-patterns to slip into main branches.",
      architecture: [
        "Event Layer: GitHub Webhook events delivered via HTTPS (pull_request synchronize/opened)",
        "Security Layer: HMAC-SHA256 secret verification ensuring payload integrity and origin",
        "Service Layer: FastAPI controllers retrieving PR metadata and multi-file unified diffs",
        "Review Engine: Pluggable analysis provider evaluating security, syntax, and performance rules",
        "Persistence Layer: PostgreSQL storing users, repositories, pull requests, reviews, and findings",
        "Publication Layer: GitHub REST API posting review summaries and inline line-level comments",
      ],
      architectureNodes: [
        {
          layer: "Event Ingestion",
          technology: "GitHub Webhooks",
          description: "Triggered on pull_request synchronize or opened events with HMAC-SHA256 signature.",
          icon: "user",
        },
        {
          layer: "Security & API Gateway",
          technology: "FastAPI & HMAC Verification",
          description: "Validates webhook payload authenticity and routes request to internal processing services.",
          icon: "logic",
        },
        {
          layer: "Diff Retrieval & Parsing",
          technology: "GitHub REST API & Diff Parser",
          description: "Fetches unified diffs and parses changes across multiple files to identify target lines.",
          icon: "analytics",
        },
        {
          layer: "Review Engine",
          technology: "Pluggable Code Review Engine",
          description: "Executes rule-based and AI-assisted security, maintainability, and quality checks with confidence scoring.",
          icon: "frontend",
        },
        {
          layer: "Database Persistence",
          technology: "PostgreSQL & SQLAlchemy",
          description: "Stores structured reviews, findings, line numbers, severity levels, and quality scores.",
          icon: "database",
        },
        {
          layer: "Feedback & Publication",
          technology: "GitHub Reviews API & React UI",
          description: "Publishes inline comments to GitHub PR and displays review telemetry on the React dashboard.",
          icon: "output",
        },
      ],
      architectureSummary:
        "A developer push triggers a GitHub webhook event received by FastAPI. After HMAC-SHA256 signature verification, the backend retrieves unified diffs via the GitHub API, parses modified lines, and runs analysis rules. Findings and calculated quality scores are stored in PostgreSQL and published back to the pull request as inline review comments.",
      technologyStack: [
        "Python 3.12 & FastAPI (Backend Framework & REST API)",
        "PostgreSQL & SQLAlchemy ORM (Relational Data Persistence)",
        "Alembic (Database Migrations)",
        "JWT, Python-JOSE & Passlib (Authentication & Security)",
        "GitHub REST API & Webhooks (Integration Layer)",
        "Docker & Docker Compose (Containerized Services)",
        "React 19 & Vite (Frontend Dashboard)",
        "Tailwind CSS (UI Design System)",
      ],
      implementation: [
        "Implemented HMAC-SHA256 cryptographic verification for GitHub webhook security",
        "Engineered multi-file unified diff parser to accurately map findings to specific PR line numbers",
        "Structured database models in SQLAlchemy for users, repositories, pull requests, reviews, and findings",
        "Built REST API endpoints with Pydantic validation, JWT bearer authentication, and Swagger docs",
      ],
      challenges: [
        "Accurately calculating git diff line offsets for multi-file patches to place inline comments on valid diff lines",
        "Handling webhook retries and ensuring idempotency during concurrent GitHub delivery events",
      ],
      solution:
        "Parsed unified diff hunk headers (@@ -line,count +line,count @@) into structured line mapping models before invoking the GitHub review publication endpoint.",
      results: [
        "End-to-end verified workflow from git push to automated GitHub inline review comments",
        "Production deployment on Render with live React dashboard and FastAPI backend",
      ],
      futureImprovements: [
        "Integrating context-aware LLM reasoning for deep architectural code review",
        "Adding GitHub Checks API integration and commit status reporting",
        "Persistent Redis-backed background worker queue for asynchronous review processing",
      ],
    },
  },

  {
    id: "dpi-governance-ai",
    category: "Digital Public Infrastructure & AI",
    categoryTags: ["AI / ML","Data Analytics"],
    title: "DPI Governance AI",
    problem:
      "Citizen public infrastructure grievances arrive in high volumes across diverse text and spoken formats, making it difficult for governance teams to aggregate, prioritize, and allocate infrastructure budgets objectively.",
    solution:
      "Ashutosh developed DPI Governance AI, an AI-powered decision support platform that processes citizen grievances via multilingual NLP classification, local Whisper voice transcription, GIS spatial hotspot detection, and multi-factor priority scoring for infrastructure allocation.",
    impactMetrics: [
      "5 Infrastructure Sectors Classified",
      "Multi-Factor Priority Scoring (0–100)",
      "GIS Spatial Hotspot Clustering",
    ],
    impactStatement:
      "Transforms unstructured public grievances into structured governance intelligence by combining NLP text categorization, local voice transcription, geographic hotspot clustering, and multi-factor priority ranking.",
    keyFeatures: [
      "Multilingual NLP Citizen Grievance Categorization (Water, Roads, Healthcare, Education, Electricity)",
      "Voice Grievance Transcription with Local OpenAI Whisper Engine",
      "Interactive GIS Spatial Hotspot Mapping & Cluster Detection with Leaflet",
      "Algorithmic Multi-Factor Priority Scoring Engine (0–100)",
      "Government Command Center Dashboard with Sector Demand Visualizations",
      "Contextual Policy Recommendations with Budget Estimates & Action Plans",
    ],
    technologies: [
      "Python 3.12",
      "FastAPI",
      "SQLite",
      "SQLAlchemy",
      "Scikit-Learn",
      "OpenAI Whisper",
      "GeoPandas",
      "React 19",
      "Vite",
      "Leaflet",
      "Recharts",
    ],
    myContribution:
      "Designed the NLP grievance classification pipeline using TF-IDF and Naive Bayes, integrated local Whisper speech transcription, built GIS spatial clustering models in GeoPandas, and developed the FastAPI backend and interactive React command center.",
    technicalHighlights: [
      "TF-IDF Vectorization & Multinomial Naive Bayes classifier",
      "Local OpenAI Whisper speech-to-text audio pipeline",
      "GeoPandas & Leaflet geographic spatial hotspot clustering",
      "Bounded logarithmic normalization for multi-factor priority scoring",
    ],
    image: "/images/projects/dpi-governance-ai/showcase.png",
    gallery: [
      "/images/projects/dpi-governance-ai/showcase.png",
    ],
    github: "https://github.com/1234ashutosh1234/dpi-governance-ai",
    demo: "https://dpi-governance-ai-1.onrender.com",
    liveDemo: "https://dpi-governance-ai-1.onrender.com",
    detailUrl: "/projects/dpi-governance-ai",
    caseStudy: {
      problem:
        "Unstructured citizen feedback across spoken and written channels causes governance bottlenecks, subjective resource allocation, and delayed infrastructure maintenance.",
      architecture: [
        "Ingestion Layer: Citizen grievance portal capturing structured forms and audio voice recordings",
        "Speech Pipeline: FFmpeg & local OpenAI Whisper converting spoken input to text",
        "NLP Classification: TF-IDF vectorizer and Naive Bayes model categorizing grievances into sectors",
        "Spatial Analytics: GeoPandas, Shapely & PyProj detecting geographic grievance clusters",
        "Priority Engine: Multi-factor scoring model balancing citizen demand, population impact, and urgency",
        "Decision Support & UI: React 19 dashboard with Leaflet GIS maps, Recharts analytics, and policy recommendations",
      ],
      architectureNodes: [
        {
          layer: "Citizen Ingestion",
          technology: "Web Portal & Audio Input",
          description: "Captures citizen text grievances and spoken audio reports with geolocation coordinates.",
          icon: "user",
        },
        {
          layer: "Speech & Text Processing",
          technology: "OpenAI Whisper & FFmpeg",
          description: "Transcribes voice audio recordings into normalized text for downstream processing.",
          icon: "logic",
        },
        {
          layer: "NLP Categorization",
          technology: "Scikit-Learn (TF-IDF & Naive Bayes)",
          description: "Classifies unstructured text into infrastructure sectors: Water, Roads, Healthcare, Education, Electricity.",
          icon: "analytics",
        },
        {
          layer: "GIS Spatial Analytics",
          technology: "GeoPandas & Leaflet",
          description: "Performs geographic cluster detection to identify infrastructure hotspots on interactive maps.",
          icon: "frontend",
        },
        {
          layer: "Data Persistence",
          technology: "SQLite & SQLAlchemy",
          description: "Stores grievances, district parameters, categories, coordinates, and computed priority scores.",
          icon: "database",
        },
        {
          layer: "Command Center Output",
          technology: "React 19 & Recharts",
          description: "Renders decision-support dashboards, policy recommendations, budget projections, and priority rankings.",
          icon: "output",
        },
      ],
      architectureSummary:
        "Citizen grievances arrive via text or voice. Voice files are transcribed using local OpenAI Whisper. The text is classified into sector categories by a Scikit-Learn TF-IDF model. GeoPandas detects geographic hotspots, while a multi-factor scoring engine calculates priority rankings and budget estimates displayed on the React command center.",
      technologyStack: [
        "Python 3.12 & FastAPI (Backend Service)",
        "SQLite & SQLAlchemy ORM (Database Storage)",
        "Scikit-Learn & NLTK (NLP Classification Pipeline)",
        "OpenAI Whisper & FFmpeg (Speech-to-Text Transcription)",
        "GeoPandas, Shapely & PyProj (Spatial GIS Analytics)",
        "React 19 & Vite (Command Center Frontend)",
        "Leaflet & React-Leaflet (Interactive GIS Mapping)",
        "Recharts (Statistical Visualizations)",
      ],
      implementation: [
        "Trained Multinomial Naive Bayes model with TF-IDF vectorizer for sector-level grievance tagging",
        "Integrated local OpenAI Whisper model for offline speech recognition without cloud API reliance",
        "Implemented multi-factor priority algorithm normalizing population and urgency parameters (0–100)",
        "Created interactive GIS hotspot map with custom severity indicators and district boundaries",
      ],
      challenges: [
        "Handling noisy, multilingual citizen descriptions with dialect variations and spelling errors",
        "Normalizing disparate factors (population count vs. categorical urgency) into a mathematically stable score",
      ],
      solution:
        "Applied bounded logarithmic scaling to population metrics and text preprocessing before TF-IDF vectorization, ensuring balanced weighting across rural and urban districts.",
      results: [
        "Functional command center dashboard with real-time district analytics and GIS hotspot mapping",
        "Automated grievance categorization and objective multi-factor priority scoring",
      ],
      futureImprovements: [
        "Cloud containerization with Docker and deployment to AWS / GCP",
        "PostgreSQL / PostGIS migration for multi-region spatial querying",
        "Automated PDF / Excel governance report generation for administration officials",
      ],
    },
  },

  {
    id: "n100",
    category: "Financial Data Analytics",
    categoryTags: ["Data Analytics","Full Stack"],
    title: "N100 Financial Intelligence Platform",
    problem:
      "Retail investors and financial analysts lack a consolidated, interactive analytics tool to evaluate fundamentals, ROE trends, and health scores across Nifty 100 benchmark stocks.",
    solution:
      "Ashutosh engineered an end-to-end financial analytics platform featuring company fundamental screeners, sector analytics, financial ratio tracking, and interactive dashboards.",
    impactMetrics: [
      "100 Benchmark Companies Analyzed",
      "6 Specialized Analytical Modules",
      "Automated Financial Health Scoring Engine",
    ],
    impactStatement:
      "Automates fundamental financial ratio calculations across Nifty 100 companies, replacing manual multi-website lookup with instant health scoring, sector benchmarking, and interactive Plotly financial charts.",
    keyFeatures: [
      "Nifty 100 Company Fundamental & Ratio Screening",
      "ROE, Debt-to-Equity & Financial Health Scoring Engine",
      "Sector-wide Benchmarking & Performance Analytics",
      "Interactive Data Visualizations & Historical Charts",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "SQLite",
      "Pandas",
      "Plotly",
      "NumPy",
    ],
    myContribution:
      "Designed the SQLite database schema, engineered data processing pipelines in Pandas, implemented financial scoring logic, and built the multi-page interactive Streamlit dashboard.",
    technicalHighlights: [
      "SQLite relational database for structured query retrieval",
      "Pandas data transformation engine for financial metrics",
      "Dynamic Plotly charts for interactive financial visualization",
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
    demo:
      "https://n100-financial-intelligence-platform-hhchh7t8mwhbhdwwj4bj2p.streamlit.app/",
    detailUrl: "/projects/n100",
    caseStudy: {
      problem:
        "Analyzing fundamental data across Nifty 100 companies required juggling multiple financial websites, making rapid comparative analysis difficult.",
      architecture: [
        "Data Ingestion & Storage: Structured SQLite Database storing company financials and ratios",
        "Data Processing Layer: Pandas & NumPy for statistical transformations and ratio calculations",
        "Business & Scoring Engine: Custom algorithm calculating health scores and financial indicators",
        "User Interface: Streamlit web application with embedded interactive Plotly charts",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "Web Browser / Investor UI",
          description: "User selects Nifty 100 company, metric filter, or sector analysis tab.",
          icon: "user",
        },
        {
          layer: "Frontend Interface",
          technology: "Streamlit UI Components",
          description: "Renders interactive sidebar widgets, search inputs, and dynamic layout grids.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "Python Service Layer",
          description: "Handles user query parameters, routes views, and invokes calculation engines.",
          icon: "logic",
        },
        {
          layer: "Analytics & Scoring Engine",
          technology: "Pandas & NumPy",
          description: "Executes vectorised financial ratio computations, ROE analysis, and health scoring algorithms.",
          icon: "analytics",
        },
        {
          layer: "Database Layer",
          technology: "SQLite Relational DB",
          description: "Queries historical financial metrics, balance sheets, and company records.",
          icon: "database",
        },
        {
          layer: "Output & Dashboard",
          technology: "Plotly Interactive Charts",
          description: "Generates real-time financial charts, score badges, and comparative data tables.",
          icon: "output",
        },
      ],
      architectureSummary:
        "User requests trigger Python routing logic in Streamlit. The application executes SQL queries against the indexed SQLite database to retrieve raw company financials. Pandas processes these records to compute vectorised financial ratios and health scores, which are rendered visually via interactive Plotly charts.",
      technologyStack: [
        "Python (Core Logic & Data Pipelines)",
        "Streamlit (Web Dashboard Framework)",
        "SQLite (Relational Database Storage)",
        "Pandas & NumPy (Data Processing)",
        "Plotly (Interactive Data Visualizations)",
      ],
      implementation: [
        "Constructed relational database schema in SQLite for financial metric storage",
        "Implemented vectorised Pandas operations for ratio aggregation across 100 companies",
        "Built interactive filters allowing users to slice data by sector, market cap, and valuation",
      ],
      challenges: [
        "Standardizing financial ratio formulas across heterogeneous sector balance sheets",
        "Optimizing interactive chart rendering speed when switching between multi-year company trends",
      ],
      solution:
        "Normalized financial metric fields in SQLite tables and implemented session-state caching in Streamlit to eliminate redundant database queries.",
      results: [
        "Functional multi-module financial platform covering Nifty 100 companies",
        "Instant health score generation and interactive ROE trend visualization",
      ],
      futureImprovements: [
        "Integrating real-time market data feeds via Financial APIs",
        "Adding automated stock screening alert notifications",
      ],
    },
  },

  {
    id: "bluestock",
    category: "Financial Analytics & Risk Modeling",
    categoryTags: ["Data Analytics"],
    title: "Bluestock MF Capstone",
    problem:
      "Evaluating mutual fund performance, tracking historical NAV trends, and calculating CAGR & risk metrics manually via static spreadsheets is inefficient for individual investors.",
    solution:
      "Ashutosh developed a comprehensive Mutual Fund Analytics Dashboard during his Bluestock Fintech internship for historical NAV tracking, CAGR calculation, and risk assessment.",
    impactMetrics: [
      "Multi-Year Historical NAV Datasets Processed",
      "Automated CAGR Return Computations",
      "Side-by-Side Fund Scheme Comparisons",
    ],
    impactStatement:
      "Streamlines mutual fund analysis by automating historical NAV time-series cleaning and calculating annualized CAGR metrics, eliminating manual spreadsheet calculations for individual investors.",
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
    demo:
      "https://bluestock-mf-capstone-3wfcut3qcpyvjkuobism2j.streamlit.app/",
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
    title: "Personal Portfolio Website",
    problem:
      "Standard static portfolio templates fail to showcase software engineering depth, interactive project case studies, and AI features to recruiters effectively.",
    solution:
      "Ashutosh built a modern, responsive web application using Next.js, React, TypeScript, and Tailwind CSS featuring interactive project showcases, AI chatbot integration, and recruiter-focused design.",
    impactMetrics: [
      "100% Cross-Device Responsive Interface",
      "Integrated AI Chatbot Assistant",
      "Interactive Engineering System Architecture Modals",
    ],
    impactStatement:
      "Enables recruiters and hiring managers to quickly assess technical skills, explore interactive system architecture case studies, download verified resumes, and engage with a custom AI chatbot assistant.",
    keyFeatures: [
      "Responsive Multi-Section Layout with Modern Glassmorphism UI",
      "AI Assistant Chatbot with Custom Knowledge Base",
      "Interactive Recruiter Project Showcase & Case Study Viewer",
      "Smooth Framer Motion Micro-Animations & Dynamic Particle Engine",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    myContribution:
      "Designed and coded the entire web app architecture, created custom CSS design tokens, integrated Lucide & React icons, built the AI chatbot assistant, and optimized performance.",
    technicalHighlights: [
      "Next.js App Router with Server & Client Component optimization",
      "TypeScript type safety across all project structures",
      "Framer Motion transitions and accessible responsive layout",
    ],
    image: "/images/projects/portfolio/hero.png",
    gallery: ["/images/projects/portfolio/hero.png"],
    github: "https://github.com/1234ashutosh1234/ashutosh-portfolio",
    demo: "/",
    detailUrl: "/projects/portfolio",
    caseStudy: {
      problem:
        "Generic online portfolio templates lack technical depth, case study modals, and interactive showcase features necessary for tech recruiters.",
      architecture: [
        "Frontend Framework: Next.js App Router (React 19 / TypeScript)",
        "Styling & Design Token System: Tailwind CSS & Vanilla CSS design variables",
        "Animation & Motion Engine: Framer Motion for interactive UI micro-animations",
        "Interactive Assistant: Custom AI Chatbot with intent classification logic",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "Visitor / Tech Recruiter",
          description: "Browses portfolio, filters projects, opens case study modals, or chats with AI assistant.",
          icon: "user",
        },
        {
          layer: "Frontend Framework",
          technology: "Next.js App Router & React",
          description: "Serves server and client components with dynamic client-side hydration.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "TypeScript Controllers & State",
          description: "Manages state for modals, active nav sections, and project filtering.",
          icon: "logic",
        },
        {
          layer: "Processing & AI Engine",
          technology: "Intent Classifier & Framer Motion",
          description: "Processes natural language chatbot queries and computes smooth layout animations.",
          icon: "analytics",
        },
        {
          layer: "Knowledge & Assets",
          technology: "Knowledge Base & Public Directory",
          description: "Stores static project data, certificate PDFs, and chatbot intent definitions.",
          icon: "database",
        },
        {
          layer: "Output & UI Presentation",
          technology: "Tailwind CSS & Glassmorphic UI",
          description: "Renders responsive, high-performance visual cards, modal overlays, and chat responses.",
          icon: "output",
        },
      ],
      architectureSummary:
        "The Next.js App Router renders optimized React components styled via Tailwind CSS. State management controls interactive modals and theme states, while an in-browser intent classifier processes chatbot user messages against a local structured knowledge base to deliver instant responses.",
      technologyStack: [
        "Next.js (React Framework)",
        "TypeScript (Static Type Checking)",
        "Tailwind CSS (Utility Styling)",
        "Framer Motion (Animation Library)",
        "Lucide React & React Icons (UI Iconography)",
      ],
      implementation: [
        "Structured modular React components following SOLID software engineering principles",
        "Created global CSS variable design system supporting dark themes and glassmorphism",
        "Engineered accessible modal dialogs and filter tabs for project case studies",
      ],
      challenges: [
        "Maintaining high frame-rate animations without degrading mobile browser rendering speed",
        "Structuring modular project data to support both inline modals and dedicated case study pages",
      ],
      solution:
        "Leveraged GPU-accelerated CSS properties and hardware-accelerated Framer Motion transforms along with React component state modularization.",
      results: [
        "Fully responsive, production-ready portfolio web application",
        "Integrated AI chatbot assistant and recruiter-focused case study viewer",
      ],
      futureImprovements: [
        "Adding live GitHub activity graphs API integration",
        "Implementing automated dark/light theme toggle",
      ],
    },
  },
];
