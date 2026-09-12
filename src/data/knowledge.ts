export interface KnowledgeItem {
  keywords: string[];
  answer?: string;
  card?: "resume" | "github" | "linkedin" | "contact";
  project?: "n100" | "bluestock" | "devflow" | "dpiGovernance";
}

export const knowledge: Record<string, KnowledgeItem> = {
 n100: {
  keywords: [
    "n100",
    "financial intelligence",
    "stock analysis",
    "stock screener",
    "financial project",
  ],

  project: "n100",
},


 bluestock: {
  keywords: [
    "bluestock",
    "mutual fund",
    "nav",
    "mfapi",
    "mutual fund dashboard",
  ],

  project: "bluestock",
},

 devflow: {
  keywords: [
    "devflow",
    "tell me about devflow",
    "show devflow",
    "code review platform",
    "code review project",
  ],

  project: "devflow",
},

 devflowTech: {
  keywords: [
    "what technologies does devflow use",
    "devflow technologies",
    "devflow tech",
    "devflow stack",
  ],

  answer: `DevFlow Technologies:
• Backend: Python, FastAPI, Uvicorn, SQLAlchemy, Alembic, PostgreSQL, Pydantic, HTTPX
• Authentication & Security: JWT, Python-JOSE, Passlib, bcrypt, HMAC-SHA256 signature validation
• GitHub Integration: GitHub REST API, Webhooks (pull_request synchronize/opened), Pull Request Reviews API
• Frontend: React 19, Vite, Tailwind CSS, Lucide React, Axios
• Infrastructure: Docker, Docker Compose, Render, GitHub Actions CI/CD`,
},

 devflowHow: {
  keywords: [
    "how does devflow work",
    "how devflow works",
  ],

  answer: `How DevFlow works:
1. Webhook Ingestion: When a commit is pushed to a GitHub PR, GitHub sends a webhook to DevFlow.
2. HMAC Validation: FastAPI verifies the webhook signature using HMAC-SHA256 for security.
3. Diff Retrieval & Parsing: DevFlow fetches the unified diff via GitHub REST API and parses changed lines.
4. Automated Analysis: The review engine detects security, maintainability, and performance issues with confidence scoring and calculates a 0–100 quality score.
5. PostgreSQL Persistence: Reviews, findings, and metadata are saved in PostgreSQL via SQLAlchemy.
6. GitHub Review Publication: DevFlow automatically publishes structured inline comments directly on the GitHub PR.`,
},

 dpiGovernance: {
  keywords: [
    "tell me about dpi governance ai",
    "what is dpi governance ai",
    "dpi governance ai",
    "dpi governance",
    "dpi project",
    "governance ai",
  ],

  project: "dpiGovernance",
},

 dpiGovernanceTech: {
  keywords: [
    "what technologies are used in dpi governance ai",
    "what technologies does dpi governance ai use",
    "dpi governance technologies",
    "dpi governance tech",
    "dpi tech stack",
  ],

  answer: `DPI Governance AI Technologies:
• Frontend: React 19, Vite, JavaScript (ES6+), React Router 7, Leaflet, React-Leaflet, Recharts, Axios
• Backend: Python 3.12, FastAPI, Uvicorn, SQLAlchemy, Pydantic v2, SQLite
• AI / ML / NLP: Scikit-Learn (Multinomial Naive Bayes, TF-IDF Vectorizer), NLTK
• Speech Recognition: Local OpenAI Whisper model, FFmpeg
• Spatial / GIS Analytics: GeoPandas, Shapely, PyProj, Reverse Geocoding`,
},

 dpiGovernanceHow: {
  keywords: [
    "how does dpi governance ai work",
    "how dpi governance ai works",
    "how does dpi work",
  ],

  answer: `How DPI Governance AI works:
1. Citizen Grievance Ingestion: Citizens report localized infrastructure issues via text or voice.
2. Speech Transcription: Voice recordings are transcribed to text using a local OpenAI Whisper model.
3. Multilingual NLP Classification: Unstructured text is categorized into 5 sectors (Water Supply, Roads, Healthcare, Education, Electricity) using a TF-IDF and Naive Bayes classifier.
4. GIS Hotspot Mapping: Coordinates are clustered with GeoPandas and rendered on interactive Leaflet maps to identify geographic hotspots.
5. Multi-Factor Priority Scoring: A 0–100 priority score is computed by factoring in citizen demand, population impact, infrastructure gap, and urgency.
6. Policy Recommendations: Generates actionable policy interventions, budget projections, and district situation overviews on a React command center dashboard.`,
},

   

 skills: {
  keywords: [
    "skills",
    "technology",
    "tech stack",
    "languages",
  ],

  answer:
`My Technical Skills

• Python
• Java
• React
• Next.js
• TypeScript
• Tailwind CSS
• Machine Learning
• SQL
• Power BI
• Git & GitHub`,
},

resume: {
  keywords: [
    "resume",
    "cv",
  ],

  card: "resume",
},

github: {
  keywords: [
    "github",
    "repositories",
    "repo",
  ],

  card: "github",
},

linkedin: {
  keywords: [
    "linkedin",
    "professional profile",
  ],

  card: "linkedin",
},

contact: {
  keywords: [
    "contact",
    "email",
    "phone",
  ],

  card: "contact",
},
};

