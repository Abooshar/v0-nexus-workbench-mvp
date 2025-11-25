"use client"

export function DocumentOverview({
  activeTab,
  setActiveTab,
}: { activeTab: string; setActiveTab: (tab: string) => void }) {
  return (
    <div className="nexus-card mb-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-900">Research Paper: Machine Learning Applications</h2>

      {/* Statistics Grid */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 p-4 rounded-lg text-center border border-blue-200">
          <div className="text-3xl font-bold text-blue-600">47</div>
          <div className="text-sm text-gray-600">Entities</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg text-center border border-purple-200">
          <div className="text-3xl font-bold text-purple-600">23</div>
          <div className="text-sm text-gray-600">Relationships</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg text-center border border-green-200">
          <div className="text-3xl font-bold text-green-600">8</div>
          <div className="text-sm text-gray-600">Visualizations</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg text-center border border-orange-200">
          <div className="text-3xl font-bold text-orange-600">6</div>
          <div className="text-sm text-gray-600">Narrative Sections</div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200">
        {[
          { id: "overview", icon: "👁️", label: "Overview" },
          { id: "visuals", icon: "📊", label: "Standard Visuals" },
          { id: "graph", icon: "🕸️", label: "Advanced Graph" },
          { id: "narrative", icon: "📖", label: "Narrative" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 px-4 py-3 rounded-md text-sm font-medium transition-all flex items-center justify-center gap-2 ${
              activeTab === tab.id
                ? tab.id === "graph"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md"
                  : "bg-white text-blue-700 shadow-sm border border-blue-200"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  )
}
