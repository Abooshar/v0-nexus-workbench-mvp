export function ProcessFlow() {
  const steps = [
    { name: "Upload", time: "2.0s", status: "completed" },
    { name: "Extract", time: "5.0s", status: "completed" },
    { name: "Entities", time: "8.0s", status: "completed" },
    { name: "Relations", time: "Running", status: "active" },
    { name: "Visualize", time: "4.0s", status: "pending" },
    { name: "Narrative", time: "10.0s", status: "pending" },
  ]

  const getStepIcon = (status: string) => {
    if (status === "completed") return "✓"
    if (status === "active") return "⟳"
    return "⏳"
  }

  const getStepClasses = (status: string) => {
    let classes = "process-step"
    if (status === "completed") classes += " completed"
    if (status === "active") classes += " active"
    return classes
  }

  return (
    <div className="nexus-card overflow-hidden">
      <div className="border-b border-gray-200 pb-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Document Processing Workflow</h3>
        <p className="text-sm text-gray-600 mt-1">Step-by-step visualization of document analysis pipeline</p>
      </div>

      <div className="process-flow">
        {steps.map((step, index) => (
          <div key={index}>
            <div className={getStepClasses(step.status)}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mx-auto mb-2 ${
                  step.status === "completed"
                    ? "bg-green-500"
                    : step.status === "active"
                      ? "bg-blue-500"
                      : "bg-gray-300"
                }`}
              >
                {getStepIcon(step.status)}
              </div>
              <div className="font-medium text-sm text-gray-900">{step.name}</div>
              <div
                className={`text-xs mt-1 ${step.status === "active" ? "text-blue-600 font-semibold" : "text-gray-600"}`}
              >
                {step.time}
              </div>
            </div>
            {index < steps.length - 1 && <div className="step-arrow" />}
          </div>
        ))}
      </div>
    </div>
  )
}
