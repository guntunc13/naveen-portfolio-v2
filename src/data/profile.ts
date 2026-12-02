/**
 * All site content lives here. Every statement is taken from Naveen's resume
 * and LinkedIn profile — edit this file to update the site.
 */

const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Naveen Chowdary Guntu',
  shortName: 'Naveen',
  titles: ['AI/ML Engineer', 'Generative AI', 'Agentic AI'],
  tagline: 'Building Intelligent Systems That Turn Data Into Real-World Impact.',
  location: 'United States',
  email: 'guntunc13@gmail.com',
  phoneDisplay: '+1 (803) 701-9266',
  phoneHref: 'tel:+18037019266',
  linkedin: 'https://www.linkedin.com/in/naveenchowdary-guntu-a5b38b176',
  /**
   * Add your GitHub profile URL here, e.g. 'https://github.com/your-username'.
   * GitHub links stay hidden until this is set, so the site never shows a broken link.
   */
  github: '',
  /**
   * Optional contact form. Paste a form endpoint (for example a Formspree URL
   * such as 'https://formspree.io/f/xxxxxxx') to show the form. Left empty,
   * the contact section shows direct email/phone/LinkedIn options only.
   */
  formEndpoint: '',
  resumePdf: `${base}resume/Naveen_Chowdary_Guntu_Resume.pdf`,
  resumeDocx: `${base}resume/Naveen_Chowdary_Guntu_Resume.docx`,
  portraitWebp: `${base}images/portrait.webp`,
  portraitPng: `${base}images/portrait.png`,
}

export const about = {
  lead:
    'I build practical AI systems — from machine learning models to production LLM applications that are deployed, monitored and used every day.',
  paragraphs: [
    'I’m a GenAI/AI Engineer with 10+ years of experience across Python, ML/LLM engineering and data engineering. My work spans financial services, healthcare and retail, and focuses on helping teams find information, understand complex documents and automate repetitive work.',
    'At Synchrony Financial I build Generative AI applications for financial document search, summarization and question answering — RAG pipelines on LangChain and Vertex AI with Gemini, fine-tuned LLaMA 2 and Mistral models, and vector retrieval on FAISS, Pinecone and Weaviate. Before that I built ML pipelines, model serving, APIs and MLOps at Citi, Express Scripts and Walmart, and started my career as a SQL developer at HDFC Bank.',
    'I enjoy translating business needs into reliable AI applications and working with engineering, data and business teams to take solutions from development into everyday use.',
  ],
  focus: [
    { title: 'AI & Machine Learning', text: 'Supervised and unsupervised learning, deep learning, NLP and explainable AI (SHAP, LIME).' },
    { title: 'Generative AI & LLMs', text: 'Fine-tuning LLaMA 2 and Mistral with LoRA/QLoRA/PEFT; Gemini, PaLM API and Hugging Face Transformers.' },
    { title: 'Agentic AI', text: 'LLM customization for agentic systems, agentic programming, Chain-of-Thought and Tree-of-Thought patterns.' },
    { title: 'Retrieval-Augmented Generation', text: 'Modular RAG and GraphRAG, hybrid search, document chunking and vector retrieval.' },
    { title: 'Python & APIs', text: 'Secure FastAPI services with OAuth2, Flask and Django, and serverless endpoints on Cloud Run and Lambda.' },
    { title: 'Cloud', text: 'Google Cloud (Vertex AI, GKE, BigQuery, Cloud Run) and AWS (SageMaker, Bedrock, EKS, Lambda, Glue).' },
    { title: 'MLOps & LLMOps', text: 'MLflow, DVC, TFX, PromptLayer, Evidently AI, CI/CD with GitHub Actions, monitoring with Prometheus and Grafana.' },
  ],
  facts: [
    { label: 'Experience', value: '10+ years' },
    { label: 'Industries', value: 'Financial services, healthcare, retail' },
    { label: 'Education', value: 'Bachelor’s in Computer Science' },
    { label: 'Based in', value: 'United States' },
  ],
}

