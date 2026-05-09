'use client'

import { Download, Heart, Sparkles } from 'lucide-react'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-lavender-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-lavender-300/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-lavender-100/40 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Photo Area */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-br from-lavender-300 to-lavender-400 rounded-full opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full bg-gradient-to-br from-lavender-200 to-lavender-300 p-1.5 shadow-xl">
                <div className="w-full h-full rounded-full bg-lavender-100 flex items-center justify-center overflow-hidden">
                  {/* Placeholder for photo - elegant initials */}
                  <div className="text-center">
                    <span className="font-serif text-5xl sm:text-6xl text-lavender-500 font-semibold">
                      YA
                    </span>
                    <p className="text-xs text-lavender-400 mt-1 font-medium tracking-wide"></p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-lavender-300 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4 text-card" />
              </div>
              <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-lavender-400 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-3 h-3 text-card" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center lg:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-100 rounded-full mb-6">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-medium text-primary tracking-wide uppercase">
                Welcome to my portfolio
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance leading-tight">
              Hello, I&apos;m{' '}
              <span className="text-primary">Yididiya Abayneh</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-3 font-medium">
              Electrical & Computer Engineering (Communication) Student
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
              Cisco-certified Honor Graduate focused on securing scalable cloud-based solutions 
              through proactive vulnerability assessment and collaborative problem-solving. 
              Skilled in MERN stack development, Python, and network security.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Get in Touch
                <Heart className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
              </a>

              <a
                href="https://drive.google.com/file/d/1VeR1Q9Fm8WHfb_xk7TvB4gmfXvXFHpQO/view?usp=sharing"    
                download
                className="group inline-flex items-center gap-2 px-8 py-3.5 bg-card border-2 border-lavender-300 text-foreground rounded-full font-medium hover:bg-lavender-50 hover:border-primary hover:-translate-y-0.5 transition-all duration-300"
              >
                <Download className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
