import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { FlowStrip, FlowSteps } from '@/components/projects/Flow'
import { StatusLine } from '@/components/projects/ProjectCard'
import { CtaBand } from '@/components/ui/CtaBand'
import { Icon, type IconName } from '@/components/ui/Icon'
import { ProjectLinks } from '@/components/ui/ProjectLinks'
import { ShareBar } from '@/components/ui/ShareBar'
import { PROJECT_CTA_BODY } from '@/lib/constants'
import { PROJECTS, isPortrait, projectPath } from '@/lib/projects'
import type { Project } from '@/lib/types'
import { cn } from '@/lib/utils'

// One part of the case study: the title on the left, the content on the right, the way the
// Experience ledger reads. Stacked on a phone and a tablet.
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-5 border-t border-ink pt-6 lg:grid-cols-12">
      <h2 className="type-h3 text-ink lg:col-span-4">{title}</h2>
      <div className="min-w-0 lg:col-span-8">{children}</div>
    </section>
  )
}

function SubHead({ children }: { children: ReactNode }) {
  return <h3 className="eyebrow mb-3 mt-8 text-muted first:mt-0">{children}</h3>
}

function Paragraphs({ items, lead }: { items: string[]; lead?: boolean }) {
  return (
    <div className="max-w-2xl space-y-4">
      {items.map((text, i) => (
        <p key={text} className={lead && i === 0 ? 'type-lead text-ink' : 'text-muted'}>
          {text}
        </p>
      ))}
    </div>
  )
}

