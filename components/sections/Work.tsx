import { ArrowRight } from 'lucide-react'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { FEATURED_PROJECTS, OTHER_PROJECTS } from '@/lib/projects'

// Every project shows a picture first: a screenshot of the running demo, or the diagram of how it
// works. The featured three get a wide row each, the rest a grid of tiles. Each card is one link
// to its case study, where the demo and code links are.
export function Work() {
  return (
    <SectionWrapper id="work">
      <SectionHeader index="01" title="Selected work" />

      <ol className="border-t border-ink">
        {FEATURED_PROJECTS.map((project, i) => (
          <li key={project.slug} className="min-w-0">
            <ProjectCard project={project} index={i} variant="feature" />
          </li>
        ))}
      </ol>

      <h3 className="eyebrow mb-6 mt-16 text-accent">More projects</h3>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {OTHER_PROJECTS.map((project) => (
          <li key={project.slug} className="min-w-0">
            <ProjectCard project={project} variant="tile" />
          </li>
        ))}
      </ul>

      <a
        href="/projects"
        className="group mt-12 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
      >
        All projects with demo and code links
        <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
      </a>
    </SectionWrapper>
  )
}
