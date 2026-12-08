import { ArrowUpRight, Send } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'
import { Icon } from '@/components/ui/Icon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { CONTACT_DATA } from '@/lib/constants'

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader index="06" title={CONTACT_DATA.heading} className="mb-8 sm:mb-8">
            <p className="mt-5 text-muted">{CONTACT_DATA.description}</p>
          </SectionHeader>

          {/* The terms of every project, beside the form where the decision to write is made. */}
          <h3 className="eyebrow mb-3 text-accent">What you can count on</h3>
          <dl className="mb-10 border-t border-ink">
            {CONTACT_DATA.terms.map((term) => (
              <div
                key={term.label}
                className="grid grid-cols-[6.5rem_1fr] items-baseline gap-x-3 border-b border-rule py-3"
              >
                <dt className="eyebrow relative pl-8 text-muted">
                  <Icon name={term.icon} size={17} className="absolute left-0 top-1/2 -translate-y-1/2" />
                  {term.label}
                </dt>
                <dd className="text-ink">{term.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="border-t border-ink">
            {CONTACT_DATA.socials.map((social) => {
              const isMail = social.url.startsWith('mailto')
              return (
                <li key={social.name} className="border-b border-rule">
                  <a
                    href={social.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    className="group flex items-center gap-3 py-3.5 transition-colors"
                  >
                    <Icon name={social.icon} size={18} className="shrink-0 text-muted group-hover:text-accent" />
                    <span className="min-w-0 break-words text-ink group-hover:text-accent">
                      {isMail ? CONTACT_DATA.email : (social.handle ?? social.url)}
                    </span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="ml-auto shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                    {!isMail && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="lg:col-span-7 lg:pt-3">
          {CONTACT_DATA.formAccessKey ? (
            <ContactForm accessKey={CONTACT_DATA.formAccessKey} />
          ) : (
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-accent hover:text-accent-ink"
            >
              <Send size={16} />
              Say hello
            </a>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
