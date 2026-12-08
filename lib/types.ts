import type { IconName } from '@/components/ui/Icon'

export interface ProjectDecision {
  title: string
  body: string
}

// One thing a visitor can check for themselves. Without a link it is a plain statement of what
// is private or estimated, which is as much part of the evidence as the links are.
export interface ProjectEvidence {
  label: string
  detail: string
  href?: string
  icon: IconName
}

// One step of how a project works, drawn as a diagram (components/projects/Flow.tsx). The label
// is the few words under the icon, the text is the sentence a reader gets in the step list.
// `team` marks a step that teammates built, so the diagram never shows their work as mine.
export interface FlowStep {
  icon: IconName
  label: string
  text: string
  team?: boolean
}

// My share of a repository's commits, only where the count has a source the reader can open
// (a commit history link in the evidence) or is my own record, with the period it covers.
export interface CommitShare {
  mine: number
  total: number
  note: string
}

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
  caption: string
}

interface ProjectBase {
  slug: string
  title: string
  category: string
  badge: string
  summary: string
  featured?: boolean
  period?: string
  status: string
  role: string
  team?: string
  problem: string[]
  // What the result had to do, as a short list. Shown under the problem.
  needs?: string[]
  solution: string[]
  flow?: FlowStep[]
  commits?: CommitShare
  teamPart?: string
  decisions?: ProjectDecision[]
  outcome: string[]
  evidence: ProjectEvidence[]
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  image?: ProjectImage
  figures?: CaseStudyFigure[]
  figuresNote?: string
  practices?: CaseStudyPractice[]
}

// "My part" is either a short list or, for a project with a lot of my own work, a grid of
// detail cards. Never both: the cards would only repeat the list.
export type Project = ProjectBase &
  ({ myPart: string[]; highlights?: never } | { highlights: CaseStudyHighlight[]; myPart?: never })

export interface ServiceProof {
  label: string
  href: string
}

export interface ServiceItem {
  icon: IconName
  title: string
  description: string
  includes: string[]
  proof: ServiceProof[]
}

export interface TermItem {
  icon: IconName
  label: string
  value: string
}

export interface SkillItem {
  name: string
}

export interface SkillCategory {
  title: string
  skills: SkillItem[]
}

export interface SocialLink {
  name: string
  url: string
  icon: IconName
  handle?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  bullets: string[]
  // Proof drawn from lib/projects.ts, so a number is written in one place only. `showcase` puts a
  // project's capabilities, commit share and headline figures on the row, `projects` lists the
  // projects built in that role.
  showcase?: string
  projects?: string[]
  // A public link a reader can open to check the role's work, such as pull requests in a public
  // repository, with a label that states what it shows.
  proof?: { label: string; href: string }
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  details?: string
  certificateUrl?: string
  certificateImage?: string
  note?: string
}

export interface CaseStudyHighlight {
  icon: IconName
  label: string
  title: string
  points: string[]
}

export interface CaseStudyFigure {
  value: string
  label: string
  // Shown on the Experience row of the role it belongs to, as well as in the case study.
  headline?: boolean
}

export interface CaseStudyPractice {
  icon: IconName
  title: string
  body: string
}

export interface HeroFact {
  icon: IconName
  label: string
  value: string
  href?: string
}
