"""
Route: /chat
RAG-based chatbot using resume + job description as context
"""
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from utils.llm_client import chat_with_context

router = APIRouter()

class Message(BaseModel):
    role: str   # "user" or "assistant"
    content: str

class ChatRequest(BaseModel):
    resume_text: str
    job_description: str
    messages: list[Message]   # Full conversation history for multi-turn chat

class ChatResponse(BaseModel):
    reply: str

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Accepts conversation history + resume/job context and returns AI reply.
    This implements a RAG-style chat where context = resume + job description.
    """
    if not request.messages:
        raise HTTPException(status_code=400, detail="Messages cannot be empty.")

    try:
        reply = chat_with_context(
            resume_text=request.resume_text,
            job_description=request.job_description,
            messages=[m.dict() for m in request.messages]
        )
        return ChatResponse(reply=reply)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Chat failed: {str(e)}")
