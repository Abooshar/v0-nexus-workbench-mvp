"""Tests for authentication service"""
import pytest
from auth import AuthService
from config import Settings

class TestAuthService:
    @pytest.fixture
    def auth_service(self):
        return AuthService(Settings())

    def test_hash_password(self, auth_service):
        password = "TestPassword123"
        hashed = auth_service.hash_password(password)
        assert hashed != password
        assert auth_service.verify_password(password, hashed)

    def test_verify_wrong_password(self, auth_service):
        password = "TestPassword123"
        hashed = auth_service.hash_password(password)
        assert not auth_service.verify_password("WrongPassword", hashed)

    def test_create_access_token(self, auth_service):
        user_id = "test_user_123"
        token = auth_service.create_access_token(user_id)
        assert token is not None
        assert isinstance(token, str)

    def test_verify_token(self, auth_service):
        user_id = "test_user_123"
        token = auth_service.create_access_token(user_id)
        verified_id = auth_service.verify_token(token)
        assert verified_id == user_id

    def test_verify_invalid_token(self, auth_service):
        verified_id = auth_service.verify_token("invalid_token")
        assert verified_id is None
