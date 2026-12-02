/**
 * Maps skill names (as written in portfolio.ts) to Simple Icons brand logos.
 * Only the icons imported here end up in the bundle. Skills without a logo
 * fall back to a monogram badge.
 */
import {
  siPython, siPytorch, siTensorflow, siKeras, siScikitlearn, siHuggingface, siLangchain,
  siGooglecloud, siDocker, siKubernetes, siTerraform, siGithubactions, siMlflow, siApacheairflow,
  siPostgresql, siMysql, siMongodb, siSnowflake, siApachespark, siFastapi, siDjango, siFlask,
  siJavascript, siR, siCplusplus, siPrometheus, siGrafana, siHelm, siPandas, siNumpy, siNeo4j,
  siOllama, siGooglegemini, siMeta, siMistralai, siRay, siDvc, siJenkins, siApachekafka, siSqlite,
  siGooglebigquery, siArgo, siQdrant, siNvidia, siClaude, siScipy, siSwagger, siPostman,
  siGo, siApachehive, siTeradata, siLanggraph, siBentoml, siGnubash, siScala, siReact, siTypescript,
  siAnthropic,
} from 'simple-icons'

export interface BrandIcon { path: string; hex: string; title: string }

const map: Record<string, BrandIcon> = {
  Python: siPython, PyTorch: siPytorch, TensorFlow: siTensorflow, Keras: siKeras,
  'scikit-learn': siScikitlearn, 'Hugging Face Transformers': siHuggingface, 'Hugging Face': siHuggingface,
  LangChain: siLangchain, LangSmith: siLangchain, LangGraph: siLanggraph,
  'Google Cloud': siGooglecloud, 'Vertex AI': siGooglecloud, GKE: siGooglecloud, 'Cloud Run': siGooglecloud,
  'Cloud Functions': siGooglecloud, 'Google Vector Search': siGooglecloud,
  Docker: siDocker, Kubernetes: siKubernetes, Terraform: siTerraform, 'GitHub Actions': siGithubactions,
  MLflow: siMlflow, 'Apache Airflow': siApacheairflow, Airflow: siApacheairflow,
  PostgreSQL: siPostgresql, MySQL: siMysql, MongoDB: siMongodb, Snowflake: siSnowflake,
  'Apache Spark / PySpark': siApachespark, PySpark: siApachespark, FastAPI: siFastapi, Django: siDjango, Flask: siFlask,
  JavaScript: siJavascript, R: siR, 'C / C++': siCplusplus, Prometheus: siPrometheus, Grafana: siGrafana,
  Helm: siHelm, Pandas: siPandas, NumPy: siNumpy, Neo4j: siNeo4j, 'Knowledge Graphs': siNeo4j, Ollama: siOllama,
  Gemini: siGooglegemini, 'PaLM API': siGooglegemini, 'LLaMA 2': siMeta, Mistral: siMistralai, Ray: siRay, DVC: siDvc,
  Jenkins: siJenkins, 'Apache Kafka': siApachekafka, SQLite: siSqlite, BigQuery: siGooglebigquery,
  'Argo Workflows': siArgo, Argo: siArgo, Qdrant: siQdrant, 'Triton Inference Server': siNvidia, Triton: siNvidia,
  Claude: siClaude, SciPy: siScipy, Swagger: siSwagger, Postman: siPostman, Go: siGo, Hive: siApachehive,
  Teradata: siTeradata, BentoML: siBentoml, Bash: siGnubash, Scala: siScala, React: siReact, TypeScript: siTypescript,
  Anthropic: siAnthropic,
}

export function getBrandIcon(name: string): BrandIcon | undefined {
  return map[name]
}
