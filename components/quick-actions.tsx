export function QuickActions() {
  return (
    <div className="nexus-card">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h4>
      <div className="space-y-3">
        <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          🔄 Regenerate Visualizations
        </button>
        <button className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium">
          ✨ Create New Narrative
        </button>
        <button className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium">
          🔗 Generate Share Link
        </button>
      </div>
    </div>
  )
}
