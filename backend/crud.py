"""CRUD operations for database models"""
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List, Optional
from .models import User, Document, Entity, ProcessingTask
from .schemas import DocumentCreate, EntityBase

class DocumentCRUD:
    """Document database operations"""
    
    @staticmethod
    def create_document(user_id: str, doc_data: DocumentCreate, db: Session) -> Document:
        """Create a new document"""
        db_doc = Document(
            user_id=user_id,
            filename=doc_data.filename,
            file_size=doc_data.file_size,
            file_path=f"uploads/{user_id}/{doc_data.filename}"
        )
        db.add(db_doc)
        db.commit()
        db.refresh(db_doc)
        return db_doc
    
    @staticmethod
    def get_document(document_id: str, db: Session) -> Optional[Document]:
        """Get a document by ID"""
        return db.query(Document).filter(Document.id == document_id).first()
    
    @staticmethod
    def get_user_documents(user_id: str, db: Session, limit: int = 50) -> List[Document]:
        """Get all documents for a user"""
        return db.query(Document).filter(
            Document.user_id == user_id
        ).order_by(desc(Document.created_at)).limit(limit).all()
    
    @staticmethod
    def update_document_status(document_id: str, status: str, db: Session) -> Optional[Document]:
        """Update document processing status"""
        doc = db.query(Document).filter(Document.id == document_id).first()
        if doc:
            doc.status = status
            db.commit()
            db.refresh(doc)
        return doc
    
    @staticmethod
    def update_document_content(document_id: str, text_content: str, db: Session) -> Optional[Document]:
        """Update document text content after processing"""
        doc = db.query(Document).filter(Document.id == document_id).first()
        if doc:
            doc.text_content = text_content
            db.commit()
            db.refresh(doc)
        return doc
    
    @staticmethod
    def delete_document(document_id: str, db: Session) -> bool:
        """Delete a document"""
        doc = db.query(Document).filter(Document.id == document_id).first()
        if doc:
            db.delete(doc)
            db.commit()
            return True
        return False

class EntityCRUD:
    """Entity database operations"""
    
    @staticmethod
    def create_entity(document_id: str, entity_data: EntityBase, db: Session) -> Entity:
        """Create a new entity"""
        db_entity = Entity(
            document_id=document_id,
            entity_type=entity_data.entity_type,
            entity_value=entity_data.entity_value,
            confidence=entity_data.confidence
        )
        db.add(db_entity)
        db.commit()
        db.refresh(db_entity)
        return db_entity
    
    @staticmethod
    def get_document_entities(document_id: str, db: Session) -> List[Entity]:
        """Get all entities for a document"""
        return db.query(Entity).filter(Entity.document_id == document_id).all()
    
    @staticmethod
    def get_entities_by_type(document_id: str, entity_type: str, db: Session) -> List[Entity]:
        """Get entities of a specific type"""
        return db.query(Entity).filter(
            Entity.document_id == document_id,
            Entity.entity_type == entity_type
        ).all()

class ProcessingTaskCRUD:
    """Processing task database operations"""
    
    @staticmethod
    def create_task(document_id: str, task_type: str, db: Session) -> ProcessingTask:
        """Create a new processing task"""
        task = ProcessingTask(
            document_id=document_id,
            task_type=task_type
        )
        db.add(task)
        db.commit()
        db.refresh(task)
        return task
    
    @staticmethod
    def update_task_progress(task_id: str, progress: int, status: str, db: Session) -> Optional[ProcessingTask]:
        """Update task progress"""
        task = db.query(ProcessingTask).filter(ProcessingTask.id == task_id).first()
        if task:
            task.progress = progress
            task.status = status
            db.commit()
            db.refresh(task)
        return task
    
    @staticmethod
    def mark_task_failed(task_id: str, error_message: str, db: Session) -> Optional[ProcessingTask]:
        """Mark a task as failed"""
        task = db.query(ProcessingTask).filter(ProcessingTask.id == task_id).first()
        if task:
            task.status = "failed"
            task.error_message = error_message
            db.commit()
            db.refresh(task)
        return task
    
    @staticmethod
    def get_document_tasks(document_id: str, db: Session) -> List[ProcessingTask]:
        """Get all tasks for a document"""
        return db.query(ProcessingTask).filter(
            ProcessingTask.document_id == document_id
        ).order_by(desc(ProcessingTask.created_at)).all()
