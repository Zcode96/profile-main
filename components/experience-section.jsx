import { experience } from '@/lib/site'
import { SectionHeading } from './section-heading'

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading index="02" label="Experience" title="Where I've worked and helped" />

        <ol className="relative border-l border-slate-200">
          {experience.map((item) => (
            <li key={item.org} className="mb-10 ml-6 last:mb-0">
              <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-teal-600 ring-1 ring-teal-600" />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.role} <span className="font-normal text-slate-500">·</span>{' '}
                  <span className="text-teal-700">{item.org}</span>
                </h3>
                <p className="font-mono text-xs text-slate-500">{item.period}</p>
              </div>
              <ul className="mt-3 space-y-1.5 text-slate-600">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
