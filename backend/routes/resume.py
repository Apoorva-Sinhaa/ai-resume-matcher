"""
Route: /upload-resume
Handles PDF upload and text extraction
"""
from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from utils.pdf_extractor import extract_text_from_pdf
from utils.llm_client import extract_skills_from_resume

router = APIRouter()

class ResumeResponse(BaseModel):
    raw_text: str
    skills: list[str]

@router.post("/upload-resume", response_model=ResumeResponse)
async def upload_resume(file: UploadFile = File(...)):
    """
    Accepts a PDF resume, extracts raw text, then uses LLM to extract skills.
    """
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    try:
        # Read file bytes
        contents = await file.read()

        # Extract text from PDF
        raw_text = extract_text_from_pdf(contents)

        if not raw_text.strip():
            raise HTTPException(status_code=422, detail="Could not extract text from PDF. Try a text-based PDF.")

        # Extract skills using LLM
        skills = extract_skills_from_resume(raw_text)

        return ResumeResponse(raw_text=raw_text, skills=skills)

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process resume: {str(e)}")
