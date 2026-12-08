/**
 * ─── HOW TO ADD A NEW PROJECT ───────────────────────────────────────────────
 * Copy one of the objects below, paste it into the `projects` array, and edit
 * the fields. The card number (01, 02 …) comes from its position in the list,
 * so put your strongest projects first. Nothing else needs to change.
 *
 *  - status:     'In production' (teal dot) | 'Case study' | 'In progress' (amber dot)
 *  - links:      optional. Add `github` and/or `demo` URLs when the repo is public.
 *  - featured:   optional. A featured card spans the full width on desktop.
 * ────────────────────────────────────────────────────────────────────────────
 */

export type ProjectStatus = 'In production' | 'Case study' | 'In progress';

export interface Project {
  id: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  stack: string[];
  links?: { github?: string; demo?: string };
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'service-tracker',
    title: 'AI-Powered Service Tracker',
    category: 'Agentic AI · CRM · Full-stack',
    status: 'In production',
    featured: true,
    links: { github: 'https://github.com/EASHWARADHINESH-coder/brite-hvac-service-tracker' },
    summary:
      'An agentic CRM that runs HVAC field-service operations end to end: tickets, customers, materials and technician work. Used daily by the service team.',
    highlights: [
      'LangGraph tool-calling agent that answers questions and takes actions on live data, with streaming replies and human approval before every change',
      'RAG semantic search over service documents using local embeddings and sqlite-vec',
      'MCP server so AI assistants such as Claude Desktop can safely query live CRM data through read-only tools',
      'Production-ready AI layer: caching, retries, circuit breaker, Ollama → Groq failover, prompt-injection guard and rate limits',
      'Agent memory (facts, examples, saved chats) and an accuracy benchmark to measure and improve LLM answers',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'Groq', 'Ollama', 'sqlite-vec', 'MCP', 'React', 'TypeScript', 'Docker', 'Nginx'],
  },
  {
    id: 'sales-commission',
    title: 'Additional Sales Commission Tracker',
    category: 'Automation · Finance · Full-stack',
    status: 'In production',
    summary:
      'Matches monthly commission statements against machine and warranty records, so every commission claim is accurate and on time.',
    highlights: [
      'Machine register linked to customer IDs, component numbers and warranty end dates',
      'Upload monthly commission statements and match them to installed machines automatically',
      'Tracks commission rates, billing stages and partial billing for every machine',
      'Claims log plus a repository of every uploaded file, with AMC renewal tracking',
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'React', 'Vite'],
  },
  {
    id: 'recommender',
    title: 'Enterprise-Grade Recommendation System',
    category: 'Recommender systems · Deep learning',
    status: 'Case study',
    links: { github: 'https://github.com/EASHWARADHINESH-coder/Enterprise-Grade-Recommendation-System-with-Deep-Learning' },
    summary:
      'An end-to-end e-commerce recommender that blends collaborative filtering, NLP and a neural model into one weighted hybrid ranker.',
    highlights: [
      'Item-based CF + SVD, TF-IDF content model and a PyTorch Neural Collaborative Filtering model',
      'Synthetic dataset that models sparsity, popularity bias, long-tail items and cold-start users',
      'Benchmarked six models on Precision, Recall, MAP, NDCG, catalogue coverage and diversity; the hybrid won',
      'FastAPI REST API and Streamlit dashboard with an explainability module',
    ],
    stack: ['Python', 'PyTorch', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit'],
  },
  {
    id: 'fish-classifier',
    title: 'Fish Species Classification',
    category: 'Computer vision · Transfer learning',
    status: 'Case study',
    links: { github: 'https://github.com/EASHWARADHINESH-coder/Fish_Species_Classification' },
    summary: 'A multi-class image classifier built by fine-tuning a MobileNet CNN pretrained on ImageNet.',
    highlights: [
      'Image preprocessing, data augmentation and fine-tuning for better accuracy on unseen images',
      'Streamlit web app with instant predictions and confidence scores',
      'Shows a probability for every species, not just the top label',
    ],
    stack: ['Python', 'TensorFlow / Keras', 'MobileNet', 'Scikit-learn', 'Streamlit'],
  },
];
