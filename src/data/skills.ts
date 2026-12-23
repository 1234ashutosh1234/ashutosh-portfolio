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
    id: "languages-web",
    title: "Languages & Web",
    icon: "Code",
    skills: [
      { name: "Python", description: "FastAPI backends, AI/RAG pipelines, deterministic validation, and pytest suites" },
      { name: "SQL", description: "Relational queries, aggregations, schema design, and database migrations" },
      { name: "JavaScript", description: "ES6+ web interfaces, async API clients, and interactive dashboards" },
      { name: "TypeScript", description: "Type-safe Next.js, React, and Vite frontend architectures" },
      { name: "Java & C++ (Fundamentals)", description: "Core object-oriented programming, data structures, and algorithms" },
      { name: "React", description: "Component architectures, hooks, routing, and data-driven UIs" },
      { name: "Next.js", description: "App Router, metadata generation, SSR/RSC, and production optimization" },
      { name: "Vite", description: "Fast modern frontend bundling and development workflows" },
      { name: "Redux Toolkit", description: "Predictable global state management for multi-step AI workflows" },
      { name: "Tailwind CSS", description: "Responsive utility-first design systems and obsidian-indigo dark UI" },
      { name: "Leaflet", description: "Interactive GIS spatial hotspot mapping and civic analytics overlays" },
    ],
  },
  {
    id: "backend-data",
    title: "Backend & Data",
    icon: "Server",
    skills: [
      { name: "FastAPI", description: "Async REST APIs, dependency injection, validation, and Swagger docs" },
      { name: "REST APIs", description: "Layered service endpoints, error handling, caching, and idempotency" },
      { name: "JWT Auth", description: "Bearer and HTTP-only cookie authentication for protected API routes" },
      { name: "HMAC-SHA256 Webhooks", description: "Cryptographic webhook payload verification for GitHub PR events" },
      { name: "Pydantic", description: "Strict schema validation, structured LLM outputs, and settings" },
      { name: "SQLAlchemy", description: "Sync & async ORM models, connection pooling, and relational queries" },
      { name: "Alembic", description: "Versioned PostgreSQL schema migrations and rollback safety" },
      { name: "PostgreSQL", description: "Relational persistence, audit trails, and CI integration testing" },
      { name: "pgvector", description: "Vector similarity indexing and cosine-distance RAG semantic retrieval" },
      { name: "SQLite", description: "WAL-mode caching, duplicate detection, and embedded analytics storage" },
      { name: "Pandas", description: "Automated mutual fund NAV cleaning, ETL, and financial analytics" },
    ],
  },
  {
    id: "ai-testing-tools",
    title: "AI, Testing & Tools",
    icon: "Brain",
    skills: [
      { name: "LangGraph", description: "8-node stateful agentic workflows with human-in-the-loop review gates" },
      { name: "Groq/Gemini APIs", description: "Structured JSON extraction, grounded QA, and circuit-breaker fallbacks" },
      { name: "RAG", description: "Section-aware chunking, semantic retrieval, and grounded fallback responses" },
      { name: "Sentence Transformers", description: "Dense text embeddings for document and resume semantic search" },
      { name: "scikit-learn", description: "TF-IDF vectorization and Multinomial Naive Bayes text classification" },
      { name: "Git", description: "Branching workflows, commit hygiene, and collaborative code reviews" },
      { name: "GitHub Actions CI", description: "Automated pytest, integration tests, linting, and production build checks" },
      { name: "Docker", description: "Containerized FastAPI and React services for consistent deployments" },
      { name: "Render", description: "Multi-service frontend/backend cloud deployments and health probes" },
      { name: "Vercel", description: "Next.js portfolio deployment with custom domain hosting" },
      { name: "Pytest", description: "148+ automated unit, API, security, and offline regression test checks" },
      { name: "Power BI", description: "Data modeling, DAX metrics, and PL-300 business intelligence dashboards" },
    ],
  },
];

export const currentlyLearning: { name: string; focusArea: string; description: string }[] = [
  {
    name: "LangGraph & Agentic Workflows",
    focusArea: "Currently Expanding",
    description: "Expanding CareerPilot AI and PharmaGuard/AIVOA with checkpointed multi-step workflows and human verification gates.",
  },
  {
    name: "Async Background Workers",
    focusArea: "Currently Exploring",
    description: "Asynchronous job queues for scheduled document ingestion, RAG indexing, and webhook processing.",
  },
  {
    name: "Security & Production Observability",
    focusArea: "Currently Practicing",
    description: "Prompt-injection defense, MIME/binary validation, readiness probes, and automated CI regression suites.",
  },
];
