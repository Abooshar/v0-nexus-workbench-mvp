"use client"

import { useState, useEffect, useCallback } from "react"
import { FileText, Upload, LayoutDashboard, Settings, LogOut, Menu, X, ChevronRight, Bell, Search } from "lucide-react"
import { UploadArea } from "./upload-area"
import { DocumentsList } from "./documents-list"
import { DocumentViewer } from "./document-viewer"
import { DashboardView } from "./dashboard-view"

type View = "dashboard" | "upload" | "documents" | "viewer"

interface AppShellProps {
  user: any
  onLogout: () => void
}

export function AppShell({ user, onLogout }: AppShellProps) {
  const [currentView, setCurrentView] = useState<View>("dashboard")
  const [documents, setDocuments] = useState<any[]>([])
  const [selectedDocument, setSelectedDocument] = useState<any>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [loading, setLoading] = useState(true)

  const fetchDocuments = useCallback(async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/documents/list", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      if (response.ok) {
        const data = await response.json()
        setDocuments(data.documents || [])
      }
    } catch (err) {
      console.error("Failed to fetch documents:", err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDocuments()
  }, [fetchDocuments])

  const handleUpload = (newDoc: any) => {
    setDocuments((prev) => [newDoc, ...prev])
  }

  const handleSelectDocument = (doc: any) => {
    setSelectedDocument(doc)
    setCurrentView("viewer")
  }

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "upload", label: "Upload", icon: Upload },
    { id: "documents", label: "Documents", icon: FileText },
  ]

  return (
    <div className="nexus-background min-h-screen flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                N
              </div>
              <div>
                <h1 className="font-bold text-gray-900">Nexus Workbench</h1>
                <p className="text-xs text-gray-500">Document Intelligence</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setCurrentView(id as View)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  currentView === id ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{label}</span>
                {currentView === id && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-medium">
                {user?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || "U"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">{user?.full_name || "User"}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
                <Settings className="w-4 h-4" />
                <span className="text-sm">Settings</span>
              </button>
              <button
                onClick={onLogout}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search documents..."
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{documents.length} Documents</p>
                <p className="text-xs text-gray-500">
                  {documents.filter((d) => d.status === "completed").length} Processed
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 overflow-auto">
          {currentView === "dashboard" && (
            <DashboardView
              documents={documents}
              onUpload={() => setCurrentView("upload")}
              onViewDocuments={() => setCurrentView("documents")}
              onSelectDocument={handleSelectDocument}
            />
          )}

          {currentView === "upload" && (
            <div className="max-w-2xl mx-auto">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Upload Document</h2>
                <p className="text-gray-600 mt-1">Upload a PDF document to analyze with AI-powered understanding</p>
              </div>
              <UploadArea onUpload={handleUpload} onViewDocuments={() => setCurrentView("documents")} />
            </div>
          )}

          {currentView === "documents" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Documents</h2>
                  <p className="text-gray-600 mt-1">
                    {documents.length} document{documents.length !== 1 ? "s" : ""} in your library
                  </p>
                </div>
                <button
                  onClick={() => setCurrentView("upload")}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  Upload New
                </button>
              </div>
              <DocumentsList
                documents={documents}
                onSelectDocument={handleSelectDocument}
                onDocumentsUpdated={fetchDocuments}
              />
            </div>
          )}

          {currentView === "viewer" && selectedDocument && (
            <DocumentViewer
              document={selectedDocument}
              onBack={() => {
                setSelectedDocument(null)
                setCurrentView("documents")
              }}
            />
          )}
        </div>
      </main>
    </div>
  )
}
