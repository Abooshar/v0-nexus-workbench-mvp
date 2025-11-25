"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { FileText, Clock, CheckCircle, AlertCircle, Loader2, Trash2 } from "lucide-react"

interface DocumentsListProps {
  documents: any[]
  onSelectDocument: (doc: any) => void
  onDocumentsUpdated: () => void
}

export function DocumentsList({ documents, onSelectDocument, onDocumentsUpdated }: DocumentsListProps) {
  const [loading, setLoading] = useState(false)
  const [localDocs, setLocalDocs] = useState(documents)

  useEffect(() => {
    setLocalDocs(documents)
  }, [documents])

  const handleDelete = async (docId: string, e: React.MouseEvent) => {
    e.stopPropagation()

    if (!confirm("Are you sure you want to delete this document?")) return

    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${docId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })

      if (!response.ok) throw new Error("Delete failed")

      setLocalDocs(localDocs.filter((d) => d.id !== docId))
      onDocumentsUpdated()
    } catch (err: any) {
      alert("Delete failed: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-primary" />
      case "processing":
        return <Loader2 className="w-4 h-4 text-accent animate-spin" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-destructive" />
      default:
        return <Clock className="w-4 h-4 text-muted-foreground" />
    }
  }

  if (localDocs.length === 0) {
    return (
      <div className="nexus-card text-center py-12">
        <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-muted-foreground">No documents uploaded yet</p>
        <p className="text-sm text-muted-foreground mt-2">Upload your first PDF to get started</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4">
      {localDocs.map((doc) => (
        <div key={doc.id} onClick={() => onSelectDocument(doc)} className="nexus-card cursor-pointer group">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 flex-1 min-w-0">
              <FileText className="w-10 h-10 text-accent flex-shrink-0 mt-1" />
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                  {doc.name}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap">
                  <span>{(doc.size / 1024 / 1024).toFixed(2)} MB</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    {getStatusIcon(doc.status)}
                    <span className="capitalize">{doc.status}</span>
                  </div>
                  <span>•</span>
                  <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button
                onClick={(e) => handleDelete(doc.id, e)}
                className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                disabled={loading}
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg opacity-100 group-hover:opacity-100 transition-opacity text-sm font-medium flex-shrink-0">
                View
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
