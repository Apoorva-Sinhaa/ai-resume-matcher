"""
AI Resume & Job Matcher - FastAPI Backend
Main entry point
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.resume import router as resume_router
from routes.analyze import router as analyze_router
from routes.chat import router as chat_router

app = FastAPI(
    title="AI Resume & Job Matcher",
    description="Matches resumes to job descriptions using LLM + RAG",
    version="1.0.0"
)

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register route modules
app.include_router(resume_router, prefix="/api", tags=["Resume"])
app.include_router(analyze_router, prefix="/api", tags=["Analysis"])
app.include_router(chat_router, prefix="/api", tags=["Chat"])

@app.get("/")
def root():
    return {"message": "AI Resume & Job Matcher API is running 🚀"}
