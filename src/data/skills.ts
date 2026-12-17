export type ProficiencyLevel = "Proficient" | "Working Knowledge" | "Familiar";

export interface SkillItem {
  name: string;
  proficiency?: ProficiencyLevel;
  iconName?: string;
  description?: string;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  icon: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategoryGroup[] = [
  {
    id: "programming",
    title: "Programming",
    icon: "Code",
    skills: [
      { name: "Python", description: "FastAPI backends, deterministic Decimal logic, ETL, ML & AI agents" },
      { name: "JavaScript", description: "ES6+ web interfaces, async API clients, and DOM-safe UIs" },
      { name: "TypeScript", description: "Type-safe Next.js, React, and Vite frontend architectures" },
      { name: "SQL", description: "Relational queries, aggregations, migrations, and schema modeling" },
      { name: "Java", description: "Object-oriented design, data structures, and algorithms" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    icon: "Globe",
    skills: [
      { name: "React", description: "Component systems, hooks, React Router, and TanStack Query" },
      { name: "Next.js", description: "App Router, dynamic routes, SSR/RSC, and build optimization" },
      { name: "Vite", description: "Modern frontend bundling and fast dev workflows" },
      { name: "Tailwind CSS", description: "Responsive utility-first design systems and dark UI" },
      { name: "Redux Toolkit", description: "Global state management for multi-step QMS workflows" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "FastAPI", description: "Async REST APIs, middleware, dependency injection, and OpenAPI docs" },
      { name: "REST APIs", description: "Webhook ingestion, HMAC-SHA256 verification, and JWT/CSRF auth" },
      { name: "Pydantic", description: "Strict schema validation, structured LLM outputs, and settings" },
      { name: "SQLAlchemy", description: "Sync & async ORM models, pooling, and relational queries" },
      { name: "Alembic", description: "Versioned PostgreSQL database schema migrations" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    icon: "Brain",
    skills: [
      { name: "Scikit-learn", description: "TF-IDF vectorization and Multinomial Naive Bayes text classification" },
      { name: "NLP", description: "Multilingual text preprocessing, grievance categorization, and parsing" },
      { name: "LangGraph", description: "Multi-node stateful AI triage workflows with human review gates" },
      { name: "Google Gemini API", description: "Structured extraction, policy-grounded QA, and circuit breakers" },
      { name: "Groq", description: "High-speed LLM inference for structured complaint analysis" },
      { name: "Whisper", description: "Local speech-to-text transcription pipeline with FFmpeg" },
      { name: "RAG", description: "Section-aware chunking, embeddings, and pgvector semantic retrieval" },
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    icon: "BarChart3",
    skills: [
      { name: "Pandas", description: "Financial ETL, NAV time-series cleaning, ratios, and aggregations" },
      { name: "NumPy", description: "Vectorized calculations, normalization, and statistical analysis" },
      { name: "Matplotlib", description: "Exploratory charts, heatmaps, and financial plots" },
      { name: "Plotly", description: "Interactive financial dashboards and multi-metric charts" },
      { name: "Streamlit", description: "Multi-page data analytics and ML prototype dashboards" },
      { name: "Power BI", description: "Data modeling, DAX metrics, and business intelligence dashboards" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", description: "Relational persistence, connection pooling, and integration testing" },
      { name: "SQLite", description: "WAL-mode caching, duplicate detection, and embedded analytics" },
      { name: "Redis", description: "API rate limiting and service coordination" },
      { name: "pgvector", description: "Vector similarity indexing and cosine-distance RAG retrieval" },
    ],
  },
  {
    id: "tools-devops",
    title: "Tools / DevOps",
    icon: "Layers",
    skills: [
      { name: "Git", description: "Branching workflows, commit hygiene, and code reviews" },
      { name: "GitHub", description: "Pull requests, REST API, webhooks, and repository workflows" },
      { name: "Docker", description: "Containerized backend and frontend image builds" },
      { name: "Docker Compose", description: "Local multi-service orchestration (PostgreSQL, pgvector, Redis)" },
      { name: "GitHub Actions", description: "CI pipelines for pytest, integration tests, Ruff, ESLint, and builds" },
      { name: "Render", description: "Blueprint and multi-service web/API deployments with health checks" },
      { name: "Vercel", description: "Next.js portfolio deployment and custom domain hosting" },
    ],
  },
];

export const currentlyLearning: { name: string; focusArea: string; description: string }[] = [
  {
    name: "LangGraph & Agentic Workflows",
    focusArea: "Currently Expanding",
    description: "Expanding CareerPilot AI with checkpointed multi-step job matching, tailoring, and outreach approval gates.",
  },
  {
    name: "Async Background Workers",
    focusArea: "Currently Exploring",
    description: "Redis-backed asynchronous job queues (ARQ) for scheduled ATS ingestion and document pipelines.",
  },
  {
    name: "Production Observability",
    focusArea: "Currently Practicing",
    description: "Structured logging, readiness probes, deployment smoke tests, and automated service monitoring.",
  },
];
