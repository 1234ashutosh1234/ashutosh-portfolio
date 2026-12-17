export interface ExperienceItem {
  title: string;
  company: string;
  year: string;
  location: string;
  type: "Internship" | "Independent Projects" | "Job Simulation" | "Learning Program";
  description: string;
}

export const experiences: ExperienceItem[] = [
  {
    title: "Data Analyst Intern",
    company: "Bluestock Fintech",
    year: "May 2026 – July 2026",
    location: "Remote",
    type: "Internship",
    description:
      "Analyzed and cleaned financial datasets using Python and Pandas, queried structured metrics in SQLite, and built interactive Streamlit and Plotly dashboards for mutual fund NAV tracking, CAGR calculations, and financial reporting.",
  },
  {
    title: "Full Stack Developer",
    company: "Personal Projects • Full-Stack & AI Projects",
    year: "2026 – Present",
    location: "Independent Development",
    type: "Independent Projects",
    description:
      "Building full-stack, AI-assisted, and data-driven applications using Python, FastAPI, React, Next.js, PostgreSQL, SQLAlchemy, LangGraph, and modern web technologies.",
  },
  {
    title: "Technology Job Simulations",
    company: "Deloitte • Tata Group",
    year: "2026",
    location: "Virtual Simulation",
    type: "Job Simulation",
    description:
      "Completed virtual technology and data analytics job simulations focused on software engineering tasks, data cleaning, business intelligence, and structured problem solving.",
  },
  {
    title: "AI & Data Analytics Learner",
    company: "Microsoft Learn",
    year: "2026 – Present",
    location: "Online",
    type: "Learning Program",
    description:
      "Structured coursework in Artificial Intelligence, Machine Learning, Data Analytics, Power BI, and Azure AI fundamentals.",
  },
];
