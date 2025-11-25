"""AI-powered document understanding using Claude API"""
from anthropic import Anthropic
from typing import Dict, List, Any
import json

class AIUnderstandingEngine:
    """Process documents with Claude for AI understanding"""
    
    def __init__(self, api_key: str):
        self.client = Anthropic(api_key=api_key)
        self.model = "claude-3-5-sonnet-20241022"
    
    def understand_document(self, content: str, sections: List[Dict] = None) -> Dict[str, Any]:
        """
        Understand document using Claude API
        
        Args:
            content: Full document text
            sections: Extracted sections from PDF
            
        Returns:
            Dictionary with understanding results
        """
        try:
            # Truncate for API limits
            truncated_content = content[:15000]
            
            # Get entities and relationships
            entities_response = self._extract_entities(truncated_content)
            
            # Get document summary
            summary_response = self._generate_summary(truncated_content)
            
            # Get key insights
            insights_response = self._extract_insights(truncated_content)
            
            return {
                'status': 'success',
                'entities': entities_response.get('entities', []),
                'relationships': entities_response.get('relationships', []),
                'summary': summary_response.get('summary', ''),
                'key_points': summary_response.get('key_points', []),
                'insights': insights_response.get('insights', []),
                'sentiment': insights_response.get('sentiment', 'neutral'),
                'complexity_score': self._calculate_complexity(truncated_content)
            }
        except Exception as e:
            return {
                'status': 'error',
                'error': str(e)
            }
    
    def _extract_entities(self, content: str) -> Dict[str, Any]:
        """Extract named entities using Claude"""
        message = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"""Extract named entities from this document. Return JSON with:
- entities: list of {{type, value, confidence (0-100)}}
- relationships: list of {{entity1, relationship, entity2}}

Document:
{content[:5000]}

Return only valid JSON, no markdown."""
                }
            ]
        )
        
        try:
            result = json.loads(message.content[0].text)
            return result
        except:
            return {'entities': [], 'relationships': []}
    
    def _generate_summary(self, content: str) -> Dict[str, Any]:
        """Generate document summary using Claude"""
        message = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"""Analyze this document and provide:
1. A 3-4 sentence summary
2. 3-5 key points

Return JSON with:
- summary: string
- key_points: array of strings

Document:
{content[:5000]}

Return only valid JSON."""
                }
            ]
        )
        
        try:
            result = json.loads(message.content[0].text)
            return result
        except:
            return {'summary': 'Unable to generate summary', 'key_points': []}
    
    def _extract_insights(self, content: str) -> Dict[str, Any]:
        """Extract insights and sentiment using Claude"""
        message = self.client.messages.create(
            model=self.model,
            max_tokens=1024,
            messages=[
                {
                    "role": "user",
                    "content": f"""Analyze the following document and provide insights.

Return JSON with:
- insights: array of important findings/insights
- sentiment: overall tone (positive/negative/neutral)
- themes: array of main themes

Document:
{content[:5000]}

Return only valid JSON."""
                }
            ]
        )
        
        try:
            result = json.loads(message.content[0].text)
            return result
        except:
            return {'insights': [], 'sentiment': 'neutral', 'themes': []}
    
    def _calculate_complexity(self, content: str) -> float:
        """Calculate document complexity score (0-100)"""
        # Simple heuristic based on content characteristics
        words = content.split()
        avg_word_length = sum(len(w) for w in words) / len(words) if words else 0
        
        sentences = content.split('.')
        avg_sentence_length = len(words) / len(sentences) if sentences else 0
        
        # Score based on readability metrics
        complexity = min(100, (avg_word_length * 5 + avg_sentence_length) / 2)
        return complexity
