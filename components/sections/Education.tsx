import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { EDUCATION_DATA } from '@/lib/constants'

const degrees = EDUCATION_DATA.filter((item) => !item.certificateImage)
const certificates = EDUCATION_DATA.filter((item) => item.certificateImage)

export function Education() {
  return (
    <SectionWrapper id="education">
      <SectionHeader index="05" title="Education" />

      <ul className="border-t border-ink">
        {degrees.map((degree) => (
          <li
            key={degree.degree}
            className="grid gap-x-12 gap-y-2 border-b border-rule py-7 md:grid-cols-12"
          >
            <p className="flex items-center gap-2 text-sm text-muted md:col-span-3 md:pt-1">
              <Icon name="calendarDays" size={15} />
              {degree.period}
            </p>
            <div className="md:col-span-9">
              <h3 className="type-h3 text-ink">{degree.degree}</h3>
              <p className="mt-1 font-medium text-accent">{degree.institution}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
        {certificates.map((cert) => (
          <figure key={cert.degree} className="flex flex-col">
            <a
              href={cert.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="group/cert relative block border border-rule bg-raised p-2 transition-colors hover:border-accent"
            >
              <Image
                src={cert.certificateImage!}
                alt=""
                width={1200}
                height={900}
                sizes="(max-width: 768px) 100vw, 540px"
                className="h-auto w-full"
              />
            </a>
            <figcaption className="mt-5">
              <p className="eyebrow text-muted">
                {cert.institution} · {cert.period}
              </p>
              <h3 className="type-h3 mt-2 text-ink">{cert.degree}</h3>
              {cert.details && <p className="mt-2 text-muted">{cert.details}</p>}
              {cert.note && <p className="mt-2 text-sm text-ink">{cert.note}</p>}
              {cert.certificateUrl && (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  <Icon name="badgeCheck" size={16} />
                  <span className="sr-only">{cert.degree}: </span>
                  Verify certificate
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </SectionWrapper>
  )
}
