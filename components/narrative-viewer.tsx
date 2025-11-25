"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, BarChart3, Network, Zap } from "lucide-react"

interface NarrativeViewerProps {
  narrative: any
  visualizations: any
}

export function NarrativeViewer({ narrative, visualizations }: NarrativeViewerProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)

  if (!narrative || narrative.status !== "success") {
    return (
      <div className="nexus-card p-8 text-center">
        <p className="text-muted-foreground">Loading narrative...</p>
      </div>
    )
  }

  const steps = narrative.steps || []
  const currentStepData = steps[currentStep]

  const handleScroll = (direction: "next" | "prev") => {
    if (direction === "next" && currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else if (direction === "prev" && currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="nexus-card">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">{narrative.title}</h2>
            <p className="text-muted-foreground">{narrative.description}</p>
          </div>
          <div className="text-sm text-muted-foreground text-right">
            <div className="font-medium">{narrative.metadata?.entity_count || 0}</div>
            <div>Entities Found</div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          Step {currentStep + 1} of {steps.length}
        </span>
        <div className="flex-1 mx-4 h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Current Step */}
      {currentStepData && (
        <div className="nexus-card space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              {currentStepData.type === "entities" && <Network className="w-5 h-5 text-accent" />}
              {currentStepData.type === "relationships" && <Zap className="w-5 h-5 text-accent" />}
              {currentStepData.type === "distribution" && <BarChart3 className="w-5 h-5 text-accent" />}
              <h3 className="text-2xl font-bold">{currentStepData.title}</h3>
            </div>
            <p className="text-foreground text-lg leading-relaxed">{currentStepData.content}</p>
          </div>

          {/* Visualization Placeholder */}
          {currentStepData.visualization && (
            <div className="p-8 bg-muted rounded-lg border border-border">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p>{currentStepData.visualization} visualization</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => handleScroll("prev")}
          disabled={currentStep === 0}
          className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronUp className="w-4 h-4" />
          Previous
        </button>

        <div className="flex gap-2">
          {steps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`w-2 h-2 rounded-full transition-colors ${
                idx === currentStep ? "bg-primary" : "bg-muted hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => handleScroll("next")}
          disabled={currentStep === steps.length - 1}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-3 gap-4">
        <div className="nexus-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Entities</div>
          <div className="text-2xl font-bold">{narrative.metadata?.entity_count || 0}</div>
        </div>
        <div className="nexus-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Relationships</div>
          <div className="text-2xl font-bold">{narrative.metadata?.relationship_count || 0}</div>
        </div>
        <div className="nexus-card p-4">
          <div className="text-sm text-muted-foreground mb-1">Steps</div>
          <div className="text-2xl font-bold">{narrative.metadata?.step_count || steps.length}</div>
        </div>
      </div>
    </div>
  )
}
