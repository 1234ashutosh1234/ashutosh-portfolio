import { ArchitectureNode } from "@/components/projects/TechnicalArchitecture";

export interface CaseStudyData {
  problem: string;
  architecture: string[];
  architectureNodes: ArchitectureNode[];
  architectureSummary: string;
  technologyStack: string[];
  implementation: string[];
  challenges: string[];
  solution: string;
  results?: string[];
  futureImprovements: string[];
}

export interface ProjectData {
  id: string;
  title: string;
  problem: string;
  solution: string;
  impactMetrics: string[];
  impactStatement: string;
  keyFeatures: string[];
  technologies: string[];
  myContribution: string;
  technicalHighlights: string[];
  image: string;
  gallery: string[];
  github: string;
  demo: string;
  detailUrl: string;
  caseStudy: CaseStudyData;
}

export const projects: ProjectData[] = [
  {
    id: "n100",
    title: "N100 Financial Intelligence Platform",
    problem:
      "Retail investors and financial analysts lack a consolidated, interactive analytics tool to evaluate fundamentals, ROE trends, and health scores across Nifty 100 benchmark stocks.",
    solution:
      "Ashutosh engineered an end-to-end financial analytics platform featuring company fundamental screeners, sector analytics, financial ratio tracking, and interactive dashboards.",
    impactMetrics: [
      "100 Benchmark Companies Analyzed",
      "6 Specialized Analytical Modules",
      "Automated Financial Health Scoring Engine",
    ],
    impactStatement:
      "Automates fundamental financial ratio calculations across Nifty 100 companies, replacing manual multi-website lookup with instant health scoring, sector benchmarking, and interactive Plotly financial charts.",
    keyFeatures: [
      "Nifty 100 Company Fundamental & Ratio Screening",
      "ROE, Debt-to-Equity & Financial Health Scoring Engine",
      "Sector-wide Benchmarking & Performance Analytics",
      "Interactive Data Visualizations & Historical Charts",
    ],
    technologies: [
      "Python",
      "Streamlit",
      "SQLite",
      "Pandas",
      "Plotly",
      "NumPy",
    ],
    myContribution:
      "Designed the SQLite database schema, engineered data processing pipelines in Pandas, implemented financial scoring logic, and built the multi-page interactive Streamlit dashboard.",
    technicalHighlights: [
      "SQLite relational database for structured query retrieval",
      "Pandas data transformation engine for financial metrics",
      "Dynamic Plotly charts for interactive financial visualization",
    ],
    image: "/images/projects/n100/dashboard.png",
    gallery: [
      "/images/projects/n100/dashboard.png",
      "/images/projects/n100/company-analysis.png",
      "/images/projects/n100/roe-chart.png",
      "/images/projects/n100/recommendation.png",
      "/images/projects/n100/health-score.png",
      "/images/projects/n100/summary.png",
    ],
    github:
      "https://github.com/1234ashutosh1234/N100-Financial-Intelligence-Platform",
    demo:
      "https://n100-financial-intelligence-platform-hhchh7t8mwhbhdwwj4bj2p.streamlit.app/",
    detailUrl: "/projects/n100",
    caseStudy: {
      problem:
        "Analyzing fundamental data across Nifty 100 companies required juggling multiple financial websites, making rapid comparative analysis difficult.",
      architecture: [
        "Data Ingestion & Storage: Structured SQLite Database storing company financials and ratios",
        "Data Processing Layer: Pandas & NumPy for statistical transformations and ratio calculations",
        "Business & Scoring Engine: Custom algorithm calculating health scores and financial indicators",
        "User Interface: Streamlit web application with embedded interactive Plotly charts",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "Web Browser / Investor UI",
          description: "User selects Nifty 100 company, metric filter, or sector analysis tab.",
          icon: "user",
        },
        {
          layer: "Frontend Interface",
          technology: "Streamlit UI Components",
          description: "Renders interactive sidebar widgets, search inputs, and dynamic layout grids.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "Python Service Layer",
          description: "Handles user query parameters, routes views, and invokes calculation engines.",
          icon: "logic",
        },
        {
          layer: "Analytics & Scoring Engine",
          technology: "Pandas & NumPy",
          description: "Executes vectorised financial ratio computations, ROE analysis, and health scoring algorithms.",
          icon: "analytics",
        },
        {
          layer: "Database Layer",
          technology: "SQLite Relational DB",
          description: "Queries historical financial metrics, balance sheets, and company records.",
          icon: "database",
        },
        {
          layer: "Output & Dashboard",
          technology: "Plotly Interactive Charts",
          description: "Generates real-time financial charts, score badges, and comparative data tables.",
          icon: "output",
        },
      ],
      architectureSummary:
        "User requests trigger Python routing logic in Streamlit. The application executes SQL queries against the indexed SQLite database to retrieve raw company financials. Pandas processes these records to compute vectorised financial ratios and health scores, which are rendered visually via interactive Plotly charts.",
      technologyStack: [
        "Python (Core Logic & Data Pipelines)",
        "Streamlit (Web Dashboard Framework)",
        "SQLite (Relational Database Storage)",
        "Pandas & NumPy (Data Processing)",
        "Plotly (Interactive Data Visualizations)",
      ],
      implementation: [
        "Constructed relational database schema in SQLite for financial metric storage",
        "Implemented vectorised Pandas operations for ratio aggregation across 100 companies",
        "Built interactive filters allowing users to slice data by sector, market cap, and valuation",
      ],
      challenges: [
        "Standardizing financial ratio formulas across heterogeneous sector balance sheets",
        "Optimizing interactive chart rendering speed when switching between multi-year company trends",
      ],
      solution:
        "Normalized financial metric fields in SQLite tables and implemented session-state caching in Streamlit to eliminate redundant database queries.",
      results: [
        "Functional multi-module financial platform covering Nifty 100 companies",
        "Instant health score generation and interactive ROE trend visualization",
      ],
      futureImprovements: [
        "Integrating real-time market data feeds via Financial APIs",
        "Adding automated stock screening alert notifications",
      ],
    },
  },

  {
    id: "bluestock",
    title: "Bluestock MF Capstone",
    problem:
      "Evaluating mutual fund performance, tracking historical NAV trends, and calculating CAGR & risk metrics manually via static spreadsheets is inefficient for individual investors.",
    solution:
      "Ashutosh developed a comprehensive Mutual Fund Analytics Dashboard during his Bluestock Fintech internship for historical NAV tracking, CAGR calculation, and risk assessment.",
    impactMetrics: [
      "Multi-Year Historical NAV Datasets Processed",
      "Automated CAGR Return Computations",
      "Side-by-Side Fund Scheme Comparisons",
    ],
    impactStatement:
      "Streamlines mutual fund analysis by automating historical NAV time-series cleaning and calculating annualized CAGR metrics, eliminating manual spreadsheet calculations for individual investors.",
    keyFeatures: [
      "Mutual Fund Historical NAV Tracking & Visual Charting",
      "Automated CAGR & Risk Metric Calculations",
      "Side-by-Side Fund Performance Comparison Tool",
      "SQLite Database Storage for Historical NAV Data",
    ],
    technologies: [
      "Python",
      "Pandas",
      "SQLite",
      "Streamlit",
      "Plotly",
      "Matplotlib",
    ],
    myContribution:
      "Processed raw NAV historical datasets, structured SQLite query layers, implemented CAGR mathematical models, and engineered the Streamlit dashboard UI.",
    technicalHighlights: [
      "Time-series NAV data cleaning pipeline in Pandas",
      "Calculated risk metrics & annualized CAGR returns",
      "Interactive multi-fund comparative analytics interface",
    ],
    image: "/images/projects/bluestock/dashboard.png",
    gallery: ["/images/projects/bluestock/dashboard.png"],
    github: "https://github.com/1234ashutosh1234/bluestock-mf-capstone",
    demo:
      "https://bluestock-mf-capstone-3wfcut3qcpyvjkuobism2j.streamlit.app/",
    detailUrl: "/projects/bluestock-mf-capstone",
    caseStudy: {
      problem:
        "Evaluating mutual fund growth and risk using fragmented historical NAV records made investment analysis cumbersome.",
      architecture: [
        "Data Cleaning Engine: Python/Pandas pipeline sanitizing historical NAV records",
        "Database Engine: SQLite storing fund scheme metadata and NAV history",
        "Analytics Layer: Mathematical models for CAGR and risk metric calculation",
        "UI Layer: Streamlit dashboard with Plotly time-series interactive graphs",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "User / Analyst",
          description: "Selects mutual fund schemes, date ranges, or comparison mode.",
          icon: "user",
        },
        {
          layer: "Frontend Interface",
          technology: "Streamlit UI Controls",
          description: "Captures user inputs, dropdown selections, and date filters.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "Python App Controller",
          description: "Orchestrates query execution and routes metrics to calculation functions.",
          icon: "logic",
        },
        {
          layer: "Processing & Analytics",
          technology: "Pandas & NumPy Engines",
          description: "Cleans date-series gaps and computes annualized CAGR and volatility metrics.",
          icon: "analytics",
        },
        {
          layer: "Database Storage",
          technology: "SQLite NAV Database",
          description: "Stores historical NAV price points and scheme metadata indexed by scheme code.",
          icon: "database",
        },
        {
          layer: "Output & Dashboard",
          technology: "Plotly & Matplotlib Visuals",
          description: "Renders interactive time-series growth curves and comparison matrices.",
          icon: "output",
        },
      ],
      architectureSummary:
        "When an investor inputs mutual fund schemes, the Python backend queries historical NAV records from SQLite. Pandas cleans date gaps and executes CAGR mathematical models, sending calculated time-series points to Plotly for interactive comparative graph rendering.",
      technologyStack: [
        "Python (Data Engineering)",
        "Pandas & NumPy (Financial Computations)",
        "SQLite (Historical Data Storage)",
        "Streamlit (Frontend Dashboard)",
        "Plotly & Matplotlib (Data Visualization)",
      ],
      implementation: [
        "Cleaned and sanitized multi-year historical NAV date series in Pandas",
        "Created SQLite tables indexed by scheme code for fast time-range filtering",
        "Implemented formulas for CAGR return rates and performance comparison curves",
      ],
      challenges: [
        "Handling missing date entries and holiday gaps in daily NAV history datasets",
        "Ensuring precise CAGR calculation across non-standard holding periods",
      ],
      solution:
        "Developed automated date-forward filling and interpolation logic in Pandas before committing dataset records to SQLite.",
      results: [
        "Interactive mutual fund analytics application supporting scheme comparison",
        "Automated CAGR calculations and clear time-series NAV charts",
      ],
      futureImprovements: [
        "Adding automated portfolio asset allocation suggestions",
        "Incorporating Sharpe Ratio & max drawdown risk metrics",
      ],
    },
  },

  {
    id: "portfolio",
    title: "Personal Portfolio Website",
    problem:
      "Standard static portfolio templates fail to showcase software engineering depth, interactive project case studies, and AI features to recruiters effectively.",
    solution:
      "Ashutosh built a modern, responsive web application using Next.js, React, TypeScript, and Tailwind CSS featuring interactive project showcases, AI chatbot integration, and recruiter-focused design.",
    impactMetrics: [
      "100% Cross-Device Responsive Interface",
      "Integrated AI Chatbot Assistant",
      "Interactive Engineering System Architecture Modals",
    ],
    impactStatement:
      "Enables recruiters and hiring managers to quickly assess technical skills, explore interactive system architecture case studies, download verified resumes, and engage with a custom AI chatbot assistant.",
    keyFeatures: [
      "Responsive Multi-Section Layout with Modern Glassmorphism UI",
      "AI Assistant Chatbot with Custom Knowledge Base",
      "Interactive Recruiter Project Showcase & Case Study Viewer",
      "Smooth Framer Motion Micro-Animations & Dynamic Particle Engine",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    myContribution:
      "Designed and coded the entire web app architecture, created custom CSS design tokens, integrated Lucide & React icons, built the AI chatbot assistant, and optimized performance.",
    technicalHighlights: [
      "Next.js App Router with Server & Client Component optimization",
      "TypeScript type safety across all project structures",
      "Framer Motion transitions and accessible responsive layout",
    ],
    image: "/images/projects/portfolio/hero.png",
    gallery: ["/images/projects/portfolio/hero.png"],
    github: "https://github.com/1234ashutosh1234/ashutosh-portfolio",
    demo: "/",
    detailUrl: "/projects/portfolio",
    caseStudy: {
      problem:
        "Generic online portfolio templates lack technical depth, case study modals, and interactive showcase features necessary for tech recruiters.",
      architecture: [
        "Frontend Framework: Next.js App Router (React 19 / TypeScript)",
        "Styling & Design Token System: Tailwind CSS & Vanilla CSS design variables",
        "Animation & Motion Engine: Framer Motion for interactive UI micro-animations",
        "Interactive Assistant: Custom AI Chatbot with intent classification logic",
      ],
      architectureNodes: [
        {
          layer: "User Interaction",
          technology: "Visitor / Tech Recruiter",
          description: "Browses portfolio, filters projects, opens case study modals, or chats with AI assistant.",
          icon: "user",
        },
        {
          layer: "Frontend Framework",
          technology: "Next.js App Router & React",
          description: "Serves server and client components with dynamic client-side hydration.",
          icon: "frontend",
        },
        {
          layer: "Application Logic",
          technology: "TypeScript Controllers & State",
          description: "Manages state for modals, active nav sections, and project filtering.",
          icon: "logic",
        },
        {
          layer: "Processing & AI Engine",
          technology: "Intent Classifier & Framer Motion",
          description: "Processes natural language chatbot queries and computes smooth layout animations.",
          icon: "analytics",
        },
        {
          layer: "Knowledge & Assets",
          technology: "Knowledge Base & Public Directory",
          description: "Stores static project data, certificate PDFs, and chatbot intent definitions.",
          icon: "database",
        },
        {
          layer: "Output & UI Presentation",
          technology: "Tailwind CSS & Glassmorphic UI",
          description: "Renders responsive, high-performance visual cards, modal overlays, and chat responses.",
          icon: "output",
        },
      ],
      architectureSummary:
        "The Next.js App Router renders optimized React components styled via Tailwind CSS. State management controls interactive modals and theme states, while an in-browser intent classifier processes chatbot user messages against a local structured knowledge base to deliver instant responses.",
      technologyStack: [
        "Next.js (React Framework)",
        "TypeScript (Static Type Checking)",
        "Tailwind CSS (Utility Styling)",
        "Framer Motion (Animation Library)",
        "Lucide React & React Icons (UI Iconography)",
      ],
      implementation: [
        "Structured modular React components following SOLID software engineering principles",
        "Created global CSS variable design system supporting dark themes and glassmorphism",
        "Engineered accessible modal dialogs and filter tabs for project case studies",
      ],
      challenges: [
        "Maintaining high frame-rate animations without degrading mobile browser rendering speed",
        "Structuring modular project data to support both inline modals and dedicated case study pages",
      ],
      solution:
        "Leveraged GPU-accelerated CSS properties and hardware-accelerated Framer Motion transforms along with React component state modularization.",
      results: [
        "Fully responsive, production-ready portfolio web application",
        "Integrated AI chatbot assistant and recruiter-focused case study viewer",
      ],
      futureImprovements: [
        "Adding live GitHub activity graphs API integration",
        "Implementing automated dark/light theme toggle",
      ],
    },
  },
];