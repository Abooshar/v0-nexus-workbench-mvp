"use client"

import { useState } from "react"

export function ScrollytellingNarrative() {
  const [currentSection, setCurrentSection] = useState(1)

  const sections = [
    {
      title: "Introduction: The Challenge",
      content:
        "Modern machine learning applications face unprecedented challenges in processing and understanding complex document structures. This research explores innovative approaches to automated document intelligence.",
    },
    {
      title: "Core Methodology",
      content:
        "Our approach combines advanced NLP techniques with entity relationship mapping to create a comprehensive understanding of document content.",
    },
    {
      title: "Key Findings",
      content:
        "We discovered that physics-based graph visualization significantly improves comprehension of complex entity relationships in technical documents.",
    },
    {
      title: "Applications",
      content:
        "These findings have practical applications in research, legal document review, and knowledge management systems.",
    },
    {
      title: "Future Directions",
      content: "Future research will focus on real-time processing and multi-language support for global applications.",
    },
    {
      title: "Conclusion",
      content:
        "This work demonstrates the power of combining AI understanding with interactive visualization for document analysis. The Nexus Workbench represents a significant step forward in document intelligence.",
    },
  ]

  return (
    <div className="nexus-card overflow-hidden">
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Scrollytelling Narrative</h3>
        <p className="text-sm text-gray-600 mt-1">Interactive storytelling with smooth scrolling transitions</p>
      </div>

      <div className="scrollytelling-section">
        <div>
          <h4 className="text-2xl font-bold mb-4">{sections[currentSection - 1].title}</h4>
          <p className="text-lg opacity-90 max-w-2xl">{sections[currentSection - 1].content}</p>
        </div>
      </div>

      <div className="p-4 flex justify-center gap-4 items-center">
        <button
          onClick={() => setCurrentSection(Math.max(1, currentSection - 1))}
          disabled={currentSection === 1}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>
        <span className="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg font-medium">
          Section {currentSection} of {sections.length}
        </span>
        <button
          onClick={() => setCurrentSection(Math.min(sections.length, currentSection + 1))}
          disabled={currentSection === sections.length}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </div>
  )
}
