"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Upload, File, Loader2, CheckCircle, AlertCircle } from "lucide-react"

interface UploadAreaProps {
  onUpload: (doc: any) => void
  onViewDocuments: () => void
}

export function UploadArea({ onUpload, onViewDocuments }: UploadAreaProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [uploadedFile, setUploadedFile] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    setError(null)

    if (!file.type.includes("pdf")) {
      setError("Please upload a PDF file")
      return
    }

    if (file.size > 50 * 1024 * 1024) {
      setError("File size exceeds 50MB limit")
      return
    }

    setUploading(true)
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append("file", file)

      // Simulate progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + Math.random() * 30, 90))
      }, 500)

      const token = localStorage.getItem("token")
      const response = await fetch("/api/documents/upload", {
        method: "POST",
        body: formData,
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })

      clearInterval(progressInterval)
      setUploadProgress(100)

      if (!response.ok) {
        throw new Error("Upload failed")
      }

      const data = await response.json()
      const newDoc = {
        id: data.document_id,
        name: file.name,
        size: file.size,
        status: "processing",
        uploadedAt: new Date().toISOString(),
      }

      setUploadedFile(newDoc)
      onUpload(newDoc)

      // Auto redirect after delay
      setTimeout(() => {
        setUploading(false)
        onViewDocuments()
      }, 2000)
    } catch (err: any) {
      setError(err.message || "Upload failed")
      setUploading(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    if (files[0]) handleFile(files[0])
  }

  return (
    <div className="space-y-6">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`nexus-card border-2 border-dashed transition-all cursor-pointer ${
          isDragging ? "border-primary bg-primary/5" : "border-border hover:border-accent/50"
        }`}
      >
        <div className="p-12 text-center">
          <Upload className="w-12 h-12 text-primary mx-auto mb-4 opacity-80" />
          <h3 className="text-xl font-semibold mb-2">Upload PDF Document</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Drag and drop your PDF here or click to browse. Max file size: 50MB
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
          >
            Choose File
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
            className="hidden"
          />
        </div>
      </div>

      {error && (
        <div className="nexus-card border-destructive/30 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <p className="text-destructive">{error}</p>
          </div>
        </div>
      )}

      {uploading && (
        <div className="nexus-card">
          <div className="flex items-center gap-4">
            {uploadProgress === 100 ? (
              <CheckCircle className="w-8 h-8 text-primary flex-shrink-0" />
            ) : (
              <Loader2 className="w-8 h-8 text-primary flex-shrink-0 animate-spin" />
            )}
            <div className="flex-1">
              <p className="font-medium mb-2">{uploadedFile?.name}</p>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-full transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
              {Math.round(uploadProgress)}%
            </span>
          </div>
        </div>
      )}

      {uploadedFile && !uploading && (
        <div className="nexus-card border-primary/30">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 flex-1">
              <File className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-foreground">{uploadedFile.name}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • Queued for processing
                </p>
              </div>
            </div>
            <button
              onClick={onViewDocuments}
              className="px-4 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium flex-shrink-0"
            >
              View Documents
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
