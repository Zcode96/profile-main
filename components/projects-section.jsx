'use client'

import { useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { cn } from '@/lib/utils'
import { projects, profile } from '@/lib/site'
import { SectionHeading } from './section-heading'

const filters = ['All', 'Security', 'Full-stack', 'Telecom']

export function ProjectsSection() {
  const [active, setActive] = useState('All')
  const shown = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="border-t border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          label="Projects"
          title="Selected work"
          intro="Security tools, full-stack apps and telecom simulations. Each repository has a README with how to run it, and most have automated tests."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm transition-colors',
                active === f
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 text-slate-600 hover:border-slate-400'
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article
              key={p.title}
              className="flex flex-col rounded-xl border border-slate-200 p-6 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/60"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-teal-700">{p.category}</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.text}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span key={s} className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-600">
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex gap-4 border-t border-slate-100 pt-4 text-sm">
                {p.code && (
                  <a
                    href={p.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-teal-700"
                  >
                    <Github className="h-4 w-4" />
                    Code
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-teal-700"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                    Live demo
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm text-slate-600">
          More on{' '}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-teal-700 underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  )
}
