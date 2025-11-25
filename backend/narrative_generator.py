"""Generate scrollytelling narratives from document analysis"""
from anthropic import Anthropic
from typing import Dict, List, Any
import json

class NarrativeGenerator:
    """Generate interactive narratives from document understanding"""
    
    def __init__(self, api_key: str):
        self.client = Anthropic(api_key=api_key)
        self.model = "claude-3-5-sonnet-20241022"
    
    def generate_complete_narrative(
        self,
        content: str,
        entities: Dict[str, Any],
        insights: Dict[str, Any],
        visualizations: List[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """
        Generate a complete interactive narrative
        
        Args:
            content: Full document text
            entities: Extracted entities and relationships
            insights: AI insights about the document
            visualizations: Generated visualizations
            
        Returns:
            Narrative structure with scrollytelling steps
        """
        try:
            # Generate narrative structure
            narrative_response = self._create_narrative_structure(
                content[:5000],
                entities,
                insights
            )
            
            # Generate individual narrative steps
            steps = self._generate_narrative_steps(
                content[:5000],
                entities,
                narrative_response
            )
            
            return {
                'status': 'success',
                'title': narrative_response.get('title', 'Document Analysis'),
                'description': narrative_response.get('description', ''),
                'steps': steps,
                'metadata': {
                    'entity_count': len(entities.get('entities', [])),
                    'relationship_count': len(entities.get('relationships', [])),
                    'step_count': len(steps)
                }
            }
        except Exception as e:
            return {
                'status': 'error',
                'error': str(e)
            }
    
    def _create_narrative_structure(
        self,
        content: str,
        entities: Dict[str, Any],
        insights: Dict[str, Any]
    ) -> Dict[str, Any]:
        """Create overall narrative structure using Claude"""
        message = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"""Create a narrative structure for this document analysis. Return JSON with:
- title: engaging headline
- description: 1-2 sentence overview
- narrative_arc: how the story should unfold (list of phases)

Key entities: {', '.join([e.get('value') for e in entities.get('entities', [])[:5]])}
Main insights: {', '.join(insights.get('key_points', [])[:3])}

Document excerpt:
{content[:2000]}

Return only valid JSON."""
                }
            ]
        )
        
        try:
            return json.loads(message.content[0].text)
        except:
            return {
                'title': 'Document Analysis',
                'description': 'Interactive analysis of the document',
                'narrative_arc': ['Overview', 'Details', 'Insights']
            }
    
    def _generate_narrative_steps(
        self,
        content: str,
        entities: Dict[str, Any],
        structure: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """Generate individual narrative steps"""
        steps = []
        
        # Step 1: Opening
        steps.append({
            'id': 1,
            'title': 'Opening',
            'content': 'This document contains key insights about important topics.',
            'type': 'text',
            'visualization': None,
            'emphasis': ['overview']
        })
        
        # Step 2: Key Entities
        top_entities = entities.get('entities', [])[:5]
        entity_names = ', '.join([e.get('value') for e in top_entities])
        
        steps.append({
            'id': 2,
            'title': 'Key Players',
            'content': f'The main entities identified are: {entity_names}',
            'type': 'entities',
            'visualization': 'network_graph',
            'emphasis': [e['value'] for e in top_entities]
        })
        
        # Step 3: Relationships
        relationships = entities.get('relationships', [])
        if relationships:
            steps.append({
                'id': 3,
                'title': 'Connections',
                'content': f'These entities are connected through {len(relationships)} relationships.',
                'type': 'relationships',
                'visualization': 'relationship_matrix',
                'emphasis': []
            })
        
        # Step 4: Distribution
        steps.append({
            'id': 4,
            'title': 'Entity Distribution',
            'content': 'Here\'s how the different entity types are distributed throughout the document.',
            'type': 'distribution',
            'visualization': 'entity_distribution',
            'emphasis': []
        })
        
        # Step 5: Conclusion
        steps.append({
            'id': 5,
            'title': 'Summary',
            'content': 'This analysis provides a complete view of the document\'s structure and key information.',
            'type': 'conclusion',
            'visualization': None,
            'emphasis': []
        })
        
        return steps
