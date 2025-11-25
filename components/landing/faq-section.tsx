"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, MessageCircle } from "lucide-react"

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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

  const faqs = [
    {
      question: "What types of documents does Nexus support?",
      answer:
        "Nexus Workbench supports PDFs, research papers, code files, technical documentation, and hardware schematics. Our AI is trained to understand complex technical content across domains.",
    },
    {
      question: "How accurate is the entity extraction?",
      answer:
        "Our AI achieves 90%+ accuracy on entity extraction tasks. We use a hybrid approach combining state-of-the-art NLP models with domain-specific training for optimal results.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Absolutely. All documents are encrypted in transit and at rest. We offer on-premise deployment for Enterprise customers. We never use your data to train our models without explicit consent.",
    },
    {
      question: "Can I use Nexus offline?",
      answer:
        "Yes! Our hybrid architecture supports both cloud and offline processing. Enterprise customers can deploy fully on-premise for air-gapped environments.",
    },
    {
      question: "How does the scrollytelling feature work?",
      answer:
        "Our AI generates narrative explanations from your document, breaking complex concepts into digestible steps. You can navigate through the story interactively, with visualizations adapting to each section.",
    },
  ]

  return (
    <section ref={sectionRef} id="faq" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="fade-in-up text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="fade-in-up text-white/60 text-lg">Everything you need to know about Nexus Workbench</p>
        </div>

        <div className="fade-in-up glass-card p-6 md:p-8 mb-12">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                className="w-full flex items-center justify-between py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#D4AF37] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-48 pb-5" : "max-h-0"
                }`}
              >
                <p className="text-white/60 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Community CTA */}
        <div className="fade-in-up glass-card p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#E5C158] flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-[#0A192F]" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Join the Nexus Community</h3>
          <p className="text-white/60 mb-6">
            Connect with researchers, share insights, and get help from the community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#" className="glass-button">
              Join Discord
            </a>
            <a href="#" className="glass-button">
              Join Slack
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
