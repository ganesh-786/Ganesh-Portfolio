import { SectionHeader } from '@/components/ui/SectionHeader'
import { SectionWrapper } from '@/components/ui/SectionWrapper'
import { SKILL_USAGE, SKILLS_DATA } from '@/lib/constants'
import { PROJECTS } from '@/lib/projects'

// How many case studies use each core tool, counted from lib/projects.ts at build time, so the
// bars can only show what the case studies list. Most used first.
const usage = SKILL_USAGE.map((skill) => ({
  name: skill.name,
  count: PROJECTS.filter((project) => project.technologies.some((tech) => skill.match.test(tech))).length,
}))
  .filter((skill) => skill.count > 0)
  .sort((a, b) => b.count - a.count)

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeader index="04" title="Skills" />

      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="eyebrow mb-1 text-accent">Used most in the case studies</h3>
          <p className="mb-4 text-sm text-muted">Out of {PROJECTS.length} projects on this site</p>
          <ul className="space-y-3.5">
            {usage.map((skill) => (
              <li key={skill.name}>
                <p className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-medium text-ink">{skill.name}</span>
                  <span className="text-muted">
                    {skill.count}
                    <span className="sr-only"> of {PROJECTS.length} projects</span>
                  </span>
                </p>
                <div aria-hidden="true" className="mt-1.5 h-1.5 w-full bg-rule">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${Math.round((skill.count / PROJECTS.length) * 100)}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <dl className="border-t border-ink lg:col-span-7">
          {SKILLS_DATA.map((category) => (
            <div key={category.title} className="grid gap-x-8 gap-y-2 border-b border-rule py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="eyebrow pt-0.5 text-muted">{category.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-1 gap-y-1 text-ink">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="after:mx-2 after:text-rule after:content-['/'] last:after:content-none"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </SectionWrapper>
  )
}
