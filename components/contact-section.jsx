import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '@/lib/site'
import { SectionHeading } from './section-heading'

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: Phone },
  { label: 'LinkedIn', value: 'yididiya-abayneh', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'Zcode96', href: profile.github, icon: Github },
]

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-slate-200 bg-slate-900 py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-300">05 / Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s talk</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-300">
            I&apos;m looking for full-stack or cybersecurity internships and I&apos;m happy to talk
            about projects. Email is the quickest way to reach me.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-teal-500 px-5 py-3 text-sm font-medium text-slate-900 transition-colors hover:bg-teal-400"
          >
            <Mail className="h-4 w-4" />
            Email me
          </a>
          <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </p>
        </div>

        <ul className="grid gap-3 self-start sm:grid-cols-2">
          {channels.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 rounded-xl border border-slate-700 p-4 transition-colors hover:border-teal-400"
              >
                <c.icon className="h-5 w-5 flex-shrink-0 text-teal-300" />
                <span className="min-w-0">
                  <span className="block text-xs text-slate-400">{c.label}</span>
                  <span className="block truncate text-sm">{c.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
