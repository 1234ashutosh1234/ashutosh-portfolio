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
    title: "Cyber Security Intern (Offline)",
    company: "XpertIntern & Cyberous Pvt. Ltd.",
    year: "Oct 2026 – Nov 2026",
    location: "Offline",
    type: "Internship",
    bullets: [
      "Completed 4-week offline Cyber Security assignments and project work (Cert: XP/2026/INT/11549; 90% assessment score, 89% attendance).",
    ],
  },
  {
    title: "Data Analyst Intern",
    company: "Bluestock Fintech",
    year: "May 2026 – Jul 2026",
    location: "Remote",
    type: "Internship",
    bullets: [
      "Automated Python/Pandas cleaning on mutual fund NAV datasets in SQL-backed workflows; built Streamlit/Plotly stakeholder dashboards.",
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
