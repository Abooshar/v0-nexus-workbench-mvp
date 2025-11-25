# Nexus Workbench

AI-powered document understanding and analysis platform.

## Features

- **PDF Processing**: Extract text, structure, and metadata from PDF documents
- **AI Understanding**: Claude-powered entity extraction and relationship mapping
- **Visualizations**: Network graphs, distribution charts, and relationship matrices
- **Narrative Generation**: Interactive scrollytelling for document insights
- **Export & Sharing**: Export in multiple formats and generate shareable links
- **Real-time Processing**: Async task processing with progress tracking

## Architecture

\`\`\`
├── Frontend (Next.js 16)
│   ├── React Components
│   ├── API Routes (proxy to backend)
│   └── Tailwind CSS styling
├── Backend (FastAPI)
│   ├── Authentication (JWT)
│   ├── Document Processing
│   ├── AI Pipeline
│   └── Export & Sharing
├── Database (PostgreSQL)
├── Cache (Redis)
└── Task Queue (Celery)
\`\`\`

## Quick Start

### Prerequisites
- Docker and Docker Compose
- Python 3.11+ (for local development)
- Node.js 18+ (for local frontend)

### Using Docker Compose

1. Clone the repository
2. Create `.env` file from `.env.example`
3. Add your `ANTHROPIC_API_KEY`

\`\`\`bash
# Build and start all services
make build
make up

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
\`\`\`

### Local Development

**Backend:**
\`\`\`bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Usage

1. **Register/Login**: Create an account or log in
2. **Upload PDF**: Drag and drop or select a PDF file
3. **Processing**: Wait for AI analysis to complete
4. **View Results**: Browse narrative, analysis, and visualizations
5. **Export/Share**: Download or share results

## API Documentation

Interactive API documentation available at `http://localhost:8000/docs`

### Key Endpoints

- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `POST /documents/upload` - Upload PDF
- `GET /documents` - List documents
- `GET /documents/{id}` - Get document details
- `GET /documents/{id}/export?format=json` - Export document

## Database Schema

### Users Table
- id (UUID)
- email (unique)
- password_hash
- full_name
- is_active
- created_at, updated_at

### Documents Table
- id (UUID)
- user_id (FK)
- filename
- file_path
- file_size
- status
- text_content
- created_at, updated_at

### Entities Table
- id (UUID)
- document_id (FK)
- entity_type
- entity_value
- confidence
- position
- created_at

## Configuration

### Environment Variables

\`\`\`env
DATABASE_URL=postgresql://user:password@host:5432/db
REDIS_URL=redis://host:6379/0
ANTHROPIC_API_KEY=sk-...
SECRET_KEY=your-secret-key
\`\`\`

## Deployment

### Docker Compose
\`\`\`bash
docker-compose up -d
\`\`\`

### Kubernetes
\`\`\`bash
kubectl apply -f kubernetes/deployment.yaml
\`\`\`

### Environment Setup
1. Configure database credentials
2. Set up Redis instance
3. Add API keys (Anthropic)
4. Configure CORS origins
5. Set up SSL certificates

## Testing

\`\`\`bash
# Run all tests
make test

# Run with coverage
make test-coverage

# Run specific test file
docker-compose exec backend pytest tests/test_api.py -v
\`\`\`

## Development

\`\`\`bash
# Format code
make format

# Lint code
make lint

# View logs
make logs

# Access shell
make shell-backend
\`\`\`

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL container is running: `docker-compose ps`
- Check database URL in `.env`
- Verify credentials match docker-compose.yml

### API Not Responding
- Check backend logs: `make logs-backend`
- Verify port 8000 is available
- Restart services: `make restart`

### Frontend Not Loading
- Clear browser cache
- Check frontend logs: `make logs-frontend`
- Verify API URL is correct

## Performance

- **PDF Processing**: ~2-5 seconds for typical documents
- **AI Analysis**: ~10-30 seconds (depends on document length)
- **Total Pipeline**: ~15-40 seconds end-to-end

## Security

- JWT authentication with HS256
- Password hashing with bcrypt
- Row-level security (RLS) in database
- CORS configuration
- Rate limiting on API endpoints
- Secure file upload handling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or feedback:
- GitHub Issues: [Link]
- Documentation: [Link]
- Email: support@nexus-workbench.app
\`\`\`

\`\`\`makefile file="Makefile"
# ... existing code ...
