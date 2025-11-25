"""Main FastAPI application"""
from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, status, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from sqlalchemy.orm import Session
import os
import shutil
from typing import List

from .config import get_settings
from .database import init_db, get_db
from .auth import AuthService, get_current_user
from .crud import DocumentCRUD, ProcessingTaskCRUD, EntityCRUD
from .schemas import (
    UserCreate, UserLogin, TokenResponse, 
    Document, Entity, ProcessingTask
)
from .models import User

# Initialize
settings = get_settings()
init_db()

app = FastAPI(
    title="Nexus Workbench API",
    description="AI-powered document understanding platform",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

auth_service = AuthService(settings)
security = HTTPBearer()

# ==================== Auth Routes ====================

@app.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    try:
        user = auth_service.register_user(user_data, db)
        access_token = auth_service.create_access_token(user.id)
        
        return {
            "access_token": access_token,
            "token_type": "bearer",
            "user": {
                "id": user.id,
                "email": user.email,
                "full_name": user.full_name,
                "is_active": user.is_active,
                "created_at": user.created_at
            }
        }
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Registration failed"
        )

@app.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin, db: Session = Depends(get_db)):
    """Login user"""
    result = auth_service.login_user(credentials, db)
    return result

@app.get("/auth/me")
async def get_current_user_info(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get current user information"""
    return {
        "id": current_user.id,
        "email": current_user.email,
        "full_name": current_user.full_name,
        "is_active": current_user.is_active,
        "created_at": current_user.created_at
    }

# ==================== Document Routes ====================

@app.post("/documents/upload")
async def upload_document(
    file: UploadFile = File(...),
    background_tasks: BackgroundTasks = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upload a PDF document"""
    if not file.filename.endswith('.pdf'):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only PDF files are supported"
        )
    
    try:
        # Create upload directory
        upload_dir = f"uploads/{current_user.id}"
        os.makedirs(upload_dir, exist_ok=True)
        
        # Save file
        file_path = f"{upload_dir}/{file.filename}"
        with open(file_path, "wb") as f:
            contents = await file.read()
            f.write(contents)
        
        # Create document record
        doc_data = {
            "filename": file.filename,
            "file_size": len(contents)
        }
        document = DocumentCRUD.create_document(current_user.id, doc_data, db)
        
        # Queue processing task if background_tasks available
        if background_tasks:
            background_tasks.add_task(
                process_document_async,
                document.id,
                file_path,
                current_user.id
            )
        
        return {
            "document_id": document.id,
            "filename": document.filename,
            "status": "processing",
            "created_at": document.created_at
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Upload failed: {str(e)}"
        )

@app.get("/documents")
async def list_documents(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """List user's documents"""
    documents = DocumentCRUD.get_user_documents(current_user.id, db)
    return [
        {
            "id": doc.id,
            "filename": doc.filename,
            "status": doc.status,
            "file_size": doc.file_size,
            "created_at": doc.created_at
        }
        for doc in documents
    ]

@app.get("/documents/{document_id}")
async def get_document(
    document_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get document details"""
    document = DocumentCRUD.get_document(document_id, db)
    
    if not document or document.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found"
        )
    
    entities = EntityCRUD.get_document_entities(document_id, db)
    
    return {
        "id": document.id,
        "filename": document.filename,
        "status": document.status,
        "file_size": document.file_size,
        "text_content": document.text_content[:500] if document.text_content else None,
        "entities": [
            {
                "id": e.id,
                "type": e.entity_type,
                "value": e.entity_value,
                "confidence": e.confidence
            }
            for e in entities
        ],
        "created_at": document.created_at
    }

@app.delete("/documents/{document_id}")
async def delete_document(
    document_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a document"""
    document = DocumentCRUD.get_document(document_id, db)
    
    if not document or document.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Document not found"
        )
    
    # Delete file
    try:
        if os.path.exists(document.file_path):
            os.remove(document.file_path)
    except:
        pass
    
    # Delete from database
    DocumentCRUD.delete_document(document_id, db)
    
    return {"status": "deleted"}

# ==================== Health Check ====================

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok"}

# ==================== Helper Functions ====================

async def process_document_async(document_id: str, file_path: str, user_id: str):
    """Process document in background"""
    from .orchestrator import NexusOrchestrator
    
    try:
        orchestrator = NexusOrchestrator(settings.ANTHROPIC_API_KEY)
        result = orchestrator.process_document_complete(document_id, file_path)
        # In production, update status in database
    except Exception as e:
        print(f"Error processing document {document_id}: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
