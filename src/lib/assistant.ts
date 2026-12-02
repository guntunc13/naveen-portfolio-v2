/**
 * "Ask My Portfolio" — a local, retrieval-style assistant.
 *
 * It never calls an external API. Questions are matched to intents by keyword
 * scoring, and every answer is assembled from `portfolio.ts`, so it can only
 * say what the portfolio already says. Unknown questions get an honest
 * "not in my portfolio data" reply with a pointer to contact details.
 *
 * To upgrade to a real LLM later, send the question plus `buildKnowledgeBase()`
 * to a serverless function you own (never put API keys in frontend code).
 */
import { portfolio } from '../data/portfolio'

export interface Reply { text: string; links?: { label: string; href: string }[] }

const P = portfolio
const NAME = P.person.shortName
const HE = P.person.pronoun === 'she' ? 'she' : P.person.pronoun === 'they' ? 'they' : 'he'
const HIS = HE === 'she' ? 'her' : HE === 'they' ? 'their' : 'his'
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const allSkills = P.skills.flatMap((g) => g.items.map((item) => ({ item, category: g.category })))

function norm(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9+#./ ]/g, ' ').replace(/\s+/g, ' ').trim()
}

/** Find skills mentioned in the question (e.g. "kubernetes", "pinecone"). */
function findMentionedSkills(q: string) {
  const nq = ` ${norm(q)} `
  const hits = new Set<string>()
  for (const { item } of allSkills) {
    const variants = item.split(/\s*[/·]\s*|\s*\(\s*|\s*\)\s*/).map(norm).filter((v) => v.length > 1)
    for (const v of [norm(item), ...variants]) {
      if (v && (nq.includes(` ${v} `) || (v.length > 4 && nq.includes(v)))) hits.add(item)
    }
  }
  return [...hits]
}

function whereUsed(skill: string) {
  const full = norm(skill.replace(/\(.*\)/, ''))
  const last = full.split(/[ /]+/).filter((w) => w.length > 3).pop()
  return P.experience
    .filter((e) => [...e.stack, ...e.highlights, ...e.details].some((t) => {
      const nt = norm(t)
      return nt.includes(full) || (last ? nt.includes(last) : false)
    }))
    .map((e) => e.company)
}

// Common words that hint at a topic but shouldn't outweigh a specific one ("experience with RAG").
const WEAK = new Set(['experience', 'professional', 'worked', 'years', 'tools', 'stack', 'build', 'built', 'where', 'now', 'production', 'pipeline', 'pipelines'])

const contactLinks = () => [
  { label: 'Email', href: `mailto:${P.contact.email}` },
  ...(P.contact.linkedin ? [{ label: 'LinkedIn', href: P.contact.linkedin }] : []),
  { label: 'Contact section', href: '#contact' },
]

type Intent = { id: string; keys: string[]; answer: () => Reply }

