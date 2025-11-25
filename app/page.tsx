"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { DocumentOverview } from "@/components/document-overview"
import { VisualizationSettings } from "@/components/visualization-settings"
import { ProcessFlow } from "@/components/process-flow"
import { ScrollytellingNarrative } from "@/components/scrollytelling-narrative"
import { StatisticsPanel } from "@/components/statistics-panel"
import { ExportOptions } from "@/components/export-options"
import { QuickActions } from "@/components/quick-actions"

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showLabels, setShowLabels] = useState(true)
  const [enablePhysics, setEnablePhysics] = useState(true)
  const [colorBy, setColorBy] = useState("entity-type")
  const [nodeSize, setNodeSize] = useState("fixed")

  return (
    <main className="nexus-background min-h-screen">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <Header />

        {/* Document Overview */}
        <DocumentOverview activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content */}
        <div className="space-y-6">
          {/* Visualization Settings */}
          <VisualizationSettings
            showLabels={showLabels}
            setShowLabels={setShowLabels}
            enablePhysics={enablePhysics}
            setEnablePhysics={setEnablePhysics}
            colorBy={colorBy}
            setColorBy={setColorBy}
            nodeSize={nodeSize}
            setNodeSize={setNodeSize}
          />

          {/* Interactive Graph */}
          <div className="nexus-card">
            <div className="border-b border-gray-200 pb-4 mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Interactive Force-Directed Graph</h3>
              <p className="text-sm text-gray-600 mt-1">
                Physics-based visualization with 47 entities and 23 relationships
              </p>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg h-96 flex items-center justify-center relative overflow-hidden">
              {/* Graph visualization placeholder with animated nodes */}
              <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                <defs>
                  <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                {/* Connection lines */}
                <line x1="20%" y1="30%" x2="40%" y2="20%" stroke="#d1d5db" strokeWidth="2" strokeDasharray="5,5">
                  <animate attributeName="strokeDashoffset" values="10;0" dur="2s" repeatCount="indefinite" />
                </line>
                <line x1="40%" y1="20%" x2="60%" y2="35%" stroke="#d1d5db" strokeWidth="2" strokeDasharray="5,5">
                  <animate attributeName="strokeDashoffset" values="10;0" dur="2s" repeatCount="indefinite" />
                </line>
                <line x1="60%" y1="35%" x2="80%" y2="25%" stroke="#d1d5gb" strokeWidth="2" strokeDasharray="5,5">
                  <animate attributeName="strokeDashoffset" values="10;0" dur="2s" repeatCount="indefinite" />
                </line>
              </svg>

              {/* Animated nodes */}
              <div
                className="absolute w-5 h-5 bg-blue-500 rounded-full"
                style={{ left: "20%", top: "30%", animation: "float 3s ease-in-out infinite" }}
              />
              <div
                className="absolute w-5 h-5 bg-green-500 rounded-full"
                style={{ left: "40%", top: "20%", animation: "float 3s ease-in-out infinite 0.5s" }}
              />
              <div
                className="absolute w-5 h-5 bg-yellow-500 rounded-full"
                style={{ left: "60%", top: "35%", animation: "float 3s ease-in-out infinite 1s" }}
              />
              <div
                className="absolute w-5 h-5 bg-purple-500 rounded-full"
                style={{ left: "80%", top: "25%", animation: "float 3s ease-in-out infinite 1.5s" }}
              />
              <div
                className="absolute w-5 h-5 bg-red-500 rounded-full"
                style={{ left: "25%", top: "60%", animation: "float 3s ease-in-out infinite 2s" }}
              />
              <div
                className="absolute w-5 h-5 bg-cyan-500 rounded-full"
                style={{ left: "45%", top: "70%", animation: "float 3s ease-in-out infinite 2.5s" }}
              />
              <div
                className="absolute w-5 h-5 bg-lime-500 rounded-full"
                style={{ left: "65%", top: "65%", animation: "float 3s ease-in-out infinite 3s" }}
              />
              <div
                className="absolute w-5 h-5 bg-orange-500 rounded-full"
                style={{ left: "75%", top: "75%", animation: "float 3s ease-in-out infinite 3.5s" }}
              />

              {/* Legend */}
              <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200">
                <h4 className="font-semibold text-sm mb-3 text-gray-900">Legend</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-gray-700">Person</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-700">Organization</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span className="text-gray-700">Location</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span className="text-gray-700">Concept</span>
                  </div>
                </div>
              </div>

              <style>{`
                @keyframes float {
                  0%, 100% { transform: translateY(0px); }
                  50% { transform: translateY(-15px); }
                }
              `}</style>
            </div>
          </div>

          {/* Process Flow */}
          <ProcessFlow />

          {/* Scrollytelling Narrative */}
          <ScrollytellingNarrative />

          {/* Statistics and Export Section */}
          <div className="grid md:grid-cols-3 gap-6">
            <StatisticsPanel />
            <ExportOptions />
            <QuickActions />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm border-t border-gray-200 pt-8">
          <p className="text-base font-semibold text-gray-900">
            Nexus Workbench - Advanced Document Intelligence Platform
          </p>
          <p className="mt-2">Built with React, TypeScript, D3.js, and FastAPI</p>
        </footer>
      </div>
    </main>
  )
}
