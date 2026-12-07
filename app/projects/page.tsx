import type { Metadata } from 'next'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { CtaBand } from '@/components/ui/CtaBand'
import { HERO_DATA, PROJECT_CTA_BODY } from '@/lib/constants'
import { PROJECTS } from '@/lib/projects'

const title = `Projects and case studies | ${HERO_DATA.name}`
const description =
  'Every project with its own case study: the problem, what was built, the part that was mine, the decisions behind it and what you can check.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: '/projects',
    title,
    description,
    siteName: 'Ganesh Chaudhary Portfolio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${HERO_DATA.name}, ${HERO_DATA.title}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
}

// Every project as a tile with its picture, its status and its demo and code links.
export default function Projects() {
  return (
    <>
      <Navbar />
      <main id="main">
        <header className="mx-auto max-w-6xl px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
          <nav aria-label="Breadcrumb">
            <ol className="eyebrow flex flex-wrap items-center gap-x-2 text-muted">
              <li>
                <a href="/" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                Projects
              </li>
            </ol>
          </nav>

          <h1 className="type-h1 mt-6 text-ink">Projects and case studies</h1>
          <p className="type-lead mt-5 max-w-2xl text-muted">
            Each one names the part that was mine. Team projects say which part was a teammate’s.
          </p>
        </header>

        <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
          <ul className="grid gap-x-8 gap-y-14 border-t border-ink pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <li key={project.slug} className="min-w-0">
                <ProjectCard project={project} variant="tile" links level={2} />
              </li>
            ))}
          </ul>

          <div className="mt-20">
            <CtaBand heading="Have a project of your own?" body={PROJECT_CTA_BODY} href="/#contact" />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
