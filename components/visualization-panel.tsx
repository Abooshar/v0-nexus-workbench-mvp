"use client"
import { BarChart3, Network, TrendingUp } from "lucide-react"

interface VisualizationPanelProps {
  visualization: any
}

export function VisualizationPanel({ visualization }: VisualizationPanelProps) {
  if (!visualization) {
    return (
      <div className="nexus-card p-8 text-center">
        <BarChart3 className="w-8 h-8 mx-auto mb-2 text-muted-foreground opacity-50" />
        <p className="text-muted-foreground">No visualization available</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Network Graph */}
      {visualization.network_graph && (
        <div className="nexus-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Network className="w-4 h-4" />
            Entity Network
          </h3>
          <div className="p-8 bg-muted rounded-lg border border-border min-h-96 flex items-center justify-center">
            <div className="text-center">
              <Network className="w-12 h-12 mx-auto mb-2 text-muted-foreground opacity-50" />
              <p className="text-sm text-muted-foreground">
                {visualization.network_graph.nodes?.length || 0} entities connected
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Entity Distribution */}
      {visualization.entity_distribution && (
        <div className="nexus-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            {visualization.entity_distribution.title}
          </h3>
          <div className="space-y-3">
            {visualization.entity_distribution.data?.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-sm font-medium">{item.type}</span>
                <div className="flex-1 mx-3 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${Math.min(100, (item.count / 10) * 100)}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-muted-foreground">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Relationships */}
      {visualization.relationship_matrix && (
        <div className="nexus-card">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            {visualization.relationship_matrix.title}
          </h3>
          <div className="space-y-3">
            {visualization.relationship_matrix.data?.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">{item.relationship}</span>
                <span className="text-sm font-bold text-primary">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
