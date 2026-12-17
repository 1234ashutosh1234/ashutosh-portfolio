export interface ExperienceItem {
  title: string;
  company: string;
  year: string;
  location: string;
  type: "Internship" | "Job Simulation";
  description?: string;
  bullets?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    title: "Data Analyst Intern",
    company: "Bluestock Fintech",
    year: "May 2026 – July 2026",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Automated historical NAV time-series cleaning and validation across mutual funds using Python, Pandas, and SQL.",
      "Built automated CAGR and risk metric calculation pipelines, replacing manual spreadsheet tracking.",
      "Developed interactive Plotly & Streamlit dashboards for side-by-side fund performance comparison.",
    ],
  },
  {
    title: "Technology Job Simulations",
    company: "Deloitte • Tata Group",
    year: "2026",
    location: "Virtual Simulation",
    type: "Job Simulation",
    description:
      "Completed industry virtual simulations covering software engineering workflows, data cleaning, business visualization, and structured problem solving.",
  },
];
