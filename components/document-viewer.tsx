"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Download, Share2, Loader2, AlertCircle } from "lucide-react"
import { NarrativeViewer } from "./narrative-viewer"
import { VisualizationPanel } from "./visualization-panel"

interface DocumentViewerProps {
  document: any
  onBack: () => void
}

export function DocumentViewer({ document, onBack }: DocumentViewerProps) {
  const [activeTab, setActiveTab] = useState<"narrative" | "analysis" | "export">("narrative")
  const [loading, setLoading] = useState(true)
  const [documentData, setDocumentData] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        setLoading(true)
        const token = localStorage.getItem("token")
        const response = await fetch(`/api/documents/${document.id}`, {
          headers: { Authorization: `Bearer ${token}` },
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
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Export failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `export.${format}`
      a.click()
    } catch (err: any) {
      alert("Export failed: " + err.message)
    }
  }

  const handleShare = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${document.id}/share`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Share failed")

      const data = await response.json()
      const shareUrl = `${window.location.origin}/share/${data.share_token}`

      navigator.clipboard.writeText(shareUrl)
      alert("Share link copied to clipboard!")
    } catch (err: any) {
      alert("Share failed: " + err.message)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Loading document analysis...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="nexus-card border-destructive/30 p-6">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-1" />
          <div>
            <p className="font-semibold text-destructive">Error loading document</p>
            <p className="text-sm text-muted-foreground mt-1">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-balance">{document.name}</h1>
            <p className="text-muted-foreground mt-1">Status: {document.status}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={handleShare} className="p-2 hover:bg-muted rounded-lg transition-colors" title="Share">
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleExport("json")}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title="Download"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border overflow-x-auto">
        {[
          { id: "narrative", label: "Narrative" },
          { id: "analysis", label: "Analysis" },
          { id: "export", label: "Export" },
        ].map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === id
                ? "text-primary border-primary"
                : "text-muted-foreground border-transparent hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {activeTab === "narrative" && (
          <NarrativeViewer narrative={documentData?.narrative || {}} visualizations={documentData?.visualizations} />
        )}

        {activeTab === "analysis" && (
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-6">
              {/* Document Summary */}
              <div className="nexus-card">
                <h3 className="font-semibold mb-4">Document Summary</h3>
                <p className="text-foreground leading-relaxed">
                  {documentData?.analysis?.summary || "Loading analysis..."}
                </p>
              </div>

              {/* Key Points */}
              <div className="nexus-card">
                <h3 className="font-semibold mb-4">Key Points</h3>
                <ul className="space-y-3">
                  {(documentData?.analysis?.key_points || []).map((point: string, idx: number) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-primary font-bold flex-shrink-0">•</span>
                      <span className="text-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <VisualizationPanel visualization={documentData?.visualizations} />
          </div>
        )}

        {activeTab === "export" && (
          <div className="nexus-card space-y-4">
            <h3 className="font-semibold text-lg">Export Document Analysis</h3>
            <p className="text-muted-foreground">
              Download your document analysis in different formats for sharing or archival.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {[
                { format: "json" as const, label: "JSON", description: "Complete data export" },
                { format: "markdown" as const, label: "Markdown", description: "Readable format" },
                { format: "html" as const, label: "HTML", description: "Web-ready format" },
              ].map(({ format, label, description }) => (
                <button
                  key={format}
                  onClick={() => handleExport(format)}
                  className="nexus-card text-center p-6 hover:border-primary transition-colors cursor-pointer"
                >
                  <div className="font-semibold text-lg mb-2">{label}</div>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
