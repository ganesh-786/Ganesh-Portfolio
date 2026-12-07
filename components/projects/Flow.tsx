import type { CSSProperties, HTMLAttributes } from 'react'
import { Icon } from '@/components/ui/Icon'
import type { FlowStep } from '@/lib/types'
import { cn } from '@/lib/utils'

// How a project works, drawn from its steps in lib/projects.ts, so the picture can only show
// what the case study says. A step teammates built has a dashed outline and says so.

// The steps in a row: an icon and a few words each, joined by a line. Small for a project tile,
// medium for a featured project, large for the picture at the top of a case study. With `title` it
// is announced as one image ("How it works: Say it, then Pin the time, ..."), without it is
// decoration next to the text.
//
// The strip measures its own width, not the screen's: a project with more than four steps is two
// rows of three until the strip is 32rem wide, so a label such as "background" never has to fit in
// a sixth of a phone or of a three-column tile. The joining line is drawn only on one row.
export function FlowStrip({
  steps,
  size = 'sm',
  title,
}: {
  steps: FlowStep[]
  size?: 'sm' | 'md' | 'lg'
  title?: string
}) {
  const large = size === 'lg'
  const medium = size === 'md'
  const wraps = steps.length > 4
  const hasTeam = steps.some((step) => step.team)
  const spoken: HTMLAttributes<HTMLDivElement> = title
    ? { role: 'img', 'aria-label': `${title}: ${steps.map((s) => s.label).join(', then ')}.` }
    : { 'aria-hidden': true }

  return (
    <div {...spoken} className="@container w-full">
      <ol
        aria-hidden="true"
        style={{ '--steps': steps.length } as CSSProperties}
        className={cn(
          'relative grid gap-y-4',
          wraps
            ? 'grid-cols-3 @lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))]'
            : 'grid-cols-[repeat(var(--steps),minmax(0,1fr))]',
        )}
      >
        {/* The line runs between the first and the last icon, behind them. */}
        <span
          className={cn(
            'absolute h-px bg-ink/25',
            wraps && 'hidden @lg:block',
            large ? 'top-5 sm:top-7' : medium ? 'top-[1.125rem] @lg:top-[1.375rem]' : 'top-[1.125rem]',
          )}
          style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }}
        />
        {steps.map((step) => (
          <li key={step.label} className="relative flex min-w-0 flex-col items-center px-1 text-center">
            <span
              className={cn(
                'flex items-center justify-center rounded-md border bg-paper',
                large ? 'h-10 w-10 sm:h-14 sm:w-14' : medium ? 'h-9 w-9 @lg:h-11 @lg:w-11' : 'h-9 w-9',
                step.team ? 'border-dashed border-ink/35 text-muted' : 'border-ink/25 text-accent',
              )}
            >
              <Icon name={step.icon} size={large ? 22 : medium ? 19 : 17} />
            </span>
            <span
              className={cn(
                'mt-2 text-xs leading-tight hyphens-auto',
                step.team ? 'text-muted' : 'text-ink',
                large && 'sm:mt-3 sm:text-sm',
              )}
            >
              {step.label}
            </span>
          </li>
        ))}
      </ol>
      {hasTeam && (
        <p aria-hidden="true" className={cn('mt-3 text-center text-xs text-muted', large && 'sm:mt-5')}>
          Dashed: built by teammates
        </p>
      )}
    </div>
  )
}

// The same steps as a numbered list with the full sentence for each. This is the text the
// picture stands for, so screen readers and search engines get every word of it.
export function FlowSteps({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="max-w-2xl">
      {steps.map((step, i) => (
        <li key={step.label} className="relative grid grid-cols-[2.75rem_1fr] gap-x-4 pb-7 last:pb-0">
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="absolute bottom-0 left-[1.375rem] top-11 w-px bg-rule" />
          )}
          <span
            className={cn(
              'relative flex h-11 w-11 items-center justify-center rounded-md border bg-paper',
              step.team ? 'border-dashed border-ink/35 text-muted' : 'border-ink/25 text-accent',
            )}
          >
            <Icon name={step.icon} size={20} />
          </span>
          <div className="pt-0.5">
            <p className="flex flex-wrap items-baseline gap-x-3 font-medium text-ink">
              <span>
                <span className="sr-only">Step {i + 1}: </span>
                {step.label}
              </span>
              {step.team && <span className="eyebrow text-muted">Teammates</span>}
            </p>
            <p className="mt-1 text-muted">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
