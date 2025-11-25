"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface Node {
  id: string
  label: string
  type: string
  x?: number
  y?: number
  vx?: number
  vy?: number
}

interface Edge {
  source: string
  target: string
  label: string
}

interface ForceGraphProps {
  nodes: Node[]
  edges: Edge[]
  width?: number
  height?: number
}

const typeColors: Record<string, string> = {
  Person: "#3B82F6",
  Organization: "#10B981",
  Location: "#F59E0B",
  Concept: "#8B5CF6",
  default: "#6B7280",
}

export function ForceGraph({ nodes, edges, width = 600, height = 400 }: ForceGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [simulationNodes, setSimulationNodes] = useState<Node[]>([])
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    // Initialize node positions
    const initializedNodes = nodes.map((node, i) => ({
      ...node,
      x: width / 2 + (Math.random() - 0.5) * 200,
      y: height / 2 + (Math.random() - 0.5) * 200,
      vx: 0,
      vy: 0,
    }))
    setSimulationNodes(initializedNodes)
  }, [nodes, width, height])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || simulationNodes.length === 0) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const simulate = () => {
      // Simple force simulation
      const centerX = width / 2
      const centerY = height / 2

      simulationNodes.forEach((node) => {
        // Center gravity
        node.vx = (node.vx || 0) + (centerX - (node.x || 0)) * 0.001
        node.vy = (node.vy || 0) + (centerY - (node.y || 0)) * 0.001

        // Repulsion between nodes
        simulationNodes.forEach((other) => {
          if (node.id !== other.id) {
            const dx = (node.x || 0) - (other.x || 0)
            const dy = (node.y || 0) - (other.y || 0)
            const dist = Math.sqrt(dx * dx + dy * dy) || 1
            const force = 500 / (dist * dist)
            node.vx = (node.vx || 0) + (dx / dist) * force
            node.vy = (node.vy || 0) + (dy / dist) * force
          }
        })
      })

      // Attraction along edges
      edges.forEach((edge) => {
        const source = simulationNodes.find((n) => n.id === edge.source)
        const target = simulationNodes.find((n) => n.id === edge.target)
        if (source && target) {
          const dx = (target.x || 0) - (source.x || 0)
          const dy = (target.y || 0) - (source.y || 0)
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          const force = (dist - 100) * 0.01
          source.vx = (source.vx || 0) + (dx / dist) * force
          source.vy = (source.vy || 0) + (dy / dist) * force
          target.vx = (target.vx || 0) - (dx / dist) * force
          target.vy = (target.vy || 0) - (dy / dist) * force
        }
      })

      // Apply velocities with damping
      simulationNodes.forEach((node) => {
        node.vx = (node.vx || 0) * 0.9
        node.vy = (node.vy || 0) * 0.9
        node.x = Math.max(30, Math.min(width - 30, (node.x || 0) + (node.vx || 0)))
        node.y = Math.max(30, Math.min(height - 30, (node.y || 0) + (node.vy || 0)))
      })

      // Draw
      ctx.clearRect(0, 0, width, height)

      // Draw edges
      ctx.strokeStyle = "#d1d5db"
      ctx.lineWidth = 1.5
      edges.forEach((edge) => {
        const source = simulationNodes.find((n) => n.id === edge.source)
        const target = simulationNodes.find((n) => n.id === edge.target)
        if (source && target) {
          ctx.beginPath()
          ctx.moveTo(source.x || 0, source.y || 0)
          ctx.lineTo(target.x || 0, target.y || 0)
          ctx.stroke()
        }
      })

      // Draw nodes
      simulationNodes.forEach((node) => {
        const color = typeColors[node.type] || typeColors.default
        const isHovered = hoveredNode?.id === node.id
        const radius = isHovered ? 14 : 10

        // Node circle
        ctx.beginPath()
        ctx.arc(node.x || 0, node.y || 0, radius, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.fill()
        ctx.strokeStyle = "#fff"
        ctx.lineWidth = 2
        ctx.stroke()

        // Label
        ctx.font = isHovered ? "bold 11px sans-serif" : "10px sans-serif"
        ctx.fillStyle = "#374151"
        ctx.textAlign = "center"
        ctx.fillText(node.label, node.x || 0, (node.y || 0) + radius + 14)
      })

      animationRef.current = requestAnimationFrame(simulate)
    }

    simulate()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [simulationNodes, edges, width, height, hoveredNode])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect()
    if (!rect) return

    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const hovered = simulationNodes.find((node) => {
      const dx = (node.x || 0) - x
      const dy = (node.y || 0) - y
      return Math.sqrt(dx * dx + dy * dy) < 15
    })

    setHoveredNode(hovered || null)
  }

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredNode(null)}
        className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg cursor-crosshair"
      />

      {/* Legend */}
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur p-3 rounded-lg shadow-sm border border-gray-200">
        <div className="text-xs font-semibold mb-2 text-gray-700">Entity Types</div>
        <div className="space-y-1.5">
          {Object.entries(typeColors)
            .filter(([k]) => k !== "default")
            .map(([type, color]) => (
              <div key={type} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-xs text-gray-600">{type}</span>
              </div>
            ))}
        </div>
      </div>

      {/* Tooltip */}
      {hoveredNode && (
        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur p-3 rounded-lg shadow-sm border border-gray-200">
          <div className="font-semibold text-sm">{hoveredNode.label}</div>
          <div className="text-xs text-gray-500">{hoveredNode.type}</div>
        </div>
      )}
    </div>
  )
}
