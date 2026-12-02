import {
  siPython, siR, siGo, siCplusplus, siGooglegemini, siMeta, siMistralai, siHuggingface, siOllama, siNvidia,
  siLangchain, siNeo4j, siPytorch, siTensorflow, siKeras, siScikitlearn, siSpacy, siGooglecloud, siGooglebigquery,
  siMlflow, siDvc, siBentoml, siRay, siDocker, siKubernetes, siHelm, siTerraform, siGithubactions, siArgo,
  siJenkins, siPrometheus, siGrafana, siFastapi, siApacheairflow, siApachespark, siSnowflake, siApachekafka,
  siPandas, siQdrant, siMilvus, siPostgresql, siMysql, siMongodb,
} from 'simple-icons'

type SI = { path: string; hex: string; title: string }

const icons: Record<string, SI> = {
  python: siPython, r: siR, go: siGo, cpp: siCplusplus, gemini: siGooglegemini, meta: siMeta, mistral: siMistralai,
  huggingface: siHuggingface, ollama: siOllama, nvidia: siNvidia, langchain: siLangchain, neo4j: siNeo4j,
  pytorch: siPytorch, tensorflow: siTensorflow, keras: siKeras, sklearn: siScikitlearn, spacy: siSpacy,
  gcp: siGooglecloud, bigquery: siGooglebigquery, mlflow: siMlflow, dvc: siDvc, bentoml: siBentoml, ray: siRay,
  docker: siDocker, kubernetes: siKubernetes, helm: siHelm, terraform: siTerraform, githubactions: siGithubactions,
  argo: siArgo, jenkins: siJenkins, prometheus: siPrometheus, grafana: siGrafana, fastapi: siFastapi,
  airflow: siApacheairflow, spark: siApachespark, snowflake: siSnowflake, kafka: siApachekafka, pandas: siPandas,
  qdrant: siQdrant, milvus: siMilvus, postgresql: siPostgresql, mysql: siMysql, mongodb: siMongodb,
}

/** Brand colour, lifted when too dark to read on navy. */
function readable(hex: string) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return lum < 0.35 ? '#c9d4ea' : `#${hex}`
}

export function BrandIcon({ name, className = 'h-4 w-4' }: { name?: string; className?: string }) {
  const icon = name ? icons[name] : undefined
  if (!icon) {
    return <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan/70" />
  }
  return (
    <svg role="img" aria-hidden="true" viewBox="0 0 24 24" className={className} style={{ color: readable(icon.hex) }} fill="currentColor">
      <path d={icon.path} />
    </svg>
  )
}
