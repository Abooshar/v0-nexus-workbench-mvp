export function ExportOptions() {
  const formats = [
    { icon: "📄", name: "PDF Report" },
    { icon: "🌐", name: "HTML" },
    { icon: "📝", name: "Markdown" },
    { icon: "🖼️", name: "PNG" },
    { icon: "🎨", name: "SVG" },
    { icon: "📊", name: "JSON Data" },
  ]

  return (
    <div className="nexus-card">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h4>
      <div className="grid grid-cols-2 gap-3">
        {formats.map((format, index) => (
          <div key={index} className="export-button">
            <div className="text-center">
              <div className="text-2xl mb-2">{format.icon}</div>
              <div className="text-xs font-medium text-gray-700">{format.name}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
