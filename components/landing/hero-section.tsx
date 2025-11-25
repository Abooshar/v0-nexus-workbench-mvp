"use client"

import { useEffect, useRef } from "react"
import { ArrowRight, Play, FileText, Brain, BarChart3, Layers } from "lucide-react"

interface HeroSectionProps {
  onTryDemo: () => void
}

export function HeroSection({ onTryDemo }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null)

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

    const elements = heroRef.current?.querySelectorAll(".fade-in-up")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Copy */}
        <div className="space-y-8">
          <div className="fade-in-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-[#D4AF37]">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              Now with Gemini AI Integration
            </span>
          </div>

          <h1 className="fade-in-up text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
            Turn <span className="text-gradient">Complexity</span> into <span className="text-gradient">Clarity</span>
          </h1>

          <p className="fade-in-up text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
            Nexus Workbench explains research papers, codebases, and hardware schematics in seconds. Transform dense
            documents into interactive, understandable experiences.
          </p>

          <div className="fade-in-up flex flex-col sm:flex-row gap-4">
            <button onClick={onTryDemo} className="liquid-button flex items-center justify-center gap-2">
              Try the Demo
              <ArrowRight className="w-5 h-5" />
            </button>
            <a href="#how-it-works" className="glass-button flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch How It Works
            </a>
          </div>

          <div className="fade-in-up flex items-center gap-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-[#0A192F] bg-gradient-to-br from-[#D4AF37]/30 to-[#E5C158]/30"
                />
              ))}
            </div>
            <p className="text-white/60 text-sm">
              <span className="text-white font-semibold">500+</span> researchers trust Nexus
            </p>
          </div>
        </div>

        {/* Right: 3D Visualization */}
        <div className="fade-in-up relative perspective-container">
          <div className="relative float-animation">
            {/* Main 3D Card */}
            <div className="glass-card p-8 gold-glow">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#E5C158] flex items-center justify-center">
                  <FileText className="w-6 h-6 text-[#0A192F]" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">Research Paper</h3>
                  <p className="text-white/50 text-sm">quantum_computing_2024.pdf</p>
                </div>
              </div>

              {/* Processing Steps */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158] rounded-full" />
                    </div>
                  </div>
                  <span className="text-[#D4AF37] text-sm">AI Analysis</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Layers className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full" />
                    </div>
                  </div>
                  <span className="text-blue-400 text-sm">Extraction</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-1/2 bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full animate-pulse" />
                    </div>
                  </div>
                  <span className="text-emerald-400 text-sm">Visualizing</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 glass-card p-3 animate-bounce">
              <span className="text-[#D4AF37] text-sm font-medium">12 entities found</span>
            </div>

            <div className="absolute -bottom-4 -left-4 glass-card p-3">
              <span className="text-emerald-400 text-sm font-medium">Ready in 3.2s</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
