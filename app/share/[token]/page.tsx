"use client"

import { useEffect, useState } from "react"
import { Loader2, AlertCircle } from "lucide-react"

export default function SharePage({ params }: { params: { token: string } }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [document, setDocument] = useState<any>(null)

  useEffect(() => {
    const verifyShare = async () => {
      try {
        const response = await fetch(`/api/share/${params.token}`)

        if (!response.ok) {
          throw new Error("Invalid or expired share link")
        }

        const data = await response.json()
        setDocument(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    verifyShare()
  }, [params.token])

  if (loading) {
    return (
      <div className="nexus-gradient min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-muted-foreground">Loading shared document...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="nexus-gradient min-h-screen flex items-center justify-center p-4">
        <div className="nexus-card border-destructive/30 max-w-md w-full">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-destructive">Share Link Invalid</p>
              <p className="text-sm text-muted-foreground mt-2">{error}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="nexus-gradient min-h-screen p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="nexus-card mb-8">
          <h1 className="text-3xl font-bold mb-2">Shared Document</h1>
          <p className="text-muted-foreground">This document was shared with you using Nexus Workbench</p>
        </div>

        <div className="nexus-card p-8">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">
              Document ID: <span className="font-mono text-primary">{document?.document_id}</span>
            </p>
            <p className="text-muted-foreground">Shared analysis is loading...</p>
          </div>
        </div>
      </div>
    </div>
  )
}