/** `icon` refers to a key in src/components/ui/BrandIcon.tsx (simple-icons). */
export type Skill = { name: string; icon?: string }
export type SkillGroup = { id: string; title: string; blurb: string; skills: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    id: 'genai',
    title: 'Generative AI & LLMs',
    blurb: 'Building, tuning and serving language models.',
    skills: [
      { name: 'Gemini', icon: 'gemini' },
      { name: 'LLaMA 2', icon: 'meta' },
      { name: 'Mistral', icon: 'mistral' },
      { name: 'Hugging Face Transformers', icon: 'huggingface' },
      { name: 'PaLM API' },
      { name: 'GPT, Claude, Gemma' },
      { name: 'LoRA, QLoRA, PEFT' },
      { name: 'RAG & GraphRAG' },
      { name: 'Prompt engineering & versioning' },
      { name: 'Ollama', icon: 'ollama' },
      { name: 'Groq & NVIDIA NIM', icon: 'nvidia' },
      { name: 'Whisper & CLIP' },
      { name: 'Stable Diffusion' },
    ],
  },
  {
    id: 'agentic',
    title: 'Agentic AI Frameworks',
    blurb: 'Orchestrating LLM reasoning and tools.',
    skills: [
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangSmith' },
      { name: 'PromptLayer' },
      { name: 'Agentic programming' },
      { name: 'Chain of Thought' },
      { name: 'Tree of Thought' },
      { name: 'Knowledge graphs', icon: 'neo4j' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning & Deep Learning',
    blurb: 'Models, evaluation and explainability.',
    skills: [
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Keras', icon: 'keras' },
      { name: 'scikit-learn', icon: 'sklearn' },
      { name: 'XGBoost & LightGBM' },
      { name: 'BERT, RoBERTa, T5' },
      { name: 'spaCy & NLTK', icon: 'spacy' },
      { name: 'CNN, RNN, LSTM' },
      { name: 'SHAP & LIME' },
      { name: 'Time series (ARIMA)' },
    ],
  },
  {
    id: 'lang',
    title: 'Programming Languages',
    blurb: 'Python first, with SQL close behind.',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL & PL/SQL' },
      { name: 'Java' },
      { name: 'JavaScript' },
      { name: 'R', icon: 'r' },
      { name: 'Scala' },
      { name: 'Go', icon: 'go' },
      { name: 'C / C++', icon: 'cpp' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    blurb: 'Production AI on Google Cloud and AWS.',
    skills: [
      { name: 'Google Cloud', icon: 'gcp' },
      { name: 'Vertex AI' },
      { name: 'GKE, Cloud Run, Cloud Functions' },
      { name: 'BigQuery', icon: 'bigquery' },
      { name: 'AWS SageMaker' },
      { name: 'AWS Bedrock' },
      { name: 'Amazon EKS & Lambda' },
      { name: 'S3, EC2, EMR, Glue' },
      { name: 'CloudWatch' },
    ],
  },
  {
    id: 'mlops',
    title: 'MLOps & DevOps',
    blurb: 'Shipping, serving and watching models.',
    skills: [
      { name: 'MLflow', icon: 'mlflow' },
      { name: 'DVC', icon: 'dvc' },
      { name: 'TFX' },
      { name: 'Evidently AI' },
      { name: 'BentoML & KServe', icon: 'bentoml' },
      { name: 'Triton & TF Serving' },
      { name: 'Ray', icon: 'ray' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Helm', icon: 'helm' },
      { name: 'Terraform', icon: 'terraform' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Argo Workflows', icon: 'argo' },
      { name: 'Jenkins', icon: 'jenkins' },
      { name: 'Prometheus', icon: 'prometheus' },
      { name: 'Grafana', icon: 'grafana' },
      { name: 'FastAPI', icon: 'fastapi' },
    ],
  },
  {
    id: 'data',
    title: 'Data Engineering',
    blurb: 'Pipelines that feed training and inference.',
    skills: [
      { name: 'Apache Airflow', icon: 'airflow' },
      { name: 'Spark & PySpark', icon: 'spark' },
      { name: 'AWS Glue' },
      { name: 'Snowflake', icon: 'snowflake' },
      { name: 'Feast feature store' },
      { name: 'Apache Kafka', icon: 'kafka' },
      { name: 'Hadoop (Hive, Pig)' },
      { name: 'Informatica PowerCenter' },
      { name: 'Pandas & NumPy', icon: 'pandas' },
    ],
  },
  {
    id: 'db',
    title: 'Databases & Vector Databases',
    blurb: 'Retrieval stores and relational systems.',
    skills: [
      { name: 'FAISS' },
      { name: 'Pinecone' },
      { name: 'Weaviate' },
      { name: 'Qdrant', icon: 'qdrant' },
      { name: 'Milvus', icon: 'milvus' },
      { name: 'Chroma' },
      { name: 'Neo4j', icon: 'neo4j' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQL Server' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Amazon Redshift' },
      { name: 'Teradata' },
    ],
  },
]

export type Role = {
  company: string
  role: string
  period: string
  location?: string
  summary: string
  highlights: string[]
  stack: string[]
}

export const experience: Role[] = [
  {
    company: 'Synchrony Financial',
    role: 'GenAI/AI Engineer',
    period: 'Jan 2025 – Present',
    location: 'Connecticut',
    summary: 'Generative AI applications for financial document search, summarization and question answering.',
    highlights: [
      'Architected modular RAG pipelines with LangChain and Vertex AI, combining financial document embeddings, vector search and LLMs for enterprise knowledge retrieval and summarization.',
      'Fine-tuned LLaMA 2 and Mistral with Hugging Face Transformers and the PaLM API, and integrated Google Gemini for regulatory report automation and context-aware retrieval.',
      'Engineered vector retrieval layers on FAISS, Pinecone and Weaviate across financial records, regulatory documents and internal research libraries.',
      'Designed multi-model serving with BentoML and KServe on GKE, and built distributed generation workflows with Ray for large-scale summarization and Q&A.',
      'Centralized prompt management with PromptLayer, and drift and model-health tracking with Evidently AI.',
      'Deployed multimodal pipelines using Whisper for speech-to-text and CLIP for image-text embeddings.',
      'Secured LLM endpoints on Cloud Run and Cloud Functions with Cloud IAM and Secret Manager; provisioned with Terraform and Helm; shipped through GitHub Actions; monitored with Prometheus and Grafana.',
    ],
    stack: ['LangChain', 'Vertex AI', 'Gemini', 'LLaMA 2', 'Mistral', 'FAISS', 'Pinecone', 'Weaviate', 'BentoML', 'KServe', 'Ray', 'GKE', 'Airflow', 'BigQuery', 'MLflow', 'TFX', 'PromptLayer', 'Evidently AI'],
  },
  {
    company: 'Citi',
    role: 'GenAI/ML Engineer',
    period: 'Aug 2023 – Dec 2024',
    summary: 'Cloud-native ML pipelines, model serving and secure prediction APIs on AWS.',
    highlights: [
      'Architected ML pipelines with SageMaker Pipelines, Argo Workflows and Apache Airflow for reproducible training, validation and deployment.',
      'Built centralized feature infrastructure with Feast, serving real-time and batch features from S3 and PostgreSQL.',
      'Automated model versioning, lineage and deployment with MLflow integrated with Kubernetes workloads.',
      'Deployed scalable model endpoints with Triton Inference Server and TensorFlow Serving on Amazon EKS, with dynamic GPU workload scaling.',
      'Delivered low-latency FastAPI services secured with OAuth2 and AWS Secrets Manager.',
      'Standardized infrastructure with Terraform, Helm and Kustomize, with secrets in Vault and CI/CD on GitHub Actions.',
      'Operationalized SHAP and LIME explainability reports in reporting dashboards.',
    ],
    stack: ['AWS SageMaker', 'Argo', 'Airflow', 'Feast', 'MLflow', 'Triton', 'TF Serving', 'Amazon EKS', 'FastAPI', 'Terraform', 'Helm', 'Vault', 'CloudWatch', 'SHAP', 'LIME'],
  },
  {
    company: 'Express Scripts',
    role: 'Data Scientist',
    period: 'Apr 2022 – Jul 2023',
    location: 'St. Louis, MO',
    summary: 'Reproducible ML workflows from feature engineering to monitored production releases.',
    highlights: [
      'Designed ML pipelines with DVC and Git for dataset versioning, feature engineering and checkpoint tracking.',
      'Used MLflow for experiment tracking and lineage to support model comparison and audit readiness.',
      'Deployed models through AWS SageMaker inference endpoints with A/B testing and production rollouts.',
      'Built FastAPI inference endpoints and automated build-and-train pipelines with GitHub Actions.',
      'Developed Python monitoring scripts to detect data drift and inference anomalies.',
      'Benchmarked models across PyTorch and TensorFlow 2.x under constrained, secure environments.',
    ],
    stack: ['Python', 'MLflow', 'DVC', 'PyTorch', 'TensorFlow', 'AWS SageMaker', 'FastAPI', 'Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins'],
  },
  {
    company: 'Walmart',
    role: 'Machine Learning Engineer / Data Scientist',
    period: 'May 2021 – Mar 2022',
    location: 'Bentonville, AR',
    summary: 'NLP, anomaly detection and data pipelines on AWS.',
    highlights: [
      'Developed NLP models to extract insights from unstructured financial text such as market news and earnings reports.',
      'Integrated OCR and GenAI Python libraries to extract and summarize critical data from contracts and reports.',
      'Applied machine learning to detect anomalies in transactional data, reducing manual review time and identifying potential fraud.',
      'Integrated Hugging Face models into API services for security analytics on vulnerabilities and threat patterns.',
      'Built ETL processes in AWS Glue moving campaign data from S3 into Amazon Redshift.',
      'Managed infrastructure as code with Terraform and CloudFormation, and Kubernetes clusters on Amazon EKS.',
    ],
    stack: ['Python', 'NLP', 'Hugging Face', 'AWS Glue', 'Redshift', 'Snowflake', 'PySpark', 'Terraform', 'CloudFormation', 'Amazon EKS', 'Docker'],
  },
  {
    company: 'HDFC Bank',
    role: 'SQL Developer',
    period: 'Aug 2015 – Dec 2019',
    location: 'India',
    summary: 'Data warehouse ETL, SQL development and performance tuning.',
    highlights: [
      'Developed SQL queries, stored procedures, functions and triggers for extraction, transformation and reporting.',
      'Built and maintained ETL processes integrating multiple source systems into the data warehouse, including Slowly Changing Dimensions.',
      'Improved query performance with execution-plan analysis, indexing and partitioning.',
      'Implemented data validation and source-to-target reconciliation checks.',
      'Supported dimensional modeling with fact and dimension tables for BI reporting.',
    ],
    stack: ['SQL', 'PL/SQL', 'ETL', 'Data warehousing', 'Dimensional modeling'],
  },
]

export type Project = {
  id: string
  title: string
  context: string
  problem: string
  solution: string
  architecture: string[]
  stack: string[]
  outcome: string
}

export const projects: Project[] = [
  {
    id: 'rag',
    title: 'Enterprise RAG for financial documents',
    context: 'Synchrony Financial',
    problem: 'Teams needed to search, summarize and ask questions across financial records, regulatory documents and internal research libraries.',
    solution: 'Modular retrieval-augmented generation pipelines that ground LLM answers in retrieved document context, with centrally versioned prompts.',
    architecture: ['Document embeddings', 'Vector retrieval (FAISS / Pinecone / Weaviate)', 'Gemini & fine-tuned LLMs', 'Context-aware answer'],
    stack: ['LangChain', 'Vertex AI', 'Gemini', 'LLaMA 2', 'Mistral', 'PromptLayer'],
    outcome: 'Enterprise knowledge retrieval, document summarization and regulatory report automation in production pipelines.',
  },
  {
    id: 'serving',
    title: 'Scalable multi-model LLM serving',
    context: 'Synchrony Financial',
    problem: 'Large document workloads required parallel, low-latency inference across several models.',
    solution: 'Containerized LLMs and diffusion models served with BentoML and KServe on GKE, with Ray orchestrating concurrent inference.',
    architecture: ['GitHub Actions CI/CD', 'BentoML / KServe on GKE', 'Ray distributed workers', 'Prometheus & Grafana'],
    stack: ['BentoML', 'KServe', 'Ray', 'GKE', 'Helm', 'Terraform', 'Evidently AI'],
    outcome: 'Elastic scaling of LLM inference with observability over latency, model health and resource use.',
  },
  {
    id: 'idp',
    title: 'Intelligent document & multimodal processing',
    context: 'Walmart and Synchrony Financial',
    problem: 'Critical information was locked in contracts, reports, audio and images.',
    solution: 'OCR and GenAI extraction and summarization for contracts and reports; Whisper and CLIP pipelines for structured knowledge from multimedia.',
    architecture: ['OCR / Whisper / CLIP', 'NLP extraction', 'LLM summarization', 'Structured knowledge'],
    stack: ['Python', 'OCR', 'Hugging Face', 'Whisper', 'CLIP', 'NLP'],
    outcome: 'Automated extraction and summarization of key data from unstructured documents and multimedia datasets.',
  },
  {
    id: 'pipelines',
    title: 'Cloud-native ML platform',
    context: 'Citi',
    problem: 'Model training, validation and deployment needed to be reproducible, governed and scalable.',
    solution: 'Orchestrated pipelines with a central feature store, tracked model lineage and GPU-scaled serving on EKS behind secure APIs.',
    architecture: ['Feast features (S3, PostgreSQL)', 'SageMaker / Argo / Airflow', 'MLflow registry', 'Triton on EKS + FastAPI'],
    stack: ['SageMaker Pipelines', 'Argo', 'Airflow', 'Feast', 'MLflow', 'Triton', 'FastAPI', 'Terraform'],
    outcome: 'Seamless experimentation-to-production transitions with secure, real-time prediction and monitoring services.',
  },
  {
    id: 'lifecycle',
    title: 'Reproducible ML lifecycle',
    context: 'Express Scripts',
    problem: 'Model releases had to be reproducible and audit-ready in a secure environment.',
    solution: 'Versioned data and models with DVC and MLflow, automated training in CI and SageMaker endpoints supporting A/B tests.',
    architecture: ['DVC + Git versioning', 'GitHub Actions training', 'MLflow tracking', 'SageMaker A/B endpoints'],
    stack: ['DVC', 'MLflow', 'GitHub Actions', 'AWS SageMaker', 'FastAPI', 'Kubernetes'],
    outcome: 'Audit-ready model comparison, continuous delivery and drift monitoring for production models.',
  },
  {
    id: 'anomaly',
    title: 'AI-powered anomaly detection',
    context: 'Walmart',
    problem: 'Transactional data needed manual review to surface potential fraud.',
    solution: 'Machine learning models that flag anomalous transactions, fed by automated AWS data pipelines.',
    architecture: ['S3 + AWS Glue ETL', 'Redshift / Snowflake', 'Anomaly models', 'Fraud review'],
    stack: ['Python', 'PySpark', 'AWS Glue', 'Redshift', 'Snowflake', 'scikit-learn'],
    outcome: 'Reduced manual review time and helped identify potential fraud.',
  },
]
