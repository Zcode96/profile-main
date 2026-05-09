'use client'

import { Code2, Shield, Network, Cpu, Sparkles, Award } from 'lucide-react'

const skillCategories = [
  {
    icon: Shield,
    title: 'Security & Networking',
    skills: ['Vulnerability Assessment', 'Network Hardening', 'Wireshark', 'Nmap', 'Kali Linux', 'Cisco Packet Tracer'],
    color: 'from-lavender-400 to-lavender-500',
  },
  {
    icon: Code2,
    title: 'Software Development',
    skills: ['Python', 'Java', 'MERN Stack', 'React', 'Node.js', 'Express', 'MongoDB', 'HTML/CSS', 'SQL'],
    color: 'from-lavender-300 to-lavender-400',
  },
  {
    icon: Cpu,
    title: 'Operating Systems & Tools',
    skills: ['Linux Administration', 'MATLAB', 'Proteus', 'Odoo ERP'],
    color: 'from-lavender-400 to-lavender-500',
  },
  {
    icon: Network,
    title: 'Soft Skills',
    skills: ['Technical Problem-Solving', 'Analytical Modeling', 'Leadership', 'Teamwork'],
    color: 'from-lavender-300 to-lavender-400',
  },
]

const certifications = [
  'Cisco CyberOps - Honor Graduate',
  'Cisco Network Security - Honor Graduate',
  'Cisco Network Essentials',
  'Cisco Python - Honor Graduate',
  'Data Literacy - 365 Data Science',
  'Full-stack Software Developer',
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-lavender-50/50 relative">
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-lavender-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-card rounded-full border border-lavender-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide uppercase">
              What I do best
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Skills & Expertise
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group relative bg-card rounded-3xl p-6 lg:p-8 border border-lavender-200 hover:border-primary/40 hover:shadow-xl hover:shadow-lavender-200/40 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} mb-5 shadow-lg shadow-lavender-300/30 group-hover:scale-105 transition-transform duration-300`}>
                <category.icon className="w-6 h-6 text-card" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-4">
                {category.title}
              </h3>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-lavender-100 text-lavender-600 text-sm font-medium rounded-full hover:bg-lavender-200 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Sparkles className="w-4 h-4 text-lavender-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="bg-card rounded-3xl p-6 lg:p-8 border border-lavender-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-lavender-400 to-lavender-500 rounded-2xl flex items-center justify-center shadow-lg shadow-lavender-300/30">
              <Award className="w-6 h-6 text-card" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-foreground">
              Certifications & Achievements
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="px-4 py-2 bg-lavender-100 text-lavender-600 text-sm font-medium rounded-full border border-lavender-200 hover:bg-lavender-200 transition-colors duration-200"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
