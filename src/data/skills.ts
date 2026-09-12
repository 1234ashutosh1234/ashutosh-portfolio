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
      { name: "Python", description: "Backend APIs, ML models, data analysis, and automation" },
      { name: "JavaScript", description: "ES6+, interactive interfaces, and asynchronous workflows" },
      { name: "TypeScript", description: "Type-safe Next.js & React architecture" },
      { name: "Java", description: "Object-oriented design and data structures" },
      { name: "SQL", description: "Relational queries, aggregations, and schema modeling" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    icon: "Brain",
    skills: [
      { name: "Machine Learning", description: "Supervised models, Scikit-Learn pipelines, and feature engineering" },
      { name: "NLP", description: "TF-IDF text classification, Whisper voice transcription, and tokenization" },
      { name: "Prompt Engineering", description: "Structured contextual prompts, system instructions, and few-shot formatting" },
      { name: "AI Application Development", description: "End-to-end ML integration with FastAPI and interactive frontends" },
      { name: "AI Chatbot Architecture", description: "Intent classification, stateful context management, and knowledge retrieval" },
    ],
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    icon: "BarChart3",
    skills: [
      { name: "Pandas", description: "Dataframes, cleaning, time-series, and aggregation" },
      { name: "NumPy", description: "Array operations, vectorization, and mathematical modeling" },
      { name: "Matplotlib", description: "Exploratory charts, distribution plots, and trends" },
      { name: "Plotly", description: "Interactive financial charts and multi-metric visualizers" },
      { name: "Data Analytics", description: "Exploratory data analysis, KPI calculation, and insight generation" },
    ],
  },
  {
    id: "full-stack",
    title: "Full Stack",
    icon: "Globe",
    skills: [
      { name: "React", description: "Reusable component systems, hooks, and client state" },
      { name: "Next.js", description: "App Router, SSR, dynamic routing, and build optimization" },
      { name: "FastAPI", description: "Asynchronous Python REST APIs, Pydantic validation, and dependency injection" },
      { name: "Streamlit", description: "Rapid data application prototyping and multi-page dashboards" },
      { name: "HTML", description: "Semantic markup and web accessibility" },
      { name: "CSS / Tailwind", description: "Modern responsive utility styling and design systems" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    skills: [
      { name: "PostgreSQL", description: "Relational data persistence, indexing, and ACID transactions" },
      { name: "SQLite", description: "Embedded database management and local analytics querying" },
      { name: "SQLAlchemy", description: "Python ORM data models, relationships, and queries" },
      { name: "Relational Data Modeling", description: "Entity-relationship design, foreign keys, and normalization" },
    ],
  },
  {
    id: "tools-platforms",
    title: "Tools / Platforms",
    icon: "Layers",
    skills: [
      { name: "Git", description: "Version control, branching strategies, and collaboration" },
      { name: "GitHub", description: "Repository management, pull requests, and webhooks" },
      { name: "Vercel", description: "Production Next.js deployments and edge routing" },
      { name: "Docker", description: "Containerization and multi-container Compose environments" },
      { name: "GitHub Actions", description: "CI/CD automated testing and linting pipelines" },
      { name: "VS Code", description: "Primary IDE with language servers and debugging tools" },
      { name: "Jupyter", description: "Interactive notebook exploration and data science experiments" },
    ],
  },
];

export const currentlyLearning: { name: string; focusArea: string; description: string }[] = [
  {
    name: "LLM Agents & LangChain",
    focusArea: "Currently Learning",
    description: "Multi-agent workflows, autonomous tool calling, and RAG retrieval pipelines.",
  },
  {
    name: "Deep Learning Foundations",
    focusArea: "Currently Learning",
    description: "Neural network architectures with PyTorch for vision and sequence modeling.",
  },
  {
    name: "Cloud Data Engineering",
    focusArea: "Currently Learning",
    description: "Scalable data ingestion pipelines, cloud warehouses, and streaming analytics.",
  },
];
