/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — single source of truth
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every piece of text on the site (and every answer from the "Ask My Portfolio"
 *  assistant) comes from this file. Update it whenever your resume changes.
 *
 *  Content was taken from:
 *    • Naveen_Chowdary_Resume.docx  (company names, dates, locations, skills)
 *    • LinkedIn profile export       (summary wording, industries)
 *
 *  Items marked `TODO` are placeholders: they were NOT found in either document.
 *  Empty strings / empty arrays are hidden on the site automatically.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { Portfolio } from './types'

export const portfolio: Portfolio = {
  meta: {
    siteTitle: 'Naveen Chowdary Guntu — GenAI / AI Engineer',
    description:
      'GenAI/AI Engineer with 10+ years across machine learning, LLM engineering, RAG pipelines, data engineering and MLOps on Google Cloud and AWS.',
  },

  person: {
    firstName: 'Naveen Chowdary',
    lastName: 'Guntu',
    shortName: 'Naveen',
    pronoun: 'he',
    headline: 'GenAI/AI Engineer · Data Scientist',
    location: 'United States',
    rotatingTitles: ['AI/ML Engineer', 'Generative AI Engineer', 'Agentic AI Engineer', 'LLM & RAG Engineer'],
    intro:
      'I build practical AI systems — from retrieval-augmented generation pipelines and fine-tuned LLMs to the MLOps platforms that run them in production. 10+ years across Python, ML/LLM engineering and data engineering, currently building Generative AI applications for document search, summarization and question answering at Synchrony Financial.',
    availability: '', // TODO (optional): e.g. "Open to Senior GenAI Engineer roles"
  },

  contact: {
    email: 'guntunc13@gmail.com',
    phone: '+1 803-701-9266',
    phoneHref: 'tel:+18037019266',
    linkedin: 'https://www.linkedin.com/in/naveenchowdary-guntu-a5b38b176',
    github: '', // TODO: add your GitHub profile URL, e.g. "https://github.com/your-username"
    resumeUrl: 'Naveen_Chowdary_Resume.pdf', // file lives in /public
  },

  about: {
    paragraphs: [
      'I’m an AI/GenAI Engineer and Data Scientist focused on building practical AI solutions — from developing machine learning models to deploying and monitoring applications in production. My experience spans financial services, healthcare and retail.',
      'At Synchrony Financial I architect modular RAG pipelines with LangChain and Vertex AI, engineer vector retrieval layers on FAISS, Pinecone and Weaviate, fine-tune LLaMA 2 and Mistral with Hugging Face Transformers, integrate Gemini, and serve models on GKE with BentoML, KServe and Ray.',
      'Before that I built cloud-native ML platforms at Citi (SageMaker Pipelines, Argo, Airflow, MLflow, Triton on EKS), reproducible ML workflows at Express Scripts, NLP and anomaly-detection solutions at Walmart, and SQL/ETL data-warehouse systems at HDFC Bank.',
    ],
    focusAreas: [
      { title: 'AI & Machine Learning', text: 'Supervised & unsupervised learning, deep learning (PyTorch, TensorFlow, Keras), NLP, time-series forecasting and explainability (SHAP, LIME).' },
      { title: 'Generative & Agentic AI', text: 'LLM applications, prompt engineering & versioning, agentic programming, GraphRAG, Chain-of-Thought and Tree-of-Thought patterns.' },
      { title: 'Large Language Models', text: 'Fine-tuning LLaMA 2 and Mistral (LoRA, QLoRA, PEFT), integrating Gemini and PaLM, local LLMs with Ollama.' },
      { title: 'Retrieval-Augmented Generation', text: 'Document chunking & embeddings, vector and hybrid search, FAISS, Pinecone, Weaviate, Google Vector Search.' },
      { title: 'Cloud AI Engineering', text: 'Vertex AI, GKE, Cloud Run, BigQuery on Google Cloud; SageMaker, Bedrock, EKS, Lambda and Glue on AWS.' },
      { title: 'MLOps & LLMOps', text: 'MLflow, DVC, TFX, GitHub Actions, Terraform, Helm, PromptLayer, Evidently AI, Prometheus and Grafana.' },
    ],
    // Only figures stated in the resume / LinkedIn profile.
    stats: [
      { value: '10+', label: 'Years of experience', source: 'Resume summary' },
      { value: '5', label: 'Organizations', source: 'Synchrony, Citi, Express Scripts, Walmart, HDFC Bank' },
      { value: '3', label: 'Industries', source: 'Financial services, healthcare, retail' },
      { value: '2', label: 'Major clouds', source: 'Google Cloud & AWS' },
    ],
  },

  skills: [
    {
      category: 'Programming Languages',
      icon: 'code',
      items: ['Python', 'SQL', 'R', 'Java', 'JavaScript', 'Go', 'Scala', 'C / C++', 'Bash'],
    },
    {
      category: 'AI & Machine Learning',
      icon: 'brain',
      items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'XGBoost', 'LightGBM', 'Pandas', 'NumPy', 'SciPy', 'SHAP', 'LIME', 'NLP', 'Time-Series (ARIMA)', 'Computer Vision'],
    },
    {
      category: 'Generative AI & LLMs',
      icon: 'sparkles',
      items: ['Hugging Face Transformers', 'LLaMA 2', 'Mistral', 'Gemini', 'PaLM API', 'GPT', 'Claude', 'BERT / RoBERTa', 'LoRA · QLoRA · PEFT', 'Prompt Engineering', 'PromptLayer', 'Ollama', 'Whisper', 'CLIP', 'Stable Diffusion'],
    },
    {
      category: 'Agentic AI & RAG',
      icon: 'network',
      items: ['LangChain', 'LangSmith', 'RAG', 'GraphRAG', 'Agentic AI', 'Hybrid Search', 'Google Vector Search', 'Embedding Models', 'Document Chunking & Indexing', 'Knowledge Graphs', 'CoT / ToT Reasoning'],
    },
    {
      category: 'Cloud Platforms',
      icon: 'cloud',
      items: ['Google Cloud', 'Vertex AI', 'GKE', 'Cloud Run', 'Cloud Functions', 'AWS', 'SageMaker', 'Bedrock', 'Amazon EKS', 'AWS Lambda', 'AWS Glue', 'CloudWatch'],
    },
    {
      category: 'MLOps & DevOps',
      icon: 'workflow',
      items: ['MLflow', 'DVC', 'TFX', 'Docker', 'Kubernetes', 'Helm', 'Terraform', 'GitHub Actions', 'Jenkins', 'Argo Workflows', 'BentoML', 'KServe', 'Triton Inference Server', 'Ray', 'Evidently AI', 'Prometheus', 'Grafana'],
    },
    {
      category: 'Data Engineering',
      icon: 'layers',
      items: ['Apache Airflow', 'Apache Spark / PySpark', 'Apache Kafka', 'Snowflake', 'BigQuery', 'Amazon Redshift', 'Feast', 'Hive', 'Informatica PowerCenter', 'SSIS', 'ETL / Data Warehousing'],
    },
    {
      category: 'Databases & Vector Databases',
      icon: 'database',
      items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Oracle', 'MongoDB', 'DynamoDB', 'Teradata', 'SQLite', 'FAISS', 'Pinecone', 'Weaviate', 'Chroma', 'Qdrant', 'Milvus', 'Neo4j'],
    },
    {
      category: 'Backend & API Development',
      icon: 'server',
      items: ['FastAPI', 'Flask', 'Django', 'REST APIs', 'OAuth2', 'Celery', 'Swagger', 'Postman'],
    },
  ],

  experience: [
    {
      company: 'Synchrony Financial',
      role: 'GenAI/AI Engineer',
      start: 'Jan 2025',
      end: 'Present',
      location: 'Connecticut, USA',
      logo: '', // optional: path to a logo image in /public, e.g. "logos/synchrony.svg"
      summary: 'Generative AI applications for financial document search, summarization and question answering.',
      highlights: [
        'Architected modular RAG pipelines with LangChain and Vertex AI, combining financial-document embeddings, vector search and LLMs for enterprise knowledge retrieval and summarization.',
        'Fine-tuned LLaMA 2 and Mistral via Hugging Face Transformers and integrated Google Gemini into enterprise pipelines for regulatory report automation and context-aware retrieval.',
        'Engineered vector retrieval layers on FAISS, Pinecone and Weaviate across financial records, regulatory documents and internal research libraries.',
      ],
      details: [
        'Designed multi-model serving with BentoML and KServe, deploying containerized LLMs and diffusion models on GKE for parallel, low-latency inference.',
        'Built distributed generation workflows with Ray for large-scale document summarization, Q&A and content synthesis.',
        'Centralized prompt management, versioning and traceability with PromptLayer across production and experimental pipelines.',
        'Implemented drift monitoring and model-health tracking with Evidently AI; observability with Prometheus and Grafana on GKE.',
        'Deployed multimodal pipelines combining Whisper (speech-to-text) and CLIP (image-text embeddings) for knowledge extraction.',
        'Automated feature ingestion from BigQuery and Cloud Storage with Apache Airflow; lineage and reproducibility with DVC.',
        'Served LLM endpoints via Cloud Functions and Cloud Run, secured with Cloud IAM and Secret Manager.',
        'Provisioned infrastructure with Terraform, Kubernetes and Helm; CI/CD with GitHub Actions; lifecycle governance with TFX and MLflow.',
      ],
      stack: ['Python', 'LangChain', 'Vertex AI', 'Gemini', 'LLaMA 2', 'Mistral', 'Hugging Face', 'FAISS', 'Pinecone', 'Weaviate', 'BentoML', 'KServe', 'Ray', 'GKE', 'Terraform', 'GitHub Actions'],
    },
    {
      company: 'Citi',
      role: 'GenAI/ML Engineer',
      start: 'Aug 2023',
      end: 'Dec 2024',
      location: 'New Jersey, USA',
      logo: '',
      summary: 'Cloud-native ML platform engineering — pipelines, model serving, feature infrastructure and governance on AWS.',
      highlights: [
        'Architected cloud-native ML pipelines with SageMaker Pipelines, Argo Workflows and Apache Airflow for reproducible training, validation and deployment.',
        'Containerized inference with Docker and served models through Triton Inference Server and TensorFlow Serving on Amazon EKS.',
        'Built low-latency FastAPI services secured with OAuth2 and AWS Secrets Manager for real-time predictions and monitoring.',
      ],
      details: [
        'Built centralized feature infrastructure with Feast over S3 and PostgreSQL for real-time and batch features.',
        'Automated model versioning, lineage and deployment with MLflow integrated with Kubernetes workloads.',
        'Standardized infrastructure with Terraform, Helm and Kustomize; secrets via Vault.',
        'Enabled serverless inference on AWS Lambda for lightweight scoring APIs and asynchronous batch pipelines.',
        'CI/CD with GitHub Actions for container builds and SageMaker endpoint rollouts; monitoring with CloudWatch Logs Insights.',
        'Operationalized SHAP and LIME explainability reports; implemented GPU-aware autoscaling policies on EKS.',
        'Authored platform architecture documents, pipeline specifications and operational playbooks.',
      ],
      stack: ['Python', 'PyTorch', 'TensorFlow', 'SageMaker', 'Argo', 'Airflow', 'MLflow', 'Feast', 'Triton', 'EKS', 'FastAPI', 'Terraform', 'Vault'],
    },
    {
      company: 'Express Scripts',
      role: 'Data Scientist',
      start: 'Apr 2022',
      end: 'Jul 2023',
      location: 'St. Louis, MO',
      logo: '',
      summary: 'Reproducible ML workflows — from feature engineering and evaluation to deployment and monitoring.',
      highlights: [
        'Designed ML pipelines with DVC and Git for dataset versioning, feature engineering and checkpoint tracking.',
        'Deployed models on AWS SageMaker inference endpoints with A/B testing and production rollouts.',
        'Developed Python monitoring scripts to detect data drift and inference anomalies.',
      ],
      details: [
        'Experiment tracking and lineage visualization with MLflow for model comparison and audit readiness.',
        'Automated training pipelines with GitHub Actions; migrated legacy CI workflows from Jenkins.',
        'Containerized workflows with Docker and Kubernetes; served inference APIs with FastAPI.',
        'Benchmarked PyTorch and TensorFlow 2.x models under constrained, secure environments.',
        'Built performance dashboards (Matplotlib/Seaborn) supporting automated model promotion.',
      ],
      stack: ['Python', 'MLflow', 'DVC', 'PyTorch', 'TensorFlow', 'SageMaker', 'Docker', 'Kubernetes', 'FastAPI', 'GitHub Actions'],
    },
    {
      company: 'Walmart',
      role: 'Machine Learning Engineer / Data Scientist',
      start: 'May 2021',
      end: 'Mar 2022',
      location: 'Bentonville, AR',
      logo: '',
      summary: 'NLP, anomaly detection, document extraction and AWS data/infrastructure automation.',
      highlights: [
        'Developed NLP models to extract insights from unstructured financial text such as market news and earnings reports.',
        'Applied ML to automate anomaly detection in transactional data to support fraud review.',
        'Integrated OCR and GenAI libraries for automated extraction and summarization of contracts and reports.',
      ],
      details: [
        'Built ETL processes in AWS Glue moving data from S3 (ORC/Parquet/Text) into Amazon Redshift.',
        'Integrated Hugging Face models into API services for security analytics.',
        'Managed AWS infrastructure as code with Terraform and CloudFormation; automated deployments with Ansible.',
        'Provisioned and managed Kubernetes clusters on Amazon EKS; built Docker container clusters.',
        'Worked with Python, SQL, Snowflake and PySpark for data preparation and analytics.',
      ],
      stack: ['Python', 'NLP', 'Hugging Face', 'AWS Glue', 'Redshift', 'Snowflake', 'PySpark', 'Terraform', 'EKS', 'Docker'],
    },
    {
      company: 'HDFC Bank',
      role: 'SQL Developer',
      start: 'Aug 2015',
      end: 'Dec 2019',
      location: 'India',
      logo: '',
      summary: 'SQL development, ETL and data-warehouse engineering for reporting and BI.',
      highlights: [
        'Developed complex SQL queries, stored procedures, functions and triggers for extraction, transformation and reporting.',
        'Designed ETL processes integrating multiple source systems into the data warehouse, including Slowly Changing Dimensions.',
        'Tuned performance through execution-plan analysis, indexing strategies and table partitioning.',
      ],
      details: [
        'Implemented data validation and source-to-target reconciliation checks.',
        'Supported dimensional modeling (fact and dimension tables) for BI initiatives.',
        'Managed deployments across Development, QA and Production; provided production support and root-cause analysis.',
      ],
      stack: ['SQL Server', 'T-SQL', 'PL/SQL', 'Oracle', 'SSIS', 'SSRS', 'ETL', 'Data Warehousing'],
    },
  ],

  projects: [
    {
      id: 'enterprise-rag',
      kind: 'professional',
      category: 'Enterprise RAG Systems',
      title: 'Financial Document Intelligence with RAG',
      context: 'Synchrony Financial',
      problem:
        'Teams needed to search, summarize and ask questions across large volumes of financial records, regulatory documents and internal research libraries.',
      solution:
        'Modular RAG pipelines in LangChain on Vertex AI: documents are chunked and embedded, indexed in FAISS, Pinecone and Weaviate, and retrieved as grounding context for Gemini and fine-tuned LLaMA 2 / Mistral models. Prompts are versioned in PromptLayer.',
      stack: ['LangChain', 'Vertex AI', 'Gemini', 'LLaMA 2', 'Mistral', 'FAISS', 'Pinecone', 'Weaviate', 'PromptLayer'],
      flow: ['Documents', 'Chunk & Embed', 'Vector Index', 'Retriever', 'LLM', 'Grounded Answer'],
      outcomes: [],
      github: '',
    },
    {
      id: 'llm-serving',
      kind: 'professional',
      category: 'Cloud AI Platforms',
      title: 'Multi-Model LLM Serving on GKE',
      context: 'Synchrony Financial',
      problem:
        'Multiple LLMs and diffusion models had to serve parallel, low-latency inference for summarization and Q&A workloads at scale.',
      solution:
        'Containerized models served with BentoML and KServe on GKE, with Ray orchestrating concurrent generation tasks. Terraform and Helm provision the stack; Prometheus, Grafana and Evidently AI monitor latency, health and drift.',
      stack: ['BentoML', 'KServe', 'Ray', 'GKE', 'Helm', 'Terraform', 'Prometheus', 'Grafana', 'Evidently AI'],
      flow: ['API Gateway', 'Ray Scheduler', 'KServe / BentoML', 'LLM Pods (GKE)', 'Monitoring'],
      outcomes: [],
      github: '',
    },
    {
      id: 'multimodal',
      kind: 'professional',
      category: 'AI-Powered Document Intelligence',
      title: 'Multimodal Knowledge Extraction',
      context: 'Synchrony Financial',
      problem: 'Useful knowledge was locked in audio and image content, not just text documents.',
      solution:
        'Pipelines combining Whisper for speech-to-text and CLIP for image-text embeddings, producing structured, searchable knowledge from multimedia datasets.',
      stack: ['Whisper', 'CLIP', 'Python', 'Vertex AI', 'Apache Airflow', 'BigQuery'],
      flow: ['Audio / Images', 'Whisper · CLIP', 'Embeddings', 'Structured Knowledge'],
      outcomes: [],
      github: '',
    },
    {
      id: 'aws-ml-platform',
      kind: 'professional',
      category: 'MLOps Pipelines',
      title: 'Cloud-Native ML Platform on AWS',
      context: 'Citi',
      problem:
        'Model training, validation and deployment needed to be reproducible, governed and scalable across teams.',
      solution:
        'Orchestrated pipelines with SageMaker Pipelines, Argo and Airflow; features served from Feast; models versioned in MLflow and served through Triton and TensorFlow Serving on EKS behind OAuth2-secured FastAPI services.',
      stack: ['SageMaker Pipelines', 'Argo', 'Airflow', 'Feast', 'MLflow', 'Triton', 'EKS', 'FastAPI', 'Terraform'],
      flow: ['Feature Store', 'Training Pipeline', 'Model Registry', 'EKS Serving', 'FastAPI'],
      outcomes: [],
      github: '',
    },
    {
      id: 'ml-lifecycle',
      kind: 'professional',
      category: 'MLOps Pipelines',
      title: 'Reproducible ML Lifecycle & Drift Monitoring',
      context: 'Express Scripts',
      problem: 'Models needed audit-ready lineage, safe production rollouts and ongoing monitoring.',
      solution:
        'DVC + Git for data versioning, MLflow for experiment tracking, GitHub Actions for automated training, SageMaker endpoints with A/B testing, and Python drift-detection scripts.',
      stack: ['DVC', 'MLflow', 'GitHub Actions', 'SageMaker', 'Docker', 'Kubernetes', 'FastAPI'],
      flow: ['Versioned Data', 'Training CI', 'MLflow', 'A/B Endpoints', 'Drift Alerts'],
      outcomes: [],
      github: '',
    },
    {
      id: 'nlp-anomaly',
      kind: 'professional',
      category: 'Intelligent Automation',
      title: 'NLP Insights & Transaction Anomaly Detection',
      context: 'Walmart',
      problem:
        'Unstructured financial text and high-volume transactions required manual review to find insights and potential fraud.',
      solution:
        'NLP models extracting insights from news and earnings reports, ML-based anomaly detection on transactional data, and OCR + GenAI extraction and summarization of contracts.',
      stack: ['Python', 'NLP', 'Hugging Face', 'OCR', 'AWS Glue', 'Redshift', 'Snowflake'],
      flow: ['Text & Transactions', 'NLP / OCR', 'Anomaly Model', 'Review Queue'],
      outcomes: ['Reduced manual review time for transactional anomaly checks (per resume).'],
      github: '',
    },
    {
      id: 'portfolio-assistant',
      kind: 'concept',
      category: 'LLM Applications',
      title: '“Ask My Portfolio” Assistant',
      context: 'This website',
      problem: 'Recruiters want quick, specific answers without reading every section.',
      solution:
        'A local, retrieval-style assistant that matches questions to intents and answers only from this site’s verified content — no API key, nothing sent to a server.',
      stack: ['React', 'TypeScript', 'Intent matching', 'Local knowledge base'],
      flow: ['Question', 'Intent Match', 'Portfolio KB', 'Grounded Reply'],
      outcomes: [],
      github: '',
    },
  ],

  // Deep-learning work named in the resume ("Familiar on deep learning projects…").
  // Add a GitHub link to each once published.
  personalProjects: [
    { title: 'Movie Recommender System', text: 'Autoencoder-based recommendations in PyTorch.', stack: ['PyTorch', 'Autoencoders'], github: '' },
    { title: 'Image Captioning', text: 'CNN-RNN encoder-decoder architecture generating captions for images.', stack: ['CNN', 'RNN'], github: '' },
    { title: 'Stock Price Prediction', text: 'Recurrent neural network for time-series price prediction.', stack: ['RNN', 'Time Series'], github: '' },
    { title: 'Image Identification', text: 'Convolutional neural network for image classification.', stack: ['CNN', 'Deep Learning'], github: '' },
  ],

  education: [
    {
      degree: 'Bachelor’s in Computer Science',
      school: '', // TODO: add university name
      location: 'India',
      period: '', // TODO (optional): add graduation year
    },
  ],

  // No certifications are listed in the resume or LinkedIn profile.
  // Add earned certifications here and the section will appear automatically, e.g.
  // { name: 'Google Cloud Professional ML Engineer', issuer: 'Google Cloud', year: '2025', url: '' }
  certifications: [],

  industries: [
    { name: 'Financial services & banking', where: 'Synchrony Financial, Citi, HDFC Bank' },
    { name: 'Healthcare', where: 'Express Scripts' },
    { name: 'Retail', where: 'Walmart' },
  ],
}
