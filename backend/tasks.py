"""Celery tasks for async document processing"""
from celery import Celery, shared_task
from .config import get_settings

settings = get_settings()
celery_app = Celery(
    "nexus_worker",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

@shared_task
def process_pdf_task(document_id: str, file_path: str):
    """Async task to process PDF"""
    try:
        from .pdf_processor import PDFProcessor
        processor = PDFProcessor()
        result = processor.process_pdf(file_path)
        return {
            "status": "success",
            "document_id": document_id,
            "result": result
        }
    except Exception as e:
        return {
            "status": "error",
            "document_id": document_id,
            "error": str(e)
        }

@shared_task
def understand_document_task(document_id: str, content: str):
    """Async task for AI understanding"""
    try:
        from .ai_engine import AIUnderstandingEngine
        engine = AIUnderstandingEngine(settings.ANTHROPIC_API_KEY)
        result = engine.understand_document(content)
        return {
            "status": "success",
            "document_id": document_id,
            "result": result
        }
    except Exception as e:
        return {
            "status": "error",
            "document_id": document_id,
            "error": str(e)
        }
