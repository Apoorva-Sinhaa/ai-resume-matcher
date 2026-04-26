"""
Route: /analyze-job
Compares resume vs job description and returns match analysis
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from utils.llm_client import analyze_job_match, extract_skills_from_resume

router = APIRouter()

class AnalyzeRequest(BaseModel):
    resume_text: str
    job_description: str

class AnalyzeResponse(BaseModel):
    match_percentage: float
    missing_skills: list[str]
    suggestions: list[str]

@router.post("/analyze-job", response_model=AnalyzeResponse)
async def analyze_job(request: AnalyzeRequest):
    if not request.resume_text.strip():
        raise HTTPException(status_code=400, detail="Resume text cannot be empty.")
    if not request.job_description.strip():
        raise HTTPException(status_code=400, detail="Job description cannot be empty.")

    try:
        # 🔥 STEP 1: Extract skills first
        skills = extract_skills_from_resume(request.resume_text)

        print("EXTRACTED SKILLS:", skills)  # debug

        # 🔥 STEP 2: Pass skills into analysis
        result = analyze_job_match(
            request.resume_text,
            request.job_description,
            skills
        )

        return AnalyzeResponse(**result)

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")