"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Download, Share2, Loader2, AlertCircle, Network, FileText, BarChart3 } from "lucide-react"
import { NarrativeViewer } from "./narrative-viewer"
import { ForceGraph } from "./force-graph"

interface DocumentViewerProps {
  document: any
  onBack: () => void
}

export function DocumentViewer({ document, onBack }: DocumentViewerProps) {
  const [activeTab, setActiveTab] = useState<"narrative" | "graph" | "analysis" | "export">("narrative")
  const [loading, setLoading] = useState(true)
  const [documentData, setDocumentData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        setLoading(true)
        const token = localStorage.getItem("token")
        const response = await fetch(`/api/documents/${document.id}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })

        if (!response.ok) throw new Error("Failed to load document")

        const data = await response.json()
        setDocumentData(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (document.id) {
      fetchDocument()
    }
  }, [document.id])

  const handleExport = async (format: "json" | "markdown" | "html") => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${document.id}/export?format=${format}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      if (!response.ok) throw new Error("Export failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = window.document.createElement("a")
      a.href = url
      a.download = `nexus-export.${format === "markdown" ? "md" : format}`
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (err: any) {
      alert("Export failed: " + err.message)
    }
  }

  const handleShare = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${document.id}/share`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      if (!response.ok) throw new Error("Share failed")

      const data = await response.json()
      const shareUrl = `${window.location.origin}/share/${data.share_token}`

      await navigator.clipboard.writeText(shareUrl)
      alert("Share link copied to clipboard!")
    } catch (err: any) {
      alert("Share failed: " + err.message)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-500">Loading document analysis...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl border border-red-200 p-6">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
          <div>
            <p className="font-semibold text-red-600">Error loading document</p>
            <p className="text-sm text-gray-500 mt-1">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: "narrative", label: "Narrative", icon: FileText },
    { id: "graph", label: "Entity Graph", icon: Network },
    { id: "analysis", label: "Analysis", icon: BarChart3 },
    { id: "export", label: "Export", icon: Download },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{document.name}</h1>
            <p className="text-gray-500 text-sm mt-1">
              {documentData?.entities?.length || 0} entities found · {documentData?.relationships?.length || 0}{" "}
              relationships
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={handleShare} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Share">
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => handleExport("json")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Download"
          >
            <Download className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-colors ${
              activeTab === id ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {activeTab === "narrative" && (
          <NarrativeViewer narrative={documentData?.narrative || {}} visualizations={documentData?.visualizations} />
        )}

        {activeTab === "graph" && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-lg mb-4">Interactive Entity Network</h3>
            <p className="text-gray-500 text-sm mb-6">
              Drag to interact with the force-directed graph. Nodes represent entities, edges show relationships.
            </p>
            <ForceGraph
              nodes={documentData?.visualizations?.network_graph?.nodes || []}
              edges={documentData?.visualizations?.network_graph?.edges || []}
              width={800}
              height={500}
            />
          </div>
        )}

        {activeTab === "analysis" && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Summary */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-lg mb-4">Document Summary</h3>
                <p className="text-gray-700 leading-relaxed">
                  {documentData?.analysis?.summary || "Loading analysis..."}
                </p>
              </div>

              {/* Key Points */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-lg mb-4">Key Points</h3>
                <ul className="space-y-3">
                  {(documentData?.analysis?.key_points || []).map((point: string, idx: number) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-blue-600 font-bold flex-shrink-0">•</span>
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Entities */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold text-lg mb-4">Extracted Entities</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {(documentData?.entities || []).map((entity: any) => (
                    <div key={entity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{entity.name}</p>
                        <p className="text-xs text-gray-500">{entity.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-blue-600">{(entity.confidence * 100).toFixed(0)}%</p>
                        <p className="text-xs text-gray-400">{entity.mentions} mentions</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold mb-4">Statistics</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Entities</span>
                    <span className="font-bold text-lg">{documentData?.entities?.length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Relationships</span>
                    <span className="font-bold text-lg">{documentData?.relationships?.length || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Complexity</span>
                    <span className="font-bold text-lg">
                      {((documentData?.analysis?.complexity_score || 0) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Reading Time</span>
                    <span className="font-bold text-lg">{documentData?.analysis?.reading_time_minutes || 0} min</span>
                  </div>
                </div>
              </div>

              {/* Entity Distribution */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="font-semibold mb-4">Entity Types</h3>
                <div className="space-y-3">
                  {(documentData?.visualizations?.entity_distribution?.data || []).map((item: any) => (
                    <div key={item.type}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{item.type}</span>
                        <span className="font-medium">{item.count}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(item.count / 5) * 100}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "export" && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-lg mb-2">Export Document Analysis</h3>
            <p className="text-gray-500 mb-6">
              Download your document analysis in different formats for sharing or archival.
            </p>

            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  format: "json" as const,
                  label: "JSON",
                  description: "Complete data export with all entities and relationships",
                  icon: "{ }",
                },
                {
                  format: "markdown" as const,
                  label: "Markdown",
                  description: "Readable format for documentation and notes",
                  icon: "MD",
                },
                {
                  format: "html" as const,
                  label: "HTML",
                  description: "Styled web page ready to share or print",
                  icon: "</>",
                },
              ].map(({ format, label, description, icon }) => (
                <button
                  key={format}
                  onClick={() => handleExport(format)}
                  className="text-left p-6 bg-gray-50 hover:bg-gray-100 rounded-xl border-2 border-transparent hover:border-blue-500 transition-all group"
                >
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-mono font-bold mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {icon}
                  </div>
                  <div className="font-semibold text-gray-900 mb-1">{label}</div>
                  <p className="text-sm text-gray-500">{description}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
