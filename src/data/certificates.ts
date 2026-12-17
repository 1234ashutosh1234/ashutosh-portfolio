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
    id: "oracle-ai",
    title: "Oracle Agentic AI Certified Foundations Associate",
    organization: "Oracle University",
    category: "AI / ML",
    skills: ["Agentic AI", "AI Foundations", "Oracle Cloud"],
    image: "/images/certificates/oracle.png",
    description:
      "Recognized by Oracle Corporation as Oracle Certified — Agentic AI Certified Foundations Associate (July 2026).",
    link: "/images/certificates/oracle.pdf",
  },

  {
    id: "bluestock-internship",
    title: "Bluestock Fintech — Data Analyst Internship",
    organization: "Bluestock Fintech",
    category: "Data",
    skills: ["Data Analytics", "Financial Data", "Python & SQL"],
    image: "/images/certificates/Bluestock_certificate.png",
    description:
      "Certificate of Internship awarded for completing the Data Analyst Intern role at Bluestock Fintech (May 2026 – July 2026).",
    link: "/images/certificates/Bluestock_certificate%20.pdf",
  },

  {
    id: "nptel-cloud",
    title: "Cloud Computing and Distributed Systems — Elite",
    organization: "NPTEL / IIT Kanpur",
    category: "Development",
    skills: ["Cloud Computing", "Distributed Systems", "Virtualization"],
    image: "/images/certificates/nptel.png",
    description:
      "NPTEL Online Certification (Elite) for Cloud Computing and Distributed Systems with a consolidated score of 73% (IIT Kanpur).",
    link: "/images/certificates/nptel.pdf",
  },

  {
    id: "nptel-iot",
    title: "Introduction to Internet of Things — Elite",
    organization: "NPTEL / IIT Kharagpur",
    category: "Development",
    skills: ["Internet of Things", "Embedded Systems", "Sensors"],
    image: "/images/certificates/nptel2.png",
    description:
      "NPTEL Online Certification (Elite) for Introduction to Internet of Things with a score of 80% (IIT Kharagpur).",
    link: "/images/certificates/nptel2.pdf",
  },

  {
    id: "microsoft-ai-data",
    title: "Microsoft AI / Data Certification",
    organization: "Microsoft • Microsoft Learn",
    category: "AI / ML",
    skills: ["Azure AI", "Data Analytics", "Power BI"],
    image: "/images/certificates/microsoft.png",
    description:
      "Completed Microsoft AI & Data coursework and certification covering AI fundamentals, Azure AI, and data analytics.",
    link: "/images/certificates/microsoft.pdf",
  },

  {
    id: "tcs-ai",
    title: "TCS iON Career Edge — AI Foundation",
    organization: "TCS iON (Tata Consultancy Services)",
    category: "AI / ML",
    skills: ["Generative AI", "Prompt Engineering", "Responsible AI"],
    image: "/images/certificates/Ashutosh_Raj_tcs.png",
    description:
      "Certificate of Achievement for completing TCS iON Career Edge — AI Foundation covering Generative AI and Responsible AI.",
    link: "/images/certificates/Ashutosh_Raj_tcs.pdf",
  },
];
