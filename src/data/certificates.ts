export type CertificateCategory = "AI / ML" | "Data" | "Development";

export interface CertificateData {
  id: string;
  title: string;
  organization: string;
  category: CertificateCategory;
  skills: string[];
  image: string;
  description: string;
  link: string;
}

export const certificates: CertificateData[] = [
  {
    id: "microsoft-pl-300",
    title: "Microsoft Power BI Data Analyst (PL-300)",
    organization: "Microsoft",
    category: "Data",
    skills: ["Power BI", "DAX", "Data Modeling", "PL-300"],
    image: "/images/certificates/microsoft.png",
    description:
      "Microsoft Power BI Data Analyst (PL-300) credential covering data preparation, modeling, DAX calculations, and interactive analytics reporting.",
    link: "/images/certificates/microsoft.pdf",
  },
  {
    id: "oracle-ai",
    title: "Oracle AI Foundations — Agentic AI",
    organization: "Oracle University",
    category: "AI / ML",
    skills: ["Agentic AI", "AI Foundations", "Oracle Cloud"],
    image: "/images/certificates/oracle.png",
    description:
      "Oracle Certified Foundations Associate — Agentic AI, covering agentic workflows, tool use, and cloud AI foundations.",
    link: "/images/certificates/oracle.pdf",
  },
  {
    id: "nptel-cloud",
    title: "NPTEL Cloud & Distributed Systems — Elite (73%)",
    organization: "NPTEL / IIT Kanpur",
    category: "Development",
    skills: ["Cloud Computing", "Distributed Systems", "Elite (73%)"],
    image: "/images/certificates/nptel.png",
    description:
      "NPTEL Online Certification (Elite, 73%) in Cloud Computing and Distributed Systems from IIT Kanpur.",
    link: "/images/certificates/nptel.pdf",
  },
  {
    id: "tcs-ai",
    title: "TCS iON Career Edge — AI Foundation",
    organization: "TCS iON (Tata Consultancy Services)",
    category: "AI / ML",
    skills: ["AI Foundations", "Generative AI", "Responsible AI"],
    image: "/images/certificates/Ashutosh_Raj_tcs.png",
    description:
      "TCS iON Career Edge — AI Foundation certification covering core AI concepts, Generative AI, and Responsible AI practices.",
    link: "/images/certificates/Ashutosh_Raj_tcs.pdf",
  },
];

export const achievementsAndLeadership: string[] = [
  "Rank 1 Winner, Nexus AI Quiz Ignite 2026",
  "Google Student Ambassador 2026",
  "Shortlisted, Amazon ML Summer School",
  "T&P Coordinator & Tech Fest Coordinator (KEC)",
];