const INTENTS: Intent[] = [
  {
    id: 'greeting',
    keys: ['hi', 'hello', 'hey', 'who are you', 'what can you do', 'help'],
    answer: () => ({
      text: `Hi! I answer questions about ${NAME}'s experience using only the verified information on this site. Try asking about ${HIS} experience, RAG work, cloud platforms or how to get in touch.`,
    }),
  },
  {
    id: 'experience',
    keys: ['experience', 'background', 'career', 'worked', 'companies', 'employers', 'work history', 'years', 'professional', 'jobs', 'roles'],
    answer: () => ({
      text:
        `${NAME} has 10+ years of experience across ML/LLM engineering, data science and data engineering:\n\n` +
        P.experience.map((e) => `• ${e.role} — ${e.company} (${e.start} – ${e.end})`).join('\n'),
      links: [{ label: 'View timeline', href: '#experience' }],
    }),
  },
  {
    id: 'current',
    keys: ['current', 'currently', 'now', 'present', 'today', 'latest role'],
    answer: () => {
      const e = P.experience[0]
      return {
        text: `${cap(HE)} is currently a ${e.role} at ${e.company} (since ${e.start}). ${e.summary} Highlights:\n\n` + e.highlights.map((h) => `• ${h}`).join('\n'),
        links: [{ label: 'Experience', href: '#experience' }],
      }
    },
  },
  {
    id: 'specialize',
    keys: ['specialize', 'specialise', 'specialty', 'expertise', 'technologies', 'tech stack', 'stack', 'skills', 'tools', 'good at', 'strengths', 'ai technologies'],
    answer: () => {
      const pick = (c: string) => P.skills.find((s) => s.category === c)?.items.slice(0, 8).join(', ')
      return {
        text:
          `${NAME} specializes in Generative AI, LLMs and production ML:\n\n` +
          `• GenAI & LLMs: ${pick('Generative AI & LLMs')}\n` +
          `• Agentic AI & RAG: ${pick('Agentic AI & RAG')}\n` +
          `• ML: ${pick('AI & Machine Learning')}\n` +
          `• MLOps: ${pick('MLOps & DevOps')}`,
        links: [{ label: 'All skills', href: '#skills' }],
      }
    },
  },
  {
    id: 'rag',
    keys: ['rag', 'retrieval', 'vector', 'embedding', 'embeddings', 'semantic search', 'pinecone', 'faiss', 'weaviate', 'hybrid search', 'graphrag'],
    answer: () => ({
      text:
        `Yes — RAG is a core part of ${HIS} current work. At Synchrony Financial ${HE} architects modular RAG pipelines with LangChain and Vertex AI, ` +
        `builds vector retrieval layers on FAISS, Pinecone and Weaviate across financial and regulatory documents, and grounds Gemini and fine-tuned LLaMA 2 / Mistral models on the retrieved context. ` +
        `${cap(HIS)} resume also lists hybrid search, Google Vector Search and GraphRAG.`,
      links: [{ label: 'RAG project', href: '#projects' }, { label: 'Architecture', href: '#architecture' }],
    }),
  },
  {
    id: 'cloud',
    keys: ['cloud', 'aws', 'gcp', 'google cloud', 'amazon', 'azure', 'platforms', 'sagemaker', 'vertex'],
    answer: () => ({
      text:
        `${NAME} works primarily on Google Cloud and AWS.\n\n` +
        `• Google Cloud (Synchrony): Vertex AI, GKE, Cloud Run, Cloud Functions, BigQuery, Cloud Storage, Secret Manager.\n` +
        `• AWS (Citi, Express Scripts, Walmart): SageMaker & SageMaker Pipelines, Bedrock, EKS, Lambda, Glue, Redshift, S3, CloudWatch.`,
      links: [{ label: 'Skills', href: '#skills' }],
    }),
  },
  {
    id: 'llm',
    keys: ['llm', 'llms', 'fine tune', 'fine-tune', 'fine tuning', 'finetuning', 'fine-tuning', 'llama', 'mistral', 'gemini', 'lora', 'peft', 'prompt', 'gpt', 'language model'],
    answer: () => ({
      text:
        `${cap(HE)} has fine-tuned LLaMA 2 and Mistral with Hugging Face Transformers, integrated Google Gemini and the PaLM API into enterprise pipelines, ` +
        `and manages prompt versioning with PromptLayer. ${cap(HIS)} resume lists LoRA, QLoRA and PEFT techniques, local LLMs via Ollama, and serving LLMs on GKE with BentoML, KServe and Ray.`,
      links: [{ label: 'Projects', href: '#projects' }],
    }),
  },
  {
    id: 'agentic',
    keys: ['agent', 'agents', 'agentic', 'multi agent', 'orchestration', 'langchain', 'langgraph', 'tools'],
    answer: () => ({
      text:
        `${NAME}'s resume lists Agentic AI, agentic programming and production LLM customization for agentic systems, built with LangChain and LangSmith, ` +
        `plus reasoning patterns such as Chain-of-Thought and Tree-of-Thought. ${cap(HE)} also orchestrates concurrent LLM workloads with Ray.`,
      links: [{ label: 'Skills', href: '#skills' }],
    }),
  },
  {
    id: 'mlops',
    keys: ['mlops', 'llmops', 'deploy', 'deployment', 'production', 'monitoring', 'ci cd', 'cicd', 'kubernetes', 'docker', 'pipeline', 'pipelines', 'mlflow'],
    answer: () => ({
      text:
        `${NAME} has taken models to production at every role since 2021: MLflow, DVC and TFX for lifecycle and lineage; Docker, Kubernetes (GKE/EKS), Helm and Terraform for infrastructure; ` +
        `GitHub Actions for CI/CD; Triton, TensorFlow Serving, BentoML and KServe for serving; and Prometheus, Grafana, CloudWatch and Evidently AI for monitoring and drift detection.`,
      links: [{ label: 'Experience', href: '#experience' }],
    }),
  },
  {
    id: 'projects',
    keys: ['project', 'projects', 'portfolio', 'built', 'build', 'shipped', 'examples', 'github'],
    answer: () => ({
      text:
        `Highlighted work:\n\n` +
        P.projects.map((p) => `• ${p.title} — ${p.context}${p.kind === 'concept' ? ' (concept demo)' : ''}`).join('\n') +
        (P.contact.github ? '' : `\n\nPublic GitHub repositories aren't linked yet.`),
      links: [{ label: 'View projects', href: '#projects' }],
    }),
  },
  {
    id: 'education',
    keys: ['education', 'degree', 'university', 'college', 'study', 'studied', 'bachelor', 'school'],
    answer: () => ({
      text: P.education.map((e) => `${NAME} holds a ${e.degree}${e.school ? ` from ${e.school}` : ''}${e.location ? ` (${e.location})` : ''}.`).join(' '),
      links: [{ label: 'Education', href: '#education' }],
    }),
  },
  {
    id: 'certs',
    keys: ['certification', 'certifications', 'certified', 'certificate', 'certificates'],
    answer: () => ({
      text: P.certifications.length
        ? `Certifications: ${P.certifications.map((c) => `${c.name} (${c.issuer}${c.year ? `, ${c.year}` : ''})`).join('; ')}.`
        : `No certifications are listed in ${NAME}'s portfolio. For anything specific, please reach out directly.`,
      links: P.certifications.length ? [{ label: 'Education', href: '#education' }] : contactLinks(),
    }),
  },
  {
    id: 'contact',
    keys: ['contact', 'email', 'phone', 'reach', 'hire', 'call', 'connect', 'linkedin', 'get in touch', 'interview'],
    answer: () => ({
      text: `You can reach ${NAME} at ${P.contact.email}${P.contact.phone ? ` or ${P.contact.phone}` : ''}. ${P.contact.linkedin ? `${cap(HE)}'s also on LinkedIn.` : ''}`.trim(),
      links: contactLinks(),
    }),
  },
  {
    id: 'resume',
    keys: ['resume', 'cv', 'download'],
    answer: () => ({
      text: `You can download ${NAME}'s resume as a PDF.`,
      links: [{ label: 'Download resume', href: `${import.meta.env.BASE_URL}${P.contact.resumeUrl}` }],
    }),
  },
  {
    id: 'location',
    keys: ['location', 'located', 'based', 'where', 'relocate', 'remote', 'visa', 'authorization', 'sponsorship'],
    answer: () => ({
      text: `${NAME} is based in the ${P.person.location}. Details like relocation, remote preference or work authorization aren't part of this portfolio — please ask ${HIM()} directly.`,
      links: contactLinks(),
    }),
  },
  {
    id: 'industries',
    keys: ['industry', 'industries', 'domain', 'finance', 'financial', 'banking', 'healthcare', 'retail'],
    answer: () => ({
      text: `${NAME} has worked across: ` + P.industries.map((i) => `${i.name} (${i.where})`).join('; ') + '.',
    }),
  },
]

