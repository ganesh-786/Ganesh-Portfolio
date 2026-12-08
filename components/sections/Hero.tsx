import type { CSSProperties } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import { TypedLine } from '@/components/ui/TypedLine'
import { CONTACT_DATA, HERO_DATA } from '@/lib/constants'

const delay = (seconds: number) => ({ '--rise-delay': `${seconds}s` }) as CSSProperties

const profileLinks = CONTACT_DATA.socials.filter((s) => s.name !== 'Email')

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p style={delay(0)} className="rise eyebrow mb-6 flex items-center gap-3 text-muted">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-accent" />
            {HERO_DATA.status}
          </p>

          <h1 style={delay(0.04)} className="rise type-display text-ink">
            {HERO_DATA.name}
          </h1>

          <div style={delay(0.08)} className="rise mt-6">
            <TypedLine prefix={HERO_DATA.typed.prefix} phrases={HERO_DATA.typed.phrases} />
          </div>

          <p style={delay(0.12)} className="rise mt-5 max-w-xl text-muted">
            {HERO_DATA.description}
          </p>

          <div
            style={delay(0.16)}
            className="rise mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href={HERO_DATA.cta.primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-accent-ink"
            >
              {HERO_DATA.cta.primary.label}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={HERO_DATA.cta.secondary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-md border border-ink/30 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              {HERO_DATA.cta.secondary.label}
              <ArrowDown
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-y-0.5"
              />
            </a>
            {HERO_DATA.resume && (
              <a
                href={HERO_DATA.resume.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-2 py-3.5 text-sm font-medium text-ink underline decoration-rule decoration-2 underline-offset-8 transition-colors hover:decoration-accent"
              >
                {HERO_DATA.resume.label}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            )}
          </div>

          <ul style={delay(0.2)} className="rise mt-3 flex flex-wrap gap-x-6">
            {profileLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  <Icon name={link.icon} size={16} />
                  {link.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside style={delay(0.1)} aria-label="At a glance" className="rise lg:col-span-5 lg:pt-2">
          <p className="eyebrow mb-3 text-accent">At a glance</p>
          <dl className="border-t border-ink">
            {HERO_DATA.facts.map((fact) => {
              const external = fact.href?.startsWith('http')
              return (
                // The icon sits inside the label, so the list keeps the label and value pairs
                // a description list must have.
                <div key={fact.label} className="relative border-b border-rule py-3.5 pl-9">
                  <dt className="eyebrow text-muted">
                    <Icon name={fact.icon} size={18} className="absolute left-0 top-4 text-muted" />
                    {fact.label}
                  </dt>
                  <dd className="leading-snug text-ink">
                    {'href' in fact && fact.href ? (
                      <a
                        href={fact.href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="group -my-2.5 inline-block min-h-11 py-2.5 underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        {/* A 44 pixel touch target that does not move the text: the padding reaches into the row. */}
                        {fact.value.slice(0, fact.value.lastIndexOf(' ') + 1)}
                        {/* The last word and the arrow stay on one line. */}
                        <span className="whitespace-nowrap">
                          {fact.value.slice(fact.value.lastIndexOf(' ') + 1)}
                          {external ? (
                            <ArrowUpRight size={15} aria-hidden="true" className="ml-1 inline align-[-0.15em] text-accent" />
                          ) : (
                            <ArrowRight size={15} aria-hidden="true" className="ml-1 inline align-[-0.15em] text-accent" />
                          )}
                        </span>
                        <span className="sr-only">
                          {external ? ' (verify, opens in a new tab)' : ', read the case study'}
                        </span>
                      </a>
                    ) : (
                      fact.value
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
        </aside>
      </div>
    </section>
  )
}
