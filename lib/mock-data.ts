// Mock data for demo purposes when backend is not available

export const mockEntities = [
  { id: "e1", name: "Dr. Sarah Chen", type: "Person", confidence: 0.95, mentions: 12 },
  { id: "e2", name: "Nexus AI Labs", type: "Organization", confidence: 0.92, mentions: 8 },
  { id: "e3", name: "Machine Learning", type: "Concept", confidence: 0.88, mentions: 15 },
  { id: "e4", name: "San Francisco", type: "Location", confidence: 0.97, mentions: 5 },
  { id: "e5", name: "Neural Networks", type: "Concept", confidence: 0.91, mentions: 9 },
  { id: "e6", name: "Prof. James Liu", type: "Person", confidence: 0.89, mentions: 6 },
  { id: "e7", name: "Stanford University", type: "Organization", confidence: 0.94, mentions: 4 },
  { id: "e8", name: "Natural Language Processing", type: "Concept", confidence: 0.87, mentions: 11 },
]

export const mockRelationships = [
  { source: "e1", target: "e2", type: "works_at", strength: 0.9 },
  { source: "e1", target: "e3", type: "researches", strength: 0.85 },
  { source: "e2", target: "e4", type: "located_in", strength: 0.95 },
  { source: "e6", target: "e7", type: "affiliated_with", strength: 0.92 },
  { source: "e3", target: "e5", type: "related_to", strength: 0.88 },
  { source: "e5", target: "e8", type: "related_to", strength: 0.82 },
  { source: "e1", target: "e6", type: "collaborates_with", strength: 0.75 },
]

export const mockNarrative = {
  status: "success",
  title: "AI Research Landscape Analysis",
  description: "An exploration of key entities and relationships discovered in the document",
  steps: [
    {
      id: 1,
      type: "introduction",
      title: "Document Overview",
      content:
        "This document explores cutting-edge developments in artificial intelligence research, featuring contributions from leading researchers and institutions. The analysis reveals a complex network of collaborations and conceptual relationships.",
      visualization: "overview",
    },
    {
      id: 2,
      type: "entities",
      title: "Key People & Organizations",
      content:
        "Dr. Sarah Chen from Nexus AI Labs emerges as a central figure, with strong connections to Prof. James Liu at Stanford University. These researchers are driving innovation in neural network architectures and natural language processing.",
      visualization: "network_graph",
      highlighted_entities: ["e1", "e2", "e6", "e7"],
    },
    {
      id: 3,
      type: "relationships",
      title: "Research Collaborations",
      content:
        "The document reveals significant collaboration patterns between academic institutions and industry labs. Nexus AI Labs, headquartered in San Francisco, serves as a bridge between theoretical research and practical applications.",
      visualization: "relationship_matrix",
      highlighted_entities: ["e2", "e4", "e7"],
    },
    {
      id: 4,
      type: "distribution",
      title: "Concept Analysis",
      content:
        "Machine Learning and Neural Networks are the most frequently referenced concepts, appearing 15 and 9 times respectively. Natural Language Processing follows closely, indicating a focus on language-based AI applications.",
      visualization: "entity_distribution",
      highlighted_entities: ["e3", "e5", "e8"],
    },
    {
      id: 5,
      type: "conclusion",
      title: "Key Insights",
      content:
        "This analysis reveals a highly interconnected research ecosystem where academic excellence meets industry innovation. The concentration of activity in San Francisco highlights the region's continued dominance in AI research.",
      visualization: "summary",
    },
  ],
  metadata: {
    entity_count: 8,
    relationship_count: 7,
    step_count: 5,
    generated_at: new Date().toISOString(),
  },
}

export const mockVisualization = {
  network_graph: {
    nodes: mockEntities.map((e) => ({
      id: e.id,
      label: e.name,
      type: e.type,
      size: e.mentions * 3,
    })),
    edges: mockRelationships.map((r) => ({
      source: r.source,
      target: r.target,
      label: r.type,
      weight: r.strength,
    })),
  },
  entity_distribution: {
    title: "Entity Type Distribution",
    data: [
      { type: "Concept", count: 3, color: "#8B5CF6" },
      { type: "Person", count: 2, color: "#3B82F6" },
      { type: "Organization", count: 2, color: "#10B981" },
      { type: "Location", count: 1, color: "#F59E0B" },
    ],
  },
  relationship_matrix: {
    title: "Relationship Types",
    data: [
      { relationship: "related_to", count: 2 },
      { relationship: "researches", count: 1 },
      { relationship: "works_at", count: 1 },
      { relationship: "located_in", count: 1 },
      { relationship: "affiliated_with", count: 1 },
      { relationship: "collaborates_with", count: 1 },
    ],
  },
}

export const mockAnalysis = {
  summary:
    "This document presents a comprehensive analysis of current trends in artificial intelligence research, focusing on machine learning methodologies and their applications in natural language processing. Key researchers from both academia and industry are driving innovation through collaborative efforts.",
  key_points: [
    "Dr. Sarah Chen and Nexus AI Labs are pioneering new approaches to neural network architecture",
    "Stanford University continues to be a major hub for AI research and talent development",
    "San Francisco remains the geographic center of AI innovation and startup activity",
    "Natural Language Processing is emerging as a critical application area for machine learning",
    "Cross-institutional collaboration is accelerating the pace of research breakthroughs",
  ],
  sentiment: "positive",
  complexity_score: 0.72,
  reading_time_minutes: 8,
}

// Helper to generate mock document data
export function generateMockDocumentData(docId: string, docName: string) {
  return {
    id: docId,
    name: docName,
    status: "completed",
    entities: mockEntities,
    relationships: mockRelationships,
    narrative: mockNarrative,
    visualizations: mockVisualization,
    analysis: mockAnalysis,
    metadata: {
      pages: 12,
      word_count: 4500,
      processed_at: new Date().toISOString(),
    },
  }
}
