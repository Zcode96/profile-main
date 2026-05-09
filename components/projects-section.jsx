'use client'

import { ExternalLink, Github, Radio, Wifi, Shield, Code2, Sparkles } from 'lucide-react'

const projects = [
  {
    title: 'MIMO Communication System',
    category: 'Signal Processing',
    description: 'Implemented a Multiple-Input Multiple-Output (MIMO) communication system simulation. Analyzed channel capacity, bit error rates, and spatial multiplexing techniques for enhanced wireless communication.',
    technologies: ['MATLAB', 'Simulink', 'Signal Processing'],
    icon: Radio,
    links: {
      github: '#',
      demo: 'https://69f21c64b343fb148a89de9e--ornate-palmier-741261.netlify.app/',
    },
  },
  {
    title: 'Digital Communication Streams',
    category: 'Communication Systems',
    description: 'Developed comprehensive digital communication system featuring modulation techniques (QPSK, QAM), channel coding, and error correction algorithms for reliable data transmission.',
    technologies: ['MATLAB', 'Python', 'NumPy'],
    icon: Wifi,
    links: {
      github: 'https://github.com/Zcode96/5g-network-analytics-dashboard',
      demo: 'https://v0-5g-network-analytics-dashboard.vercel.app',
    },
  },
  {
    title: 'Network Vulnerability Assessment',
    category: 'Cybersecurity',
    description: 'Conducted comprehensive vulnerability assessments using industry-standard tools. Implemented network hardening strategies and documented security recommendations.',
    technologies: ['Wireshark', 'Nmap', 'Kali Linux', 'Packet Tracer'],
    icon: Shield,
    links: {
      github: 'https://github.com/Zcode96/secured-iot-data-gateway',
      demo: '#',
    },
  },
  {
    title: 'Full-Stack Web Application',
    category: 'Web Development',
    description: 'Built a responsive web application using the MERN stack with user authentication, dynamic content management, and RESTful API integration.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    icon: Code2,
    links: {
      github: 'https://github.com/Zcode96/Mern-stack-app',
      demo: 'https://agent-69fe22065bc5513d6--animated-kataifi-901ecd.netlify.app',
    },
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-lavender-50/50 relative">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-lavender-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-card rounded-full border border-lavender-200 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide uppercase">
              Featured work
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Academic Projects
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card rounded-3xl p-6 lg:p-8 border-2 border-lavender-200 hover:border-primary/50 hover:shadow-xl hover:shadow-lavender-200/40 transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-lavender-300 to-lavender-400 rounded-2xl flex items-center justify-center shadow-lg shadow-lavender-300/30 group-hover:scale-105 transition-transform duration-300">
                  <project.icon className="w-5 h-5 text-card" />
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.links.github}
                    className="w-9 h-9 rounded-full bg-lavender-100 flex items-center justify-center hover:bg-lavender-200 transition-colors duration-200"
                    aria-label="View on GitHub"
                  >
                    <Github className="w-4 h-4 text-lavender-600" />
                  </a>
                  <a
                    href={project.links.demo}
                    className="w-9 h-9 rounded-full bg-lavender-100 flex items-center justify-center hover:bg-lavender-200 transition-colors duration-200"
                    aria-label="View demo"
                  >
                    <ExternalLink className="w-4 h-4 text-lavender-600" />
                  </a>
                </div>
              </div>

              {/* Category */}
              <span className="inline-block px-3 py-1 bg-lavender-100 text-primary text-xs font-medium rounded-full mb-3">
                {project.category}
              </span>

              {/* Title */}
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 text-pretty">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-lavender-50 border border-lavender-200 text-lavender-600 text-xs font-medium rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
