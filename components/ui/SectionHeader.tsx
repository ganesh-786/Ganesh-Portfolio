import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  index: string
  title: string
  className?: string
  children?: ReactNode
}

export function SectionHeader({ index, title, className, children }: SectionHeaderProps) {
  return (
    <header className={cn('mb-10 sm:mb-14', className)}>
      <p className="eyebrow mb-3 text-accent">{index}</p>
      <h2 className="type-h2 text-ink">{title}</h2>
      {children}
    </header>
  )
}
