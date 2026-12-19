import { Code2, Radio, Shield } from 'lucide-react'
import { focusAreas } from '@/lib/site'
import { SectionHeading } from './section-heading'

const icons = { web: Code2, security: Shield, telecom: Radio }

export function AboutSection() {
  return (
    <section id="about" className="border-t border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading index="01" label="About" title="Engineer first, builder by habit" />

        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>
              I&apos;m a fourth-year Electrical and Computer Engineering (Communication) student at
              the College of Technology and Built Environment, Addis Ababa University, graduating
              in 2027.
            </p>
            <p>
              My work sits where three interests meet: building full-stack web apps, defending
              systems, and the signal processing behind modern networks. I&apos;m a Cisco-certified
              Honor Graduate in CyberOps and Network Security, and I&apos;ve done vulnerability
              assessment and defensive security work as an intern.
            </p>
            <p>
              Right now I&apos;m writing my B.Sc. thesis on classifying digital modulation types
              from constellation images with a convolutional neural network, and looking for a
              full-stack or cybersecurity internship.
            </p>
          </div>

          <div className="grid gap-4">
            {focusAreas.map((area) => {
              const Icon = icons[area.key]
              return (
                <div
                  key={area.key}
                  className="flex gap-4 rounded-xl border border-slate-200 p-5 transition-colors hover:border-teal-600/50"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">{area.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{area.text}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
