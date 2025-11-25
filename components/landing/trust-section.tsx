"use client"

import { useEffect, useRef } from "react"

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-in-up")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: "90%", label: "Entity Extraction Accuracy" },
    { value: "500+", label: "Active Researchers" },
    { value: "10K+", label: "Documents Processed" },
    { value: "< 5s", label: "Average Processing Time" },
  ]

  const logos = ["Stanford University", "MIT", "Google Research", "OpenAI", "DeepMind", "Berkeley AI"]

  return (
    <section ref={sectionRef} className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Stats Grid */}
        <div className="fade-in-up grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center">
              <div className="text-3xl md:text-4xl font-bold text-gradient mb-2 stat-number">{stat.value}</div>
              <div className="text-white/60 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Logos */}
        <div className="fade-in-up text-center mb-8">
          <p className="text-white/50 text-sm uppercase tracking-wider mb-8">
            Trusted by leading research institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="text-white/30 hover:text-white/60 transition-colors text-sm md:text-base font-medium"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="fade-in-up glass-card p-8 md:p-12 max-w-3xl mx-auto text-center">
          <blockquote className="text-xl md:text-2xl font-serif text-white/90 mb-6 italic">
            "Nexus Workbench transformed how our team reviews research papers. What used to take hours now takes
            minutes."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#E5C158]" />
            <div className="text-left">
              <p className="text-white font-semibold">Dr. Sarah Chen</p>
              <p className="text-white/50 text-sm">Research Lead, Stanford AI Lab</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
