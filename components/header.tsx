export function Header() {
  return (
    <header className="nexus-header p-6 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
            N
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Nexus Workbench</h1>
            <p className="text-gray-600 text-sm">Advanced Document Intelligence Platform</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="nexus-button-secondary flex items-center gap-2">
            <span>📤</span>
            Export
          </button>
          <button className="nexus-button-primary flex items-center gap-2">
            <span>🔗</span>
            Share
          </button>
        </div>
      </div>
    </header>
  )
}
