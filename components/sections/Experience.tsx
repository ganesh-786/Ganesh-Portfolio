import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EXPERIENCE_DATA } from '@/lib/constants'
import { getProject, projectPath } from '@/lib/projects'
import type { Project } from '@/lib/types'

const caseStudyLink =
  'group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline'

function need(slug: string): Project {
  const project = getProject(slug)
  if (!project) throw new Error(`EXPERIENCE_DATA names a project that is not in lib/projects.ts: ${slug}`)
  return project
}

// A role with a product to show, shown with its proof instead of described: what I built, as icons and labels
// taken from the case study's own sections, and the two figures the case study leads with.
function Showcase({ project }: { project: Project }) {
  const headline = project.figures?.filter((figure) => figure.headline) ?? []
  return (
    <div className="mt-6 border border-rule bg-raised p-5 sm:p-6">
      {project.highlights && (
        <>
          <p className="eyebrow mb-3 text-muted">What I built in {project.title}</p>
          {/* As many columns as fit at 8.5rem, so a long word such as "Accessibility" never overflows. */}
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-x-4 gap-y-3">
            {project.highlights.map((highlight) => (
              <li key={highlight.label} className="flex items-center gap-2.5 text-sm text-ink">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink/20 bg-paper text-accent"
                >
                  <Icon name={highlight.icon} size={16} />
                </span>
                {highlight.label}
              </li>
            ))}
          </ul>
        </>
      )}

      {headline.length > 0 && (
        <ul className="mt-6 grid gap-x-6 gap-y-4 border-t border-rule pt-5 sm:grid-cols-2">
          {headline.map((figure) => (
            <li key={figure.label}>
              <span className="block text-3xl font-semibold tracking-tight text-ink">{figure.value}</span>
              <span className="mt-1 block text-sm text-muted">{figure.label}</span>
            </li>
          ))}
        </ul>
      )}
      {project.figuresNote && headline.length > 0 && (
        <p className="mt-3 text-xs text-muted">{project.figuresNote}</p>
      )}

      <a href={projectPath(project.slug)} className={`${caseStudyLink} mt-3`}>
        Read the {project.title} case study
        <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  )
}

// A small picture of a project: its screenshot, or the icons of its first steps.
function Thumb({ project }: { project: Project }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-24 shrink-0 items-center justify-center gap-1 overflow-hidden border border-rule bg-raised"
    >
      {project.image ? (
        <Image
          src={project.image.src}
          alt=""
          width={project.image.width}
          height={project.image.height}
          sizes="96px"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        project.flow?.slice(0, 3).map((step) => (
          <Icon key={step.label} name={step.icon} size={16} className="text-accent" />
        ))
      )}
    </span>
  )
}

// The projects built in a role, one row each, with who wrote the code.
function ProjectRows({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-6">
      <p className="eyebrow mb-2 text-muted">Built in this role</p>
      <ul className="border-t border-rule">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-rule">
            <a href={projectPath(project.slug)} className="group flex items-center gap-4 py-3">
              <Thumb project={project} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium text-ink group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                  {project.title}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
                  <Icon name={project.badge.startsWith('Solo') ? 'user' : 'users'} size={14} />
                  {project.badge.startsWith('Solo') ? 'Solo' : 'Team'}
                  {project.commits && project.commits.mine < project.commits.total && (
                    <>, {project.commits.mine} of {project.commits.total} commits mine</>
                  )}
                </span>
              </span>
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5"
              />
              <span className="sr-only">, read the case study</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

// A ledger: who and when on the left, what was done on the right, so a recruiter can run an eye
// down the left column alone. Stacked on a phone and a tablet.
export function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeader index="03" title="Experience" />

      <ol className="border-t border-ink">
        {EXPERIENCE_DATA.map((job) => (
          <li
            key={`${job.role}-${job.company}`}
            className="grid gap-x-12 gap-y-4 border-b border-rule py-9 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="mb-2 flex items-center gap-2 text-sm text-muted">
                <Icon name="calendarDays" size={15} />
                {job.period}
              </p>
              <h3 className="type-h3 text-ink">{job.role}</h3>
              <p className="mt-1 flex items-center gap-2 font-medium text-accent">
                <Icon name="building" size={16} />
                {job.company}
              </p>
            </div>

            <div className="lg:col-span-7 lg:pt-7">
              <ul className="space-y-2">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-4 text-muted">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-ink/40" />
                    {bullet}
                  </li>
                ))}
              </ul>

              {job.proof && (
                <a
                  href={job.proof.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 flex min-h-11 items-start gap-3 border border-rule bg-raised px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40"
                >
                  <Icon name="gitPullRequest" size={18} className="mt-0.5 shrink-0 text-accent" />
                  <span className="flex-1">{job.proof.label}</span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only"> (opens GitHub in a new tab)</span>
                </a>
              )}
              {job.showcase && <Showcase project={need(job.showcase)} />}
              {job.projects && <ProjectRows projects={job.projects.map(need)} />}
            </div>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  )
}
