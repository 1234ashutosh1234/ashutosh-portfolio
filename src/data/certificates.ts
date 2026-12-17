export type CertificateCategory =
  | "AI / ML"
  | "Data"
  | "Programming"
  | "Development"
  | "Other";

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
      "Recognized by Oracle Corporation as Oracle Certified — Agentic AI Certified Foundations Associate. Issued on July 06, 2026.",
    link: "/images/certificates/oracle.pdf",
  },

  {
    id: "microsoft-ai-data",
    title: "Microsoft AI / Data Certification",
    organization: "Microsoft",
    category: "AI / ML",
    skills: ["AI Fundamentals", "Data Analytics", "Cloud Concepts"],
    image: "/images/certificates/microsoft.png",
    description:
      "Completed Microsoft AI and Data certification covering AI fundamentals, data analytics, and cloud technologies.",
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
      "Certificate of Achievement for successfully completing TCS iON Career Edge — AI Foundation course, covering Generative AI, Prompt Engineering, and Responsible AI.",
    link: "/images/certificates/Ashutosh_Raj_tcs.pdf",
  },

  {
    id: "bluestock-internship",
    title: "Bluestock Fintech — Data Analyst Internship",
    organization: "Bluestock Fintech",
    category: "Data",
    skills: ["Data Analytics", "Financial Data", "Python & SQL"],
    image: "/images/certificates/Bluestock_certificate.png",
    description:
      "Certificate of Internship awarded for successfully completing the role of Data Analyst Intern at Bluestock Fintech from May 2026 to July 2026.",
    link: "/images/certificates/Bluestock_certificate%20.pdf",
  },

  {
    id: "deloitte-tech",
    title: "Deloitte Technology Job Simulation",
    organization: "Deloitte",
    category: "Development",
    skills: ["Software Engineering", "Tech Consulting", "Code Analysis"],
    image: "/images/certificates/deloitte.png",
    description:
      "Completed Deloitte Technology Virtual Job Simulation with real-world enterprise software tasks and practices.",
    link: "/images/certificates/deloitte.pdf",
  },

  {
    id: "tata-analytics",
    title: "Tata Data Analytics Job Simulation",
    organization: "Tata Group",
    category: "Data",
    skills: ["Data Cleaning", "Data Visualization", "Business Insights"],
    image: "/images/certificates/tata.png",
    description:
      "Completed virtual job simulation covering data cleaning, business visualization, and strategic data insights.",
    link: "/images/certificates/Tata.pdf",
  },

  {
    id: "nptel-cloud",
    title: "Cloud Computing and Distributed Systems — Elite",
    organization: "NPTEL / IIT Kanpur",
    category: "Development",
    skills: ["Cloud Computing", "Distributed Systems", "Virtualization"],
    image: "/images/certificates/nptel.png",
    description:
      "NPTEL Online Certification (Elite) for completing Cloud Computing and Distributed Systems with a consolidated score of 73% (IIT Kanpur).",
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
      "NPTEL Online Certification (Elite) for completing Introduction to Internet of Things with a score of 80% (IIT Kharagpur).",
    link: "/images/certificates/nptel2.pdf",
  },

  {
    id: "nxtwave-ncat",
    title: "NxtWave NCAT AI Certification",
    organization: "NxtWave",
    category: "AI / ML",
    skills: ["AI Aptitude", "Technical Assessment", "Problem Solving"],
    image: "/images/certificates/nxtwave.png",
    description:
      "Successfully completed AI aptitude and technical assessment demonstrating algorithmic problem-solving skills.",
    link: "/images/certificates/nxtwave.pdf",
  },

  {
    id: "quizoff-ai",
    title: "QuizOff 2026 — India's Biggest AI Quiz",
    organization: "CampusCrew × Unstop",
    category: "Other",
    skills: ["Artificial Intelligence", "Global AI Competition"],
    image: "/images/certificates/certificate1.png",
    description:
      "Certificate of participation in QuizOff 2026: India's Biggest AI Quiz, competing among 5,25,000+ students globally.",
    link: "/images/certificates/certificate1.pdf",
  },

  {
    id: "samsung-ai",
    title: "Samsung Galaxy AI Treasure Hunt 2026",
    organization: "Unstop / Samsung",
    category: "Other",
    skills: ["Mobile AI", "Treasure Hunt Challenge"],
    image: "/images/certificates/certificate4.jpg",
    description:
      "Certificate of Participation in the Samsung Galaxy AI Treasure Hunt 2026 organized via Unstop.",
    link: "/images/certificates/certificate4.pdf",
  },

  {
    id: "nexus-ai-ignite",
    title: "Nexus AI Quiz Ignite 2026 — Rank 1 (Winner)",
    organization: "Nexus × Unstop",
    category: "AI / ML",
    skills: ["Artificial Intelligence", "Competitive Quiz", "Rank 1 Winner"],
    image: "/images/certificates/certificate2.jpg",
    description:
      "Certificate of Excellence awarded for securing Rank 1 (Winner) in the Nexus AI Quiz Ignite 2026 Online Quiz Challenge.",
    link: "/images/certificates/certificate2.pdf",
  },

  {
    id: "campuscrew-100k",
    title: "CampusCrew 100K Milestone Honor",
    organization: "CampusCrew",
    category: "Other",
    skills: ["Student Community", "Leadership", "Tech Ecosystem"],
    image: "/images/certificates/certificate3.jpg",
    description:
      "Recognized as a valued member of the CampusCrew student community on reaching the 100,000+ students milestone (26 June 2026).",
    link: "/images/certificates/certificate3.pdf",
  },

  {
    id: "gemini-quizoff-special",
    title: "Google Gemini QuizOff 2026 — 100K Special Certificate",
    organization: "CampusCrew × Unstop",
    category: "AI / ML",
    skills: ["Google Gemini", "AI Quiz", "Generative AI"],
    image: "/images/certificates/certificate5.jpg",
    description:
      "Certificate of Participation in the CampusCrew 100K Special Certificate Distribution of Google Gemini QuizOff 2026.",
    link: "/images/certificates/certificate5.pdf",
  },
];
