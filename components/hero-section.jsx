import { ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import { profile } from '@/lib/site'

const facts = [
  ['education', '"B.Sc. ECE (Communication), AAU, 2027"'],
  ['focus', '["full-stack", "security", "telecom"]'],
  ['certified', '"Cisco CyberOps, Network Security (Honor Graduate)"'],
  ['thesis', '"CNN modulation classification, AWGN + Rayleigh"'],
  ['status', '"open to internships"'],
]

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(226 232 240) 1px, transparent 1px), linear-gradient(to bottom, rgb(226 232 240) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at top, black 40%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at top, black 40%, transparent 75%)',
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:px-8">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 font-mono text-xs text-slate-600">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            {profile.location} · open to internships
          </p>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-xl text-teal-700 sm:text-2xl">{profile.role}</p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Electrical and Computer Engineering (Communication) student at Addis Ababa
            University. I build web apps that are secure by design, write small defensive
            security tools, and turn communication theory into working code.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-slate-700"
            >
              See my projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={profile.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-slate-900"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-md p-3 text-slate-600 transition-colors hover:text-slate-900"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-md p-3 text-slate-600 transition-colors hover:text-slate-900"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-900/20">
          <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-slate-700" />
            <span className="h-3 w-3 rounded-full bg-slate-700" />
            <span className="h-3 w-3 rounded-full bg-slate-700" />
            <span className="ml-3 font-mono text-xs text-slate-500">about.json</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-slate-300">
            <span className="text-slate-500">{'{'}</span>
            {'\n'}
            {facts.map(([key, value], i) => (
              <span key={key}>
                {'  '}
                <span className="text-teal-300">&quot;{key}&quot;</span>
                <span className="text-slate-500">: </span>
                <span className="text-amber-200">{value}</span>
                <span className="text-slate-500">{i < facts.length - 1 ? ',' : ''}</span>
                {'\n'}
              </span>
            ))}
            <span className="text-slate-500">{'}'}</span>
          </pre>
        </div>
      </div>
    </section>
  )
}