function HIM() { return HE === 'she' ? 'her' : HE === 'they' ? 'them' : 'him' }

export function answer(question: string): Reply {
  const q = ` ${norm(question)} `
  if (!q.trim()) return { text: 'Ask me anything about the portfolio.' }

  // Score intents by keyword hits (multi-word keys weigh more).
  let best: { intent: Intent; score: number } | null = null
  for (const intent of INTENTS) {
    let score = 0
    for (const k of intent.keys) {
      const nk = norm(k)
      if (q.includes(` ${nk} `) || (nk.length > 5 && q.includes(nk))) score += nk.includes(' ') ? 2 : WEAK.has(nk) ? 0.5 : 1
    }
    if (score > 0 && (!best || score > best.score)) best = { intent, score }
  }

  // Specific technology lookup ("Does he know Kubernetes?") when no strong topical intent.
  const mentioned = findMentionedSkills(question)
  const generic = new Set(['RAG', 'Agentic AI', 'GPT'])
  const specific = mentioned.filter((m) => !generic.has(m))
  if (specific.length && (!best || best.score < 2 || ['specialize', 'mlops', 'llm', 'cloud'].includes(best.intent.id))) {
    const lines = specific.slice(0, 4).map((m) => {
      const cat = allSkills.find((s) => s.item === m)?.category
      const used = whereUsed(m)
      return `• ${m} — listed under ${cat}${used.length ? `; used at ${used.join(', ')}` : ''}.`
    })
    return {
      text: `Yes. From ${NAME}'s resume:\n\n${lines.join('\n')}`,
      links: [{ label: 'Skills', href: '#skills' }, { label: 'Experience', href: '#experience' }],
    }
  }

  if (best) return best.intent.answer()

  return {
    text: `I can only answer from ${NAME}'s verified portfolio, and I don't have information on that. Try asking about ${HIS} experience, skills, RAG, cloud platforms or education — or contact ${HIM()} directly.`,
    links: contactLinks(),
  }
}

export const SUGGESTIONS = [
  'What is his professional experience?',
  'What AI technologies does he specialize in?',
  'Does he have experience with RAG?',
  'Which cloud platforms has he worked with?',
  'How can I contact him?',
]
