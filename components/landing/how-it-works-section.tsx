"use client"

import { useEffect, useRef, useState } from "react"
import { Upload, Brain, BarChart3, BookOpen, ArrowRight } from "lucide-react"

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)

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

  const steps = [
    {
      icon: Upload,
      title: "Upload Any Document",
      description:
        "Drop your PDFs, code files, or schematics. Nexus supports research papers, technical docs, and more.",
      color: "from-blue-400 to-blue-500",
    },
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description:
        "Our hybrid AI engine extracts entities, relationships, and key concepts using state-of-the-art NLP.",
      color: "from-[#D4AF37] to-[#E5C158]",
    },
    {
      icon: BarChart3,
      title: "Dynamic Visualizations",
      description: "Explore interactive graphs, network diagrams, and data visualizations tailored to your content.",
      color: "from-emerald-400 to-emerald-500",
    },
    {
      icon: BookOpen,
      title: "Scrollytelling Narratives",
      description: "Experience your document as an engaging, step-by-step story with guided explanations.",
      color: "from-purple-400 to-purple-500",
    },
  ]

  return (
    <section ref={sectionRef} id="how-it-works" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="fade-in-up text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            How <span className="text-gradient">Nexus</span> Works
          </h2>
          <p className="fade-in-up text-white/60 text-lg max-w-2xl mx-auto">
            From upload to understanding in four simple steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="fade-in-up grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`glass-card p-6 cursor-pointer transition-all duration-300 ${
                activeStep === index ? "gold-glow" : ""
              }`}
              onMouseEnter={() => setActiveStep(index)}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}
              >
                <step.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-[#D4AF37] text-sm font-medium mb-2">Step {index + 1}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Before/After Comparison */}
        <div className="fade-in-up glass-card p-8 md:p-12">
          <h3 className="text-xl font-semibold text-white text-center mb-8">See the Transformation</h3>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Before */}
            <div className="space-y-4">
              <div className="text-white/50 text-sm uppercase tracking-wider">Before</div>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-3 bg-white/10 rounded" style={{ width: `${60 + Math.random() * 40}%` }} />
                  ))}
                </div>
                <p className="text-white/40 text-sm mt-4 italic">Dense, unstructured research paper...</p>
              </div>
            </div>

            {/* Arrow */}
            <div className="hidden md:flex justify-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#E5C158] flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-[#0A192F]" />
              </div>
            </div>

            {/* After */}
            <div className="space-y-4 md:col-start-2">
              <div className="text-[#D4AF37] text-sm uppercase tracking-wider">After</div>
              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-xl p-6 border border-[#D4AF37]/30">
                <div className="flex gap-4 mb-4">
                  <div className="w-16 h-16 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center">
                    <BarChart3 className="w-8 h-8 text-[#D4AF37]" />
                  </div>
                  <div className="flex-1">
                    <div className="h-3 bg-[#D4AF37]/30 rounded w-3/4 mb-2" />
                    <div className="h-2 bg-white/10 rounded w-1/2" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className="px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs">Entity 1</span>
                  <span className="px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs">Entity 2</span>
                  <span className="px-2 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs">Entity 3</span>
                </div>
                <p className="text-white/60 text-sm mt-4">Interactive visualization with extracted insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
