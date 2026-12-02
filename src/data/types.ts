export type SkillIcon = 'code' | 'brain' | 'sparkles' | 'network' | 'cloud' | 'workflow' | 'layers' | 'database' | 'server'

export interface Experience {
  company: string
  role: string
  start: string
  end: string
  location: string
  /** Optional logo path in /public. A monogram is shown when empty. */
  logo: string
  summary: string
  highlights: string[]
  details: string[]
  stack: string[]
}

export type ProjectKind = 'professional' | 'personal' | 'concept'

export interface Project {
  id: string
  kind: ProjectKind
  category: string
  title: string
  /** Where the work was done. Keep client-confidential details out. */
  context: string
  problem: string
  solution: string
  stack: string[]
  /** Ordered stages rendered as the architecture diagram. */
  flow: string[]
  /** Only verified outcomes. Leave empty if none are documented. */
  outcomes: string[]
  github: string
}

export interface Portfolio {
  meta: { siteTitle: string; description: string }
  person: {
    firstName: string
    lastName: string
    shortName: string
    pronoun: 'he' | 'she' | 'they'
    headline: string
    location: string
    rotatingTitles: string[]
    intro: string
    availability: string
  }
  contact: {
    email: string
    phone: string
    phoneHref: string
    linkedin: string
    github: string
    resumeUrl: string
  }
  about: {
    paragraphs: string[]
    focusAreas: { title: string; text: string }[]
    stats: { value: string; label: string; source: string }[]
  }
  skills: { category: string; icon: SkillIcon; items: string[] }[]
  experience: Experience[]
  projects: Project[]
  personalProjects: { title: string; text: string; stack: string[]; github: string }[]
  education: { degree: string; school: string; location: string; period: string }[]
  certifications: { name: string; issuer: string; year: string; url: string }[]
  industries: { name: string; where: string }[]
}
