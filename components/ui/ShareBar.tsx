import type { CommitShare } from '@/lib/types'
import { cn } from '@/lib/utils'

// "40 of 49 commits are mine" as a sentence and a bar. The sentence carries the meaning, the bar
// only lets the eye compare it at a glance, so it is hidden from screen readers.
export function ShareBar({
  share,
  label = 'commits are mine',
  className,
}: {
  share: CommitShare
  label?: string
  className?: string
}) {
  const percent = Math.round((share.mine / share.total) * 100)
  return (
    <div className={cn('max-w-md', className)}>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-sm">
        <span className="font-medium text-ink">
          {share.mine} of {share.total} {label}
        </span>
        <span className="text-muted">{share.note}</span>
      </p>
      <div aria-hidden="true" className="mt-2 h-1.5 w-full bg-rule">
        <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}
