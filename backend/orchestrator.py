"""End-to-end document processing orchestration"""
from typing import Dict, Any
from sqlalchemy.orm import Session
import os

class NexusOrchestrator:
    """Orchestrate the complete document processing pipeline"""
    
    def __init__(self, anthropic_api_key: str):
        self.anthropic_api_key = anthropic_api_key
    
    def process_document_complete(
        self,
        document_id: str,
        file_path: str,
        db: Session = None
    ) -> Dict[str, Any]:
        """
        Complete pipeline: PDF extraction -> AI understanding -> Visualization -> Narrative
        
        Args:
            document_id: ID of document to process
            file_path: Path to PDF file
            db: Database session
            
        Returns:
            Complete processing result
        """
        from .pdf_processor import PDFProcessor
        from .ai_engine import AIUnderstandingEngine
        from .crud import DocumentCRUD, EntityCRUD
        
        result = {
            'document_id': document_id,
            'status': 'success',
            'stages': {}
        }
        
        try:
            # Stage 1: PDF Processing
            pdf_processor = PDFProcessor()
            pdf_result = pdf_processor.process_pdf(file_path)
            result['stages']['pdf_extraction'] = pdf_result
            
            if pdf_result['status'] != 'success':
                result['status'] = 'error'
                return result
            
            # Stage 2: AI Understanding
            ai_engine = AIUnderstandingEngine(self.anthropic_api_key)
            understanding = ai_engine.understand_document(
                pdf_result['content'],
                pdf_result['sections']
            )
            result['stages']['ai_understanding'] = understanding
            
            # Stage 3: Save to Database
            if db:
                # Update document
                DocumentCRUD.update_document_content(
                    document_id,
                    pdf_result['content'],
                    db
                )
                
                # Save entities
                if 'entities' in understanding:
                    for entity in understanding['entities'][:20]:  # Limit to top 20
                        EntityCRUD.create_entity(
                            document_id,
                            {
                                'entity_type': entity.get('type', 'unknown'),
                                'entity_value': entity.get('value', ''),
                                'confidence': entity.get('confidence', 80)
                            },
                            db
                        )
            
            return result
            
        except Exception as e:
            result['status'] = 'error'
            result['error'] = str(e)
            return result
