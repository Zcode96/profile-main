'use client'

import { GraduationCap, Heart, MapPin, Sparkles } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.Sc. Electrical and Computer Engineering (Communication) ',
  },
  {
    icon: MapPin,
    title: 'Location',
    description: 'Addis Ababa, Bole, Ethiopia',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Network Security & Cloud Solutions',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-lavender-100/50 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-100 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide uppercase">
              Get to know me
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-pretty">
              Fourth-year Electrical and Computer Engineering (Communication) student at CTBE 
              with a strong foundation in network security and MERN stack development. As a 
              Cisco-certified Honor Graduate, I am focused on securing scalable cloud-based 
              solutions through proactive vulnerability assessment and collaborative problem-solving.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              Skilled in Python, Linux administration, and vulnerability assessment, I am passionate 
              about securing scalable cloud-based solutions and defending modern network infrastructures. 
              I am a fast learner and detail-oriented problem solver who thrives in collaborative environments.
            </p>
            <p className="text-muted-foreground leading-relaxed text-pretty">
              With a strong commitment to continuous growth, I aim to leverage my technical expertise 
              to contribute to impactful, secure infrastructure solutions while mentoring and inspiring 
              others in technology.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="group flex items-center gap-4 p-5 bg-card rounded-2xl border border-lavender-200 hover:border-primary/50 hover:shadow-lg hover:shadow-lavender-200/50 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-lavender-100 rounded-xl flex items-center justify-center group-hover:bg-lavender-200 transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-0.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
