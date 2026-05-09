'use client'

import { Heart, Github, Linkedin, Sparkles } from 'lucide-react'

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Zcode96', icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yididiya-abayneh-7b2981288', icon: Linkedin },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 bg-lavender-50/50 border-t border-lavender-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <Sparkles className="w-5 h-5 text-primary transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-serif text-xl font-semibold text-foreground">
              Yididiya Abayneh
            </span>
          </a>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-lavender-200 rounded-full flex items-center justify-center hover:bg-lavender-100 hover:border-primary/40 transition-all duration-200"
                aria-label={link.name}
              >
                <link.icon className="w-4 h-4 text-muted-foreground" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>&copy; {currentYear} Made with</span>
            <Heart className="w-3.5 h-3.5 text-lavender-400 fill-lavender-400" />
            <span>by Yididiya Abayneh</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
