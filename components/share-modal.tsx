"use client"

import { useState } from "react"
import { Copy, Check, Link2, Clock } from "lucide-react"

interface ShareModalProps {
  documentId: string
  onClose: () => void
}

export function ShareModal({ documentId, onClose }: ShareModalProps) {
  const [shareLink, setShareLink] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [expiresIn, setExpiresIn] = useState(7)

  const handleGenerateLink = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/documents/${documentId}/share`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ expires_days: expiresIn }),
      })

      if (!response.ok) throw new Error("Failed to generate share link")

      const data = await response.json()
      const fullUrl = `${window.location.origin}/share/${data.share_token}`
      setShareLink(fullUrl)
    } catch (err: any) {
      alert("Error: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    if (shareLink) {
      navigator.clipboard.writeText(shareLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="nexus-card max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Link2 className="w-5 h-5" />
          Share Document
        </h2>

        {!shareLink ? (
          <div className="space-y-6">
            <p className="text-muted-foreground">Create a shareable link to let others view your document analysis.</p>

            <div>
              <label className="block text-sm font-medium mb-2">Link expires in</label>
              <div className="flex items-center gap-2">
                <select
                  value={expiresIn}
                  onChange={(e) => setExpiresIn(Number(e.target.value))}
                  className="nexus-input flex-1"
                >
                  <option value={1}>1 day</option>
                  <option value={7}>7 days</option>
                  <option value={30}>30 days</option>
                </select>
                <Clock className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleGenerateLink}
                disabled={loading}
                className="flex-1 py-2 px-4 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 font-medium"
              >
                {loading ? "Generating..." : "Generate Link"}
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
              <p className="text-sm font-mono text-primary break-all">{shareLink}</p>
            </div>

            <button
              onClick={handleCopy}
              className="w-full py-2 px-4 bg-accent text-accent-foreground rounded-lg hover:opacity-90 font-medium flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Link
                </>
              )}
            </button>

            <p className="text-xs text-muted-foreground text-center">
              Link expires in {expiresIn} day{expiresIn !== 1 ? "s" : ""}
            </p>

            <button
              onClick={onClose}
              className="w-full px-4 py-2 bg-muted text-foreground rounded-lg hover:bg-muted/80"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
