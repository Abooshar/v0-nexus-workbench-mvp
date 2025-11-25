"""PDF processing pipeline for document extraction"""
import PyPDF2
from typing import Dict, List, Any
import re

class PDFProcessor:
    """Process PDF files and extract text, structure, and metadata"""
    
    def __init__(self):
        self.max_file_size = 50 * 1024 * 1024  # 50MB
    
    def process_pdf(self, file_path: str) -> Dict[str, Any]:
        """
        Process a PDF file and extract content
        
        Args:
            file_path: Path to the PDF file
            
        Returns:
            Dictionary containing extracted text, sections, and metadata
        """
        try:
            with open(file_path, 'rb') as pdf_file:
                reader = PyPDF2.PdfReader(pdf_file)
                
                # Extract metadata
                metadata = self._extract_metadata(reader)
                
                # Extract text
                text_content = self._extract_text(reader)
                
                # Extract structure
                sections = self._extract_sections(text_content)
                
                return {
                    'status': 'success',
                    'content': text_content,
                    'sections': sections,
                    'metadata': metadata,
                    'page_count': len(reader.pages),
                    'word_count': len(text_content.split())
                }
        except Exception as e:
            return {
                'status': 'error',
                'error': str(e)
            }
    
    def _extract_metadata(self, reader: PyPDF2.PdfReader) -> Dict[str, Any]:
        """Extract PDF metadata"""
        metadata = reader.metadata or {}
        return {
            'title': metadata.get('/Title', 'Unknown'),
            'author': metadata.get('/Author', 'Unknown'),
            'subject': metadata.get('/Subject', ''),
            'creator': metadata.get('/Creator', ''),
        }
    
    def _extract_text(self, reader: PyPDF2.PdfReader) -> str:
        """Extract all text from PDF"""
        text = []
        for page_num, page in enumerate(reader.pages):
            try:
                page_text = page.extract_text()
                if page_text:
                    text.append(f"--- Page {page_num + 1} ---\n{page_text}")
            except Exception as e:
                print(f"Error extracting text from page {page_num + 1}: {e}")
        
        return '\n\n'.join(text)
    
    def _extract_sections(self, text: str) -> List[Dict[str, Any]]:
        """
        Extract document sections based on headings and structure
        
        Returns:
            List of sections with title, content, and hierarchy
        """
        sections = []
        lines = text.split('\n')
        current_section = None
        content_buffer = []
        
        for line in lines:
            # Detect headings (all caps or numbered patterns)
            if self._is_heading(line):
                # Save previous section
                if current_section:
                    current_section['content'] = '\n'.join(content_buffer).strip()
                    sections.append(current_section)
                
                # Start new section
                current_section = {
                    'title': line.strip(),
                    'level': self._get_heading_level(line),
                    'content': '',
                    'keywords': []
                }
                content_buffer = []
            else:
                if current_section:
                    content_buffer.append(line)
        
        # Add last section
        if current_section:
            current_section['content'] = '\n'.join(content_buffer).strip()
            sections.append(current_section)
        
        return sections
    
    def _is_heading(self, line: str) -> bool:
        """Detect if a line is a heading"""
        line = line.strip()
        if not line:
            return False
        
        # Check for all caps (with some exceptions)
        if line.isupper() and len(line) > 3:
            return True
        
        # Check for numbered heading pattern (1.2.3)
        if re.match(r'^\d+(\.\d+)*\s+', line):
            return True
        
        return False
    
    def _get_heading_level(self, line: str) -> int:
        """Determine heading level"""
        # Count leading spaces or dots for hierarchy
        if line.isupper():
            return 1
        
        match = re.match(r'^(\d+)(\.\d+)*', line)
        if match:
            level_str = match.group(0)
            return level_str.count('.') + 1
        
        return 0
