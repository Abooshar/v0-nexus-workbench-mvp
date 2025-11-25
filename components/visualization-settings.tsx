"use client"

export function VisualizationSettings({
  showLabels,
  setShowLabels,
  enablePhysics,
  setEnablePhysics,
  colorBy,
  setColorBy,
  nodeSize,
  setNodeSize,
}: {
  showLabels: boolean
  setShowLabels: (value: boolean) => void
  enablePhysics: boolean
  setEnablePhysics: (value: boolean) => void
  colorBy: string
  setColorBy: (value: string) => void
  nodeSize: string
  setNodeSize: (value: string) => void
}) {
  return (
    <div className="nexus-card">
      <div className="flex items-center gap-2 mb-4">
        <span>⚙️</span>
        <h3 className="text-lg font-semibold text-gray-900">Visualization Settings</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="showLabels"
            checked={showLabels}
            onChange={(e) => setShowLabels(e.target.checked)}
            className="rounded border-gray-300 cursor-pointer"
          />
          <label htmlFor="showLabels" className="text-sm text-gray-700 cursor-pointer">
            Show Labels
          </label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="enablePhysics"
            checked={enablePhysics}
            onChange={(e) => setEnablePhysics(e.target.checked)}
            className="rounded border-gray-300 cursor-pointer"
          />
          <label htmlFor="enablePhysics" className="text-sm text-gray-700 cursor-pointer">
            Enable Physics
          </label>
        </div>

        <div>
          <label htmlFor="colorBy" className="block text-sm font-medium text-gray-700 mb-1">
            Color By
          </label>
          <select
            id="colorBy"
            value={colorBy}
            onChange={(e) => setColorBy(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-900"
          >
            <option value="entity-type">Entity Type</option>
            <option value="importance">Importance</option>
            <option value="confidence">Confidence</option>
          </select>
        </div>

        <div>
          <label htmlFor="nodeSize" className="block text-sm font-medium text-gray-700 mb-1">
            Node Size
          </label>
          <select
            id="nodeSize"
            value={nodeSize}
            onChange={(e) => setNodeSize(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white text-gray-900"
          >
            <option value="fixed">Fixed</option>
            <option value="importance">Importance</option>
            <option value="confidence">Confidence</option>
          </select>
        </div>
      </div>
    </div>
  )
}
