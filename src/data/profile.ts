// Everything personal on the site lives here. Edit this file to update text.

export const profile = {
  name: 'Eashwaradhinesh K',
  initials: 'EK',
  role: 'AI/ML Engineer',
  location: 'Madurai, India',
  availability: 'Open to AI/ML roles · Bengaluru / Chennai / Remote',
  headline: 'I build production-ready AI systems that run real businesses.',
  headlineAccent: 'production-ready',
  intro:
    'Aspiring AI/ML Engineer working across GenAI engineering, agentic AI, LLM integration and evaluation, and full-stack development. I turn 5 years of HVAC field-service operations into AI tools a team uses every day.',
  email: 'dhinesh181999@gmail.com',
  github: 'https://github.com/EASHWARADHINESH-coder',
  linkedin: 'https://www.linkedin.com/in/eashwaradhinesh-k-6b9272185',
  resumeUrl: '/Eashwaradhinesh_K_Resume.pdf',
  stats: [
    { value: '5+', label: 'yrs field ops' },
    { value: '2', label: 'apps in production' },
    { value: '4', label: 'AI/ML projects' },
  ],
};

export const about =
  'I spent five years fixing HVAC systems on-site, so I know the business problems first-hand. Now I build the AI that solves them: agents, retrieval, recommendation and vision models, all wrapped in reliable APIs.';

export const skillGroups: { title: string; items: string[] }[] = [
  { title: 'GenAI & LLMs', items: ['RAG', 'LangGraph', 'LangChain', 'MCP', 'Prompt Engineering', 'Groq', 'Ollama'] },
  { title: 'ML / Deep Learning', items: ['PyTorch', 'TensorFlow / Keras', 'Scikit-learn', 'NLP', 'CNNs', 'Pandas', 'NumPy'] },
  { title: 'Backend & Data', items: ['Python', 'FastAPI', 'SQLModel', 'REST APIs', 'SQL', 'PostgreSQL', 'SQLite'] },
  { title: 'Tools & Frontend', items: ['React', 'TypeScript', 'Docker', 'Nginx', 'Git / GitHub', 'Streamlit'] },
];

export const experience = [
  {
    period: 'Sept 2021 — Present',
    company: 'Brite Engineers',
    place: 'Madurai, India',
    role: 'HVAC Service Engineer & In-house AI Developer',
    points: [
      'Translated 5 years of HVAC field-service operations into data models, business rules and AI applications.',
      "Built and maintain the company's AI-powered Service Tracker CRM, used daily by the service team.",
      'Built a sales-commission tracker (FastAPI, React) that matches monthly commission statements with machine and warranty records, so claims are accurate and on time.',
      'Handle breakdown, service and preventive-maintenance work for customers, which shapes how the CRM and its AI tools are designed.',
    ],
  },
];

export const education = [
  { kind: 'Certification', title: 'Master Data Science Program (4 months)', org: 'GUVI | HCL · GUVI Geek Network', year: 'Issued July 2026' },
  { kind: 'Degree', title: 'B.E. in Mechanical Engineering', org: 'KLN College of Engineering', year: '2020' },
];
