// ─── Single source of truth for all portfolio content ───
// Edit this file to update the site. No component changes needed.

export const profile = {
  name: "Shiv Arora",
  role: "Software Developer",
  company: "Tekmonks Soft AI India Pvt. Ltd",
  location: "New Delhi, IN",
  tagline: "I build AI systems that run anywhere — RAG agents, inference engines, and the infrastructure that keeps them alive.",
  email: "shivsanarora22@gmail.com",
  github: "https://github.com/Shivarora22",
  linkedin: "https://www.linkedin.com/in/shiv-arora-a5a923257/",
  bio: [
    "I care about AI that runs on your hardware — offline, private, no phoning home. At work that means production RAG agents and OCR pipelines; after hours it means building inference engines from scratch to know exactly what's under the hood.",
  ],
  education: {
    school: "Chandigarh Group of Colleges, Landran",
    degree: "B.Tech, Computer Science & Engineering",
    period: "2021 – 2025",
    gpa: "8.25 CGPA",
  },
};

export const experience = [
  {
    role: "Software Developer",
    company: "Tekmonks Soft AI India Pvt. Ltd",
    location: "New Delhi",
    period: "Aug 2025 – Present",
    highlights: [
      "Engineered a RAG-based Thai Document Verification AI Agent — validates user documents against a legal database, surfaces violations, supports Q&A. Prompt-injection-resistant retrieval pipeline + JS caching layer.",
      "Built a custom Thai OCR pipeline using private Vision models, with PDF enhancement and configurable concurrency limits.",
      "Built a Document Generation AI Agent producing legally formatted announcements via a queue-based Puppeteer HTML→PDF pipeline — 30% less RAM, 50% better availability.",
      "Developed an AI-powered RAN Data Analysis system: NL querying, chart/map rendering, CI/CD ingestion refreshing telecom data every 15 min — the entire setup worked completely offline, without internet.",
      "Built AIWall — a prompt-injection prevention layer deployed across the organization's AI applications.",
      "Built a UI-based testing suite for unified testing of internal applications — runs automation scripts one by one on a remote server, with a reports archive.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Tekmonks Soft AI India Pvt. Ltd",
    location: "New Delhi",
    period: "Jan 2025 – Aug 2025",
    highlights: [
      "Built a full-stack learning platform (Node.js, SQLite3) with RBAC, JWT auth, and session handling.",
      "Shipped dedicated Student / Instructor / Admin portals, cutting onboarding time by 30%; integrated AI Service Bus with Neuranet via the Monkshu framework.",
      "Authored technical docs for Neuranet and Kloudust; led sessions on Authentication and GoF design patterns.",
    ],
  },
];

// Curated from github.com/Shivarora22 — the ones worth showing.
export const projects = [
  {
    name: "jigyasa",
    lang: "JavaScript",
    status: "live",
    desc: "Multi-agent research agent built on LangGraph.js — search → summarize → decide loop that keeps re-querying until it has enough, then writes the report. Runs entirely on local models by default (Ollama), with Gemini as a drop-in swap. Express API hands runs to a RabbitMQ worker; Redis holds run state so the UI can track each node as it fires. Live, not just a repo.",
    tags: ["LangGraph.js", "Node.js", "RabbitMQ", "Redis", "Ollama"],
    url: "https://jigyasa-ashy.vercel.app/",
  },
  {
    name: "llm-inference-engine",
    lang: "Python",
    status: "resident in memory",
    desc: "Local LLM inference engine built from scratch — autoregressive decode loop, KV cache, top-p (nucleus) sampling with temperature scaling, EOS stop logic. Works with any HuggingFace causal LM. FastAPI REST layer with per-request Pydantic-validated inference params; model loads once and stays hot.",
    tags: ["PyTorch", "FastAPI", "HuggingFace", "KV Cache"],
    url: "https://github.com/Shivarora22/llm-inference-engine",
  },
  {
    name: "ChatterDocs",
    lang: "JavaScript",
    status: "fully offline",
    desc: "Fully-local AI document chat backend — Mistral 7B via Ollama, zero external API calls. Express.js REST API with TF-IDF document retrieval for context injection before every query. Model-agnostic: swap in any Ollama model. Paired with ChatterDocsUI on the frontend.",
    tags: ["Node.js", "Express", "Ollama", "Mistral 7B", "TF-IDF"],
    url: "https://github.com/Shivarora22/ChatterDocs",
  },
  {
    name: "fastAPI-langchain",
    lang: "Python",
    status: "chained",
    desc: "FastAPI service wiring LangChain to locally-hosted LLMs via Ollama — a clean REST boundary over local model orchestration.",
    tags: ["FastAPI", "LangChain", "Ollama"],
    url: "https://github.com/Shivarora22/fastAPI-langchain",
  },
  {
    name: "next up: loading...",
    lang: "TBD",
    status: "in progress",
    wip: true,
    desc: "Always building. More experiments in AI infra, networking, and backend systems are cooking — watch the GitHub for what lands next.",
    tags: ["???"],
    url: "https://github.com/Shivarora22?tab=repositories",
  },
];

export const skills = {
  Languages: ["JavaScript", "Python", "C++", "Java"],
  Frameworks: ["Node.js", "Express.js", "FastAPI", "LangChain", "Puppeteer"],
  "AI / LLM": [
    "Ollama", "llama.cpp", "vLLM", "RAG Pipelines",
    "HuggingFace Transformers", "OpenAI API", "Gemini API", "Alibaba API",
  ],
  Infra: ["Docker", "CI/CD", "GCP", "Git", "Git LFS"],
  Data: ["MySQL", "SQLite3", "MongoDB", "Firebase"],
};
