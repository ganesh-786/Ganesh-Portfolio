import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { CtaBand } from '@/components/ui/CtaBand'
import { Icon } from '@/components/ui/Icon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SERVICES_DATA } from '@/lib/constants'

// Four offers, each with an icon, what it includes and the projects where it is already done.
// The terms of every project sit beside the contact form, so this section ends with the button.
export function Services() {
  return (
    <SectionWrapper id="services" tone="raised">
      <SectionHeader index="02" title={SERVICES_DATA.heading} />

      <ul className="grid gap-px overflow-hidden rounded-md border border-rule bg-rule md:grid-cols-2">
        {SERVICES_DATA.items.map((item) => (
          <li key={item.title} className="flex flex-col bg-raised p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="mb-5 flex h-11 w-11 items-center justify-center rounded-md border border-ink/20 bg-paper text-accent"
            >
              <Icon name={item.icon} size={22} />
            </span>
            <h3 className="type-h3 text-ink">{item.title}</h3>
            <p className="mt-2 text-muted">{item.description}</p>

            <ul className="mt-5 space-y-2">
              {item.includes.map((line) => (
                <li key={line} className="flex gap-3 text-ink">
                  <Icon name="circleCheck" size={18} className="mt-0.5 shrink-0 text-ok" />
                  {line}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <p className="eyebrow mb-1 text-muted">Already done in</p>
              <ul className="flex flex-wrap gap-x-6">
                {item.proof.map((proof) => {
                  const external = proof.href.startsWith('http')
                  return (
                    <li key={proof.label}>
                      <a
                        href={proof.href}
                        target={external ? '_blank' : undefined}
                        rel={external ? 'noopener noreferrer' : undefined}
                        className="group inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent underline-offset-4 hover:underline"
                      >
                        {proof.label}
                        {external ? (
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        ) : (
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        )}
                        <span className="sr-only">
                          {external ? ' (opens in a new tab)' : `, case study for ${item.title}`}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-16">
        <CtaBand heading={SERVICES_DATA.cta.heading} body={SERVICES_DATA.cta.body} />
      </div>
    </SectionWrapper>
  )
}
