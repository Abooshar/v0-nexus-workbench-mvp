"""Visualization generation from document entities and relationships"""
from typing import Dict, List, Any
import json

class VisualizationGenerator:
    """Generate interactive visualizations from document data"""
    
    def __init__(self):
        self.max_entities = 50
        self.max_relationships = 100
    
    def generate_from_entities_and_relationships(
        self,
        entities: List[Dict[str, Any]],
        relationships: List[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """
        Generate visualization data from entities and relationships
        
        Args:
            entities: List of extracted entities
            relationships: List of entity relationships
            
        Returns:
            Visualization spec for D3/Recharts rendering
        """
        if relationships is None:
            relationships = []
        
        return {
            'network_graph': self._create_network_graph(entities, relationships),
            'entity_distribution': self._create_entity_distribution(entities),
            'relationship_matrix': self._create_relationship_matrix(entities, relationships),
            'timeline': self._create_timeline(entities),
        }
    
    def _create_network_graph(
        self,
        entities: List[Dict[str, Any]],
        relationships: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """Create network graph visualization data"""
        # Limit entities for performance
        top_entities = entities[:self.max_entities]
        entity_dict = {e['value']: e for e in top_entities}
        
        nodes = [
            {
                'id': e['value'],
                'label': e['value'],
                'type': e.get('type', 'unknown'),
                'confidence': e.get('confidence', 80),
                'size': min(50, 20 + e.get('confidence', 80) / 2)
            }
            for e in top_entities
        ]
        
        # Filter relationships to only include entities in our list
        valid_relationships = [
            r for r in relationships
            if r.get('entity1') in entity_dict and r.get('entity2') in entity_dict
        ][:self.max_relationships]
        
        links = [
            {
                'source': r['entity1'],
                'target': r['entity2'],
                'relationship': r.get('relationship', 'related'),
                'strength': 1.0
            }
            for r in valid_relationships
        ]
        
        return {
            'type': 'network',
            'nodes': nodes,
            'links': links,
            'forces': {
                'charge': -300,
                'distance': 100,
                'iterations': 50
            }
        }
    
    def _create_entity_distribution(self, entities: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Create entity type distribution chart"""
        distribution = {}
        
        for entity in entities:
            entity_type = entity.get('type', 'unknown')
            distribution[entity_type] = distribution.get(entity_type, 0) + 1
        
        return {
            'type': 'bar_chart',
            'data': [
                {'type': key, 'count': value}
                for key, value in sorted(distribution.items(), key=lambda x: x[1], reverse=True)
            ],
            'title': 'Entity Distribution by Type'
        }
    
    def _create_relationship_matrix(
        self,
        entities: List[Dict[str, Any]],
        relationships: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """Create relationship type matrix"""
        matrix = {}
        
        for rel in relationships:
            rel_type = rel.get('relationship', 'related')
            matrix[rel_type] = matrix.get(rel_type, 0) + 1
        
        return {
            'type': 'matrix',
            'data': [
                {'relationship': key, 'count': value}
                for key, value in sorted(matrix.items(), key=lambda x: x[1], reverse=True)
            ],
            'title': 'Relationship Types'
        }
    
    def _create_timeline(self, entities: List[Dict[str, Any]]) -> Dict[str, Any]:
        """Create entity mention timeline"""
        # Group entities by approximate position (document flow)
        timeline_data = []
        
        for i, entity in enumerate(entities[:20]):  # Top 20 entities
            timeline_data.append({
                'entity': entity['value'],
                'type': entity.get('type', 'unknown'),
                'confidence': entity.get('confidence', 80),
                'position': i
            })
        
        return {
            'type': 'timeline',
            'data': timeline_data,
            'title': 'Key Entities by Document Position'
        }
