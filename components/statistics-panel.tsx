export function StatisticsPanel() {
  const stats = [
    { label: "Entities", value: "47" },
    { label: "Relationships", value: "23" },
    { label: "Entity Types", value: "8" },
    { label: "Confidence Avg", value: "87%" },
  ]

  return (
    <div className="nexus-card">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">Graph Statistics</h4>
      <div className="space-y-3">
        {stats.map((stat, index) => (
          <div key={index} className="flex justify-between">
            <span className="text-gray-600">{stat.label}:</span>
            <span className="font-semibold text-gray-900">{stat.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
