import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { FlowStrip } from '@/components/projects/Flow'
import { ProjectLinks } from '@/components/ui/ProjectLinks'
import { ShareBar } from '@/components/ui/ShareBar'
import { projectPath } from '@/lib/projects'
import type { Project } from '@/lib/types'
import { cn } from '@/lib/utils'

// A demo you can open today, or a product in use, gets the green dot. Everything else (code
// only, front end only, not launched) gets a neutral one, and its status line says why.
export function StatusLine({ status, className }: { status: string; className?: string }) {
  const live = /^(In production|Live demo online)/.test(status)
  return (
    <p className={cn('flex items-start gap-2 text-sm text-muted', className)}>
      <span
        aria-hidden="true"
        className={cn('mt-[0.4rem] h-2 w-2 shrink-0 rounded-full', live ? 'bg-ok' : 'bg-ink/30')}
      />
      {status}
    </p>
  )
}

// The project's picture in a fixed 16:10 frame: the screenshot of the running demo, or the
// diagram of how it works when there is no screenshot. In a card the picture sits next to the
// project's own words, so it is decoration there (empty alt, hidden diagram).
export function ProjectVisual({
  project,
  size = 'sm',
  className,
}: {
  project: Project
  size?: 'sm' | 'md'
  className?: string
}) {
  if (!project.image && !project.flow) return null
  return (
    <div
      data-visual={project.image ? 'image' : 'diagram'}
      className={cn('relative aspect-[16/10] overflow-hidden border border-rule bg-raised', className)}
    >
      {project.image ? (
        <Image
          src={project.image.src}
          alt=""
          width={project.image.width}
          height={project.image.height}
          sizes="(max-width: 768px) 100vw, 480px"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full items-center px-3 sm:px-5">
          <FlowStrip steps={project.flow!} size={size} />
        </div>
      )}
    </div>
  )
}

// The title is the link, stretched over the whole card, so the picture is clickable too and a
// keyboard user meets one stop per project. Links inside the card sit above the stretch. The title
// itself is padded to a 44 pixel target as well, for tools and readers that only see the text.
const stretched =
  'after:absolute after:inset-0 after:content-[""] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent'

export function ProjectCard({
  project,
  index,
  variant,
  links = false,
  level = 3,
}: {
  project: Project
  index?: number
  variant: 'feature' | 'tile'
  links?: boolean
  // The title is an h3 under a section heading, an h2 on the project list, right under the h1.
  level?: 2 | 3
}) {
  const Heading = level === 2 ? 'h2' : 'h3'
  const title = (
    <a href={projectPath(project.slug)} className={cn('group/title inline-block min-h-11 py-2 decoration-2 underline-offset-4 hover:underline', stretched)}>
      {project.title}
      <ArrowRight
        size={18}
        aria-hidden="true"
        className="ml-2 inline-block align-[-0.1em] text-accent transition-transform group-hover/title:translate-x-0.5"
      />
      <span className="sr-only">, read the case study</span>
    </a>
  )

  if (variant === 'feature') {
    return (
      <article
        data-project={project.slug}
        className="relative grid gap-x-12 gap-y-6 border-b border-rule py-10 md:grid-cols-12 md:items-center"
      >
        <ProjectVisual project={project} size="md" className="md:col-span-5" />
        <div className="md:col-span-7">
          <p className="eyebrow mb-1 text-accent">
            {index !== undefined && `${String(index + 1).padStart(2, '0')} · `}
            {project.category}
          </p>
          <Heading className="type-h2 text-ink">{title}</Heading>
          <p className="mt-2 max-w-xl text-ink">{project.summary}</p>
          <p className="eyebrow mt-5 text-muted">{project.badge}</p>
          <StatusLine status={project.status} className="mt-2" />
          {project.commits && <ShareBar share={project.commits} className="mt-5" />}
        </div>
      </article>
    )
  }

  return (
    <article data-project={project.slug} className="relative flex flex-col">
      <ProjectVisual project={project} />
      <p className="eyebrow mt-5 text-accent">{project.category}</p>
      <Heading className="type-h3 mt-0.5 text-ink">{title}</Heading>
      <p className="mt-0.5 text-muted">{project.summary}</p>
      <p className="eyebrow mt-4 text-muted">{project.badge}</p>
      <StatusLine status={project.status} className="mt-2" />
      {links && <ProjectLinks project={project} className="relative z-10 mt-2" />}
    </article>
  )
}
