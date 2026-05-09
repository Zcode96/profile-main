'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, Send, Sparkles, Heart, Loader2 } from 'lucide-react'

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    
    // Reset after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 lg:py-28 relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-lavender-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-20 left-10 w-48 h-48 bg-lavender-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-lavender-100 rounded-full mb-4">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-medium text-primary tracking-wide uppercase">
              Let&apos;s connect
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Contact Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Get in Touch
              </h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities 
                to be part of your vision. Feel free to reach out!
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="group flex items-center gap-4 p-5 bg-card rounded-2xl border border-lavender-200 hover:border-primary/50 hover:shadow-lg hover:shadow-lavender-200/50 transition-all duration-300">
                <div className="w-12 h-12 bg-lavender-100 rounded-xl flex items-center justify-center group-hover:bg-lavender-200 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-0.5">Email</h4>
                  <p className="text-sm text-muted-foreground">yididiyaabayneh0@email.com</p>
                </div>
              </div>

              <div className="group flex items-center gap-4 p-5 bg-card rounded-2xl border border-lavender-200 hover:border-primary/50 hover:shadow-lg hover:shadow-lavender-200/50 transition-all duration-300">
                <div className="w-12 h-12 bg-lavender-100 rounded-xl flex items-center justify-center group-hover:bg-lavender-200 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-0.5">Phone</h4>
                  <p className="text-sm text-muted-foreground">+251 907 456 768</p>
                </div>
              </div>

              <div className="group flex items-center gap-4 p-5 bg-card rounded-2xl border border-lavender-200 hover:border-primary/50 hover:shadow-lg hover:shadow-lavender-200/50 transition-all duration-300">
                <div className="w-12 h-12 bg-lavender-100 rounded-xl flex items-center justify-center group-hover:bg-lavender-200 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-0.5">Location</h4>
                  <p className="text-sm text-muted-foreground">Addis Ababa, Bole, Ethiopia</p>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="hidden lg:flex items-center gap-2 text-muted-foreground">
              <Heart className="w-4 h-4 text-lavender-400" />
              <span className="text-sm italic">Looking forward to hearing from you</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card rounded-3xl p-6 lg:p-8 border border-lavender-200 shadow-lg shadow-lavender-100/50">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-lavender-100 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h4 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Thank You!
                </h4>
                <p className="text-muted-foreground">
                  Your message has been sent successfully.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-5 py-3.5 bg-lavender-50 border border-lavender-200 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-5 py-3.5 bg-lavender-50 border border-lavender-200 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-5 py-3.5 bg-lavender-50 border border-lavender-200 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                    placeholder="What's this about?"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full px-5 py-3.5 bg-lavender-50 border border-lavender-200 rounded-2xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 resize-none"
                    placeholder="Your message here..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full flex items-center justify-center gap-2 px-6 py-4 bg-primary text-primary-foreground rounded-2xl font-medium shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
