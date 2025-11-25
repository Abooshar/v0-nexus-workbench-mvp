"use client"

import { FileText, Upload, Clock, CheckCircle, ArrowRight, Zap, BarChart3, Network } from "lucide-react"

interface DashboardViewProps {
  documents: any[]
  onUpload: () => void
  onViewDocuments: () => void
  onSelectDocument: (doc: any) => void
}

export function DashboardView({ documents, onUpload, onViewDocuments, onSelectDocument }: DashboardViewProps) {
  const completedDocs = documents.filter((d) => d.status === "completed")
  const processingDocs = documents.filter((d) => d.status === "processing")
  const recentDocs = documents.slice(0, 5)

  const stats = [
    {
      label: "Total Documents",
      value: documents.length,
      icon: FileText,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      label: "Processed",
      value: completedDocs.length,
      icon: CheckCircle,
      color: "bg-green-500",
      bgColor: "bg-green-50",
    },
    {
      label: "Processing",
      value: processingDocs.length,
      icon: Clock,
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50",
    },
    {
      label: "Entities Extracted",
      value: completedDocs.length * 47, // Mock calculation
      icon: Network,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome to Nexus Workbench</h1>
            <p className="text-blue-100 max-w-xl">
              AI-powered document intelligence platform. Upload PDFs to extract entities, discover relationships, and
              generate interactive narratives.
            </p>
          </div>
          <button
            onClick={onUpload}
            className="flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-colors whitespace-nowrap"
          >
            <Upload className="w-5 h-5" />
            Upload Document
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bgColor }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{label}</p>
                <p className="text-3xl font-bold text-gray-900">{value}</p>
              </div>
              <div className={`p-3 rounded-xl ${bgColor}`}>
                <Icon className={`w-6 h-6 ${color.replace("bg-", "text-")}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Documents */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h3 className="font-semibold text-gray-900">Recent Documents</h3>
            <button
              onClick={onViewDocuments}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {recentDocs.length === 0 ? (
              <div className="p-12 text-center">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No documents yet</p>
                <button onClick={onUpload} className="text-blue-600 hover:text-blue-700 font-medium">
                  Upload your first document
                </button>
              </div>
            ) : (
              recentDocs.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => onSelectDocument(doc)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <FileText className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{doc.name}</p>
                    <p className="text-sm text-gray-500">{new Date(doc.uploadedAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {doc.status === "completed" ? (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                        Completed
                      </span>
                    ) : doc.status === "processing" ? (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                        Processing
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">Error</span>
                    )}
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions & Features */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button
                onClick={onUpload}
                className="w-full flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <Upload className="w-5 h-5" />
                <span className="font-medium">Upload New Document</span>
              </button>
              <button
                onClick={onViewDocuments}
                className="w-full flex items-center gap-3 p-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FileText className="w-5 h-5" />
                <span className="font-medium">Browse Documents</span>
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Platform Features</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-purple-50 rounded-lg">
                  <Network className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Entity Extraction</p>
                  <p className="text-sm text-gray-500">
                    AI-powered identification of people, organizations, and concepts
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-50 rounded-lg">
                  <BarChart3 className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Interactive Visualizations</p>
                  <p className="text-sm text-gray-500">Force-directed graphs and relationship maps</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-orange-50 rounded-lg">
                  <Zap className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Scrollytelling Narratives</p>
                  <p className="text-sm text-gray-500">Engaging stories generated from your documents</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
