"""Tests for FastAPI endpoints"""
import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

class TestHealth:
    def test_health_check(self):
        response = client.get("/health")
        assert response.status_code == 200
        assert response.json()["status"] == "ok"

class TestAuth:
    def test_register_user(self):
        response = client.post("/auth/register", json={
            "email": "test@example.com",
            "password": "TestPass123",
            "full_name": "Test User"
        })
        assert response.status_code == 200
        assert "access_token" in response.json()
        assert response.json()["user"]["email"] == "test@example.com"

    def test_register_weak_password(self):
        response = client.post("/auth/register", json={
            "email": "test@example.com",
            "password": "weak"
        })
        assert response.status_code == 422

    def test_login_user(self):
        # First register
        client.post("/auth/register", json={
            "email": "login@example.com",
            "password": "LoginPass123"
        })
        
        # Then login
        response = client.post("/auth/login", json={
            "email": "login@example.com",
            "password": "LoginPass123"
        })
        assert response.status_code == 200
        assert "access_token" in response.json()

    def test_login_invalid_credentials(self):
        response = client.post("/auth/login", json={
            "email": "wrong@example.com",
            "password": "WrongPass123"
        })
        assert response.status_code in [401, 404]

class TestDocuments:
    @pytest.fixture
    def auth_token(self):
        response = client.post("/auth/register", json={
            "email": "docs@example.com",
            "password": "DocsPass123"
        })
        return response.json()["access_token"]

    def test_get_documents(self, auth_token):
        response = client.get(
            "/documents",
            headers={"Authorization": f"Bearer {auth_token}"}
        )
        assert response.status_code == 200
        assert isinstance(response.json(), list)

    def test_unauthorized_access(self):
        response = client.get("/documents")
        assert response.status_code == 403

class TestPDFProcessing:
    def test_pdf_processor_initialization(self):
        from pdf_processor import PDFProcessor
        processor = PDFProcessor()
        assert processor is not None
        assert processor.max_file_size == 50 * 1024 * 1024
