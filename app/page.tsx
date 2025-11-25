"use client"

import { useState } from "react"
import { UploadArea } from "@/components/upload-area"
import { DocumentsList } from "@/components/documents-list"
import { DocumentViewer } from "@/components/document-viewer"
import { AuthForms } from "@/components/auth-forms"
import { Navigation } from "@/components/navigation"

export default function Home() {
  const [currentView, setCurrentView] = useState<"auth" | "upload" | "documents" | "viewer">("auth")
  const [user, setUser] = useState<{ id: string; email: string } | null>(null)
  const [selectedDocument, setSelectedDocument] = useState<any>(null)
  const [documents, setDocuments] = useState<any[]>([])

  const handleAuthSuccess = (userData: any) => {
    setUser(userData)
    setCurrentView("upload")
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentView("auth")
    setDocuments([])
  }

  const handleDocumentUpload = (doc: any) => {
    setDocuments([...documents, doc])
  }

  const handleSelectDocument = (doc: any) => {
    setSelectedDocument(doc)
    setCurrentView("viewer")
  }

  return (
    <main className="nexus-gradient min-h-screen">
      {user && <Navigation user={user} onLogout={handleLogout} onViewChange={setCurrentView} />}

      <div className="container mx-auto px-4 py-8">
        {currentView === "auth" && <AuthForms onSuccess={handleAuthSuccess} />}

        {currentView === "upload" && user && (
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-balance mb-2">Upload Document</h1>
              <p className="text-muted-foreground text-lg">Upload a PDF to analyze with AI-powered understanding</p>
            </div>
            <UploadArea
              user={user}
              onUpload={handleDocumentUpload}
              onViewDocuments={() => setCurrentView("documents")}
            />
          </div>
        )}

        {currentView === "documents" && user && (
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-balance mb-2">Your Documents</h1>
              <p className="text-muted-foreground text-lg">View and analyze your processed documents</p>
            </div>
            <DocumentsList documents={documents} onSelectDocument={handleSelectDocument} />
          </div>
        )}

        {currentView === "viewer" && selectedDocument && (
          <div className="max-w-7xl mx-auto">
            <DocumentViewer document={selectedDocument} onBack={() => setCurrentView("documents")} />
          </div>
        )}
      </div>
    </main>
  )
}
