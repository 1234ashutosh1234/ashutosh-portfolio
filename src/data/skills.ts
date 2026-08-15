export type ProficiencyLevel = "Proficient" | "Working Knowledge" | "Familiar";

export interface SkillItem {
  name: string;
  proficiency: ProficiencyLevel;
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
    title: "1. Programming",
    icon: "Code",
    skills: [
      { name: "Python", proficiency: "Proficient", description: "Core data science, scripting, Streamlit, and backend logic" },
      { name: "Java", proficiency: "Working Knowledge", description: "Object-oriented programming and data structures" },
      { name: "JavaScript", proficiency: "Proficient", description: "ES6+, client-side scripts, dynamic web features" },
      { name: "TypeScript", proficiency: "Working Knowledge", description: "Type-safe Next.js & React app development" },
      { name: "SQL", proficiency: "Proficient", description: "Relational queries, aggregations, and SQLite database schema" },
    ],
  },
  {
    id: "ai-ml",
    title: "2. AI / Machine Learning",
    icon: "Brain",
    skills: [
      { name: "Machine Learning", proficiency: "Working Knowledge", description: "Predictive modeling, classification, and regression" },
      { name: "Prompt Engineering", proficiency: "Proficient", description: "Structured LLM prompts & AI chatbot context design" },
      { name: "AI Chatbot Architecture", proficiency: "Proficient", description: "Intent classification & automated Q&A workflow" },
    ],
  },
  {
    id: "data-analytics",
    title: "3. Data Analytics",
    icon: "BarChart3",
    skills: [
      { name: "Data Analytics", proficiency: "Proficient", description: "Exploratory data analysis, insights, and data cleaning" },
      { name: "Pandas", proficiency: "Proficient", description: "Dataframes, time-series, filtering, and aggregation" },
      { name: "NumPy", proficiency: "Proficient", description: "Numerical operations and array data transformations" },
      { name: "Matplotlib", proficiency: "Working Knowledge", description: "Data plotting and static graphical charting" },
      { name: "Plotly", proficiency: "Proficient", description: "Interactive financial & NAV visualization charts" },
    ],
  },
  {
    id: "web-dev",
    title: "4. Web Development",
    icon: "Globe",
    skills: [
      { name: "Next.js", proficiency: "Proficient", description: "App Router, Server/Client components, dynamic routing" },
      { name: "React", proficiency: "Proficient", description: "Hooks, component architecture, state management" },
      { name: "HTML5", proficiency: "Proficient", description: "Semantic markups, accessible structure" },
      { name: "CSS3 / Tailwind CSS", proficiency: "Proficient", description: "Responsive layouts, glassmorphism, design tokens" },
      { name: "Streamlit", proficiency: "Proficient", description: "Multi-page Python web dashboards & UI widgets" },
    ],
  },
  {
    id: "databases",
    title: "5. Databases",
    icon: "Database",
    skills: [
      { name: "SQLite", proficiency: "Proficient", description: "Embedded relational database, indexing, schema design" },
      { name: "Relational Data Modeling", proficiency: "Working Knowledge", description: "Entity relationships, keys, normalization" },
    ],
  },
  {
    id: "tools-platforms",
    title: "6. Tools & Platforms",
    icon: "Layers",
    skills: [
      { name: "Git", proficiency: "Proficient", description: "Version control, branching, commits, git flow" },
      { name: "GitHub", proficiency: "Proficient", description: "Repository management, releases, GitHub Pages" },
      { name: "Vercel", proficiency: "Proficient", description: "Next.js deployment, domain routing, production hosting" },
      { name: "Tableau", proficiency: "Working Knowledge", description: "Business analytics dashboards & metric reports" },
      { name: "Power BI", proficiency: "Working Knowledge", description: "Data visualization & KPI dashboard creation" },
    ],
  },
  {
    id: "developer-tools",
    title: "7. Developer Tools",
    icon: "Wrench",
    skills: [
      { name: "VS Code", proficiency: "Proficient", description: "Primary IDE, debugging, extension ecosystem" },
      { name: "Streamlit Cloud", proficiency: "Proficient", description: "Deployment and hosting for Python Streamlit applications" },
      { name: "Jupyter Notebooks", proficiency: "Proficient", description: "Interactive data analysis, EDA, model testing" },
    ],
  },
];

export const currentlyLearning: { name: string; focusArea: string; description: string }[] = [
  {
    name: "LLM Agents & LangChain",
    focusArea: "Advanced AI",
    description: "Building autonomous AI agent workflows and RAG systems.",
  },
  {
    name: "Deep Learning Foundations",
    focusArea: "Machine Learning",
    description: "Neural network architectures using PyTorch for computer vision and NLP.",
  },
  {
    name: "Cloud Data Engineering",
    focusArea: "Data Analytics",
    description: "Scalable ETL pipelines and cloud database optimization.",
  },
];