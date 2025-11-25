"use client"

import { useEffect, useRef } from "react"
import { Check, Sparkles } from "lucide-react"

interface PricingSectionProps {
  onSelectPlan: () => void
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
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

  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for personal projects and exploration",
      features: ["5 documents per month", "Basic entity extraction", "Standard visualizations", "Community support"],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "per month",
      description: "For researchers and growing teams",
      features: [
        "Unlimited documents",
        "Advanced AI analysis",
        "Custom visualizations",
        "Priority support",
        "Team collaboration",
        "Export to all formats",
      ],
      cta: "Start Free Trial",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "contact us",
      description: "For organizations with advanced needs",
      features: [
        "Everything in Pro",
        "On-premise deployment",
        "Custom AI training",
        "Dedicated support",
        "SLA guarantees",
        "Advanced security",
      ],
      cta: "Contact Sales",
      highlighted: false,
    },
  ]

  return (
    <section ref={sectionRef} id="pricing" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="fade-in-up text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Simple, Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="fade-in-up text-white/60 text-lg max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="fade-in-up grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div key={index} className={`glass-card p-8 relative ${plan.highlighted ? "pricing-highlight" : ""}`}>
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0A192F] text-sm font-semibold">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-gradient">{plan.price}</span>
                  <span className="text-white/50 text-sm">/ {plan.period}</span>
                </div>
                <p className="text-white/60 text-sm mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                    <Check className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={onSelectPlan}
                className={plan.highlighted ? "liquid-button w-full" : "glass-button w-full"}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
