"use client"

import { useState } from "react"
import { FileJson, FileText, Code } from "lucide-react"

interface ExportMenuProps {
  documentId: string
}

export function ExportMenu({ documentId }: ExportMenuProps) {
  const [exporting, setExporting] = useState<string | null>(null)

  const formats = [
    { id: "json", label: "JSON", icon: FileJson, description: "Complete data" },
    { id: "markdown", label: "Markdown", icon: FileText, description: "Readable format" },
    { id: "html", label: "HTML", icon: Code, description: "Web-ready" },
  ]

  const handleExport = async (format: string) => {
    try {
      setExporting(format)
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${documentId}/export?format=${format}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Export failed")

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `nexus-export-${Date.now()}.${format}`
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (err: any) {
      alert("Export failed: " + err.message)
    } finally {
      setExporting(null)
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
      {formats.map(({ id, label, icon: Icon, description }) => (
        <button
          key={id}
          onClick={() => handleExport(id)}
          disabled={exporting === id}
          className="nexus-card p-4 text-center hover:border-primary transition-colors disabled:opacity-50"
        >
          <Icon className="w-6 h-6 mx-auto mb-2 text-accent" />
          <div className="font-medium mb-1">{label}</div>
          <div className="text-xs text-muted-foreground">{description}</div>
          {exporting === id && <div className="text-xs text-primary mt-2">Downloading...</div>}
        </button>
      ))}
    </div>
  )
}