function Dashes({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('max-w-2xl space-y-2', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-ink">
          <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function IconBox({ name, className }: { name: IconName; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-ink/20 bg-paper text-accent',
        className,
      )}
    >
      <Icon name={name} size={19} />
    </span>
  )
}

// Every case study has the same parts in the same order, so a reader who has seen one knows
// where to look in the next: the problem, what was built, my part, the decisions, the outcome
// and what can be checked. Parts a project has no evidence for are left out, not padded. The
// picture at the top is the screenshot of the running demo, or the diagram of how it works.
export function CaseStudy({ project }: { project: Project }) {
  const index = PROJECTS.indexOf(project)
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  const allFacts: [IconName, string, string | undefined][] = [
    ['tag', 'Type', project.badge],
    ['user', 'My role', project.role],
    ['users', 'Team', project.team],
    ['calendarDays', 'When', project.period],
  ]
  const facts = allFacts.filter((fact): fact is [IconName, string, string] => Boolean(fact[2]))

  return (
    <>
      <article>
        <header className="mx-auto max-w-6xl px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-36">
          <nav aria-label="Breadcrumb">
            <ol className="eyebrow flex flex-wrap items-center gap-x-2 text-muted">
              <li>
                <a href="/" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/projects" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink">
                  Projects
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {project.title}
              </li>
            </ol>
          </nav>

          <p className="eyebrow mb-3 mt-6 text-accent">Case study · {project.category}</p>
          <h1 className="type-h1 text-ink">{project.title}</h1>
          <p className="type-lead mt-5 max-w-3xl text-ink">{project.summary}</p>
          <StatusLine status={project.status} className="mt-5" />
          <ProjectLinks project={project} className="mt-1" />
        </header>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <dl className="grid grid-cols-2 gap-x-6 border-t border-ink lg:grid-cols-4">
            {facts.map(([icon, name, value]) => (
              <div key={name} className="relative border-b border-rule py-3.5 pl-7 sm:pl-8">
                <dt className="eyebrow text-muted">
                  <Icon name={icon} size={18} className="absolute left-0 top-[0.9375rem] text-muted" />
                  {name}
                </dt>
                <dd className="mt-1 leading-snug text-ink">{value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="sr-only">Built with</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li key={tech} className="rounded-md border border-rule px-2.5 py-1 text-sm text-ink">
                {tech}
              </li>
            ))}
          </ul>

          {project.image && isPortrait(project.image) ? (
            // A phone screenshot keeps a phone's width, beside the diagram from a tablet up and
            // above it on a phone, so it is shown whole without filling a desktop screen.
            <div className="mt-10 grid gap-6 md:grid-cols-[auto_minmax(0,1fr)] lg:gap-8">
              <figure className="mx-auto w-full max-w-60 md:mx-0 md:w-52 md:max-w-none lg:w-64">
                <div className="border border-rule bg-raised p-2">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(max-width: 768px) 240px, 256px"
                    priority
                    className="h-auto w-full rounded-sm"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-muted">{project.image.caption}</figcaption>
              </figure>
              {project.flow && (
                <figure className="flex flex-col justify-center border border-rule bg-raised px-3 py-8 sm:px-8 sm:py-12">
                  <figcaption className="eyebrow mb-8 text-center text-muted">How it works</figcaption>
                  <FlowStrip steps={project.flow} size="lg" title="How it works" />
                </figure>
              )}
            </div>
          ) : project.image ? (
            <figure className="mt-10">
              <div className="border border-rule bg-raised p-2">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(max-width: 1200px) 100vw, 1100px"
                  priority
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{project.image.caption}</figcaption>
            </figure>
          ) : (
            project.flow && (
              <figure className="mt-10 border border-rule bg-raised px-3 py-8 sm:px-8 sm:py-12">
                <figcaption className="eyebrow mb-8 text-center text-muted">How it works</figcaption>
                <FlowStrip steps={project.flow} size="lg" title="How it works" />
              </figure>
            )
          )}
        </div>

        <div className="mx-auto max-w-6xl space-y-16 px-5 py-16 sm:px-8 sm:py-20">
          <Block title="The problem">
            <Paragraphs items={project.problem} lead />
            {project.needs && (
              <>
                <SubHead>What it had to do</SubHead>
                <ul className="max-w-2xl space-y-2.5">
                  {project.needs.map((item) => (
                    <li key={item} className="flex gap-3 text-ink">
                      <Icon name="circleCheck" size={18} className="mt-0.5 shrink-0 text-ok" />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </Block>

          <Block title="What was built">
            <Paragraphs items={project.solution} />
            {project.flow && (
              <>
                <SubHead>Step by step</SubHead>
                <FlowSteps steps={project.flow} />
              </>
            )}
          </Block>

          <Block title="My part">
            {project.commits && <ShareBar share={project.commits} className="mb-8" />}

            {project.highlights ? (
              <ul className="grid gap-x-8 gap-y-8 md:grid-cols-2">
                {project.highlights.map((item) => (
                  <li key={item.label} className="border-t border-rule pt-4">
                    <div className="flex items-center gap-3">
                      <IconBox name={item.icon} />
                      <div>
                        <p className="eyebrow text-accent">{item.label}</p>
                        <h3 className="mt-0.5 font-medium leading-snug text-ink">{item.title}</h3>
                      </div>
                    </div>
                    <Dashes items={item.points} className="mt-3 text-sm" />
                  </li>
                ))}
              </ul>
            ) : (
              <Dashes items={project.myPart} />
            )}

            {project.teamPart && (
              <div className="mt-8 flex max-w-2xl gap-3 border-l-2 border-rule pl-4">
                <Icon name="users" size={18} className="mt-0.5 shrink-0 text-muted" />
                <div>
                  <h3 className="eyebrow text-muted">The rest of the team</h3>
                  <p className="mt-1 text-muted">{project.teamPart}</p>
                </div>
              </div>
            )}
          </Block>

          {project.decisions && (
            <Block title="Decisions that shaped it">
              <ol className="max-w-2xl space-y-7">
                {project.decisions.map((decision, i) => (
                  <li key={decision.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/25 text-xs font-medium text-accent"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-medium leading-snug text-ink">{decision.title}</h3>
                      <p className="mt-1.5 text-muted">{decision.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Block>
          )}

          <Block title="The outcome">
            <Paragraphs items={project.outcome} />

            {project.figures && (
              <>
                {/* The headline figures get half a row each, the rest a third, so the grid closes. */}
                <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-6">
                  {project.figures.map((figure) => (
                    <div
                      key={figure.label}
                      className={cn(
                        'flex flex-col-reverse justify-end gap-1.5 bg-paper p-4 odd:last:col-span-2 sm:p-5',
                        figure.headline ? 'sm:col-span-3' : 'sm:col-span-2',
                      )}
                    >
                      <dt className="text-sm leading-snug text-muted">{figure.label}</dt>
                      <dd
                        className={cn(
                          'font-semibold leading-none tracking-tight text-ink',
                          figure.headline ? 'text-4xl' : 'text-3xl',
                        )}
                      >
                        {figure.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {project.figuresNote && (
                  <p className="mt-3 max-w-2xl text-sm text-muted">{project.figuresNote}</p>
                )}
              </>
            )}
          </Block>

          {project.practices && (
            <Block title="How I work with the team">
              <ul className="grid gap-x-8 gap-y-7 md:grid-cols-2">
                {project.practices.map((practice) => (
                  <li key={practice.title} className="flex gap-3">
                    <IconBox name={practice.icon} />
                    <div>
                      <h3 className="font-medium leading-snug text-ink">{practice.title}</h3>
                      <p className="mt-1.5 text-sm text-muted">{practice.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Block>
          )}

          <Block title="What you can check">
            <ul className="border-t border-rule">
              {project.evidence.map((item) => (
                <li key={item.label} className="flex gap-4 border-b border-rule py-4">
                  <IconBox name={item.icon} />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-medium text-ink">{item.label}</h3>
                    <p className="mt-0.5 max-w-2xl text-muted">{item.detail}</p>
                    {item.href && (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                      >
                        Open
                        <span className="sr-only">
                          : {item.label}, {project.title}
                        </span>
                        <ArrowUpRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        </div>
      </article>

      <div className="border-t border-rule bg-raised">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <CtaBand heading="Have something like this in mind?" body={PROJECT_CTA_BODY} href="/#contact" />
        </div>
      </div>

      <nav aria-label="More case studies" className="border-t border-rule">
        <div className="mx-auto grid max-w-6xl gap-y-2 px-5 py-10 sm:grid-cols-2 sm:px-8">
          <a href={projectPath(previous.slug)} className="group flex min-h-11 flex-col gap-1 py-2">
            <span className="eyebrow inline-flex items-center gap-2 text-muted">
              <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="type-h3 text-ink group-hover:text-accent">{previous.title}</span>
          </a>
          <a
            href={projectPath(next.slug)}
            className="group flex min-h-11 flex-col gap-1 py-2 sm:items-end sm:text-right"
          >
            <span className="eyebrow inline-flex items-center gap-2 text-muted">
              Next
              <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="type-h3 text-ink group-hover:text-accent">{next.title}</span>
          </a>
        </div>
      </nav>
    </>
  )
}
