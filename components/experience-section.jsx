'use client'

import { Calendar, Sparkles, Users, Shield, Palette } from 'lucide-react'

const experiences = [
  {
    title: 'Volunteer Mentor',
    company: 'Technovation Girls',
    period: 'January - April 2026',
    description: 'Mentored high school girls in understanding the curriculum and partnered with a co-mentor to guide teams in developing technical solutions for global competition.',
    technologies: ['Mentorship', 'Technical Guidance', 'Team Leadership'],
    icon: Users,
  },
  {
    title: 'Cybersecurity Intern',
    company: 'Young Cyber Knights Foundation',
    period: 'April - June 2025',
    description: 'Executed ethically-guided hacking projects to perform vulnerability assessments and enhance system defense mechanisms. Enhanced practical skills in system security and defense mechanisms.',
    technologies: ['Vulnerability Assessment', 'Ethical Hacking', 'System Security'],
    icon: Shield,
  },
  {
    title: 'Digital Content Volunteer',
    company: 'Ladies in Network Design',
    period: 'May 2025 - Present',
    description: 'Coordinated with team members to ensure visual consistency across all digital communication platforms. Designed digital content and branding materials to enhance the organization\'s professional presence.',
    technologies: ['Digital Design', 'Branding', 'Visual Consistency'],
    icon: Palette,
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 lg:py-28 relative">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-lavender-100/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-100 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide uppercase">
              My journey
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-lavender-300 via-lavender-400 to-lavender-300 hidden md:block" />

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.title}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4 bg-primary rounded-full border-4 border-card shadow-lg -translate-x-1/2 hidden md:block z-10" />

                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="group bg-card rounded-3xl p-6 lg:p-8 border border-lavender-200 hover:border-primary/40 hover:shadow-xl hover:shadow-lavender-200/40 transition-all duration-500">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-lavender-100 rounded-xl flex items-center justify-center group-hover:bg-lavender-200 transition-colors duration-300">
                        <exp.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-primary font-medium text-sm">{exp.company}</p>
                      </div>
                    </div>

                    {/* Period */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 text-pretty">
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-lavender-100 text-lavender-600 text-xs font-medium rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
