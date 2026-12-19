import { Award } from 'lucide-react'
import { skills, certifications } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading index="04" label="Skills" title="Tools I work with" />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <dl className="divide-y divide-slate-200 border-y border-slate-200">
            {skills.map((row) => (
              <div key={row.group} className="grid gap-2 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="text-sm font-medium text-slate-900">{row.group}</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-sm text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900">Certifications</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-teal-600" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
