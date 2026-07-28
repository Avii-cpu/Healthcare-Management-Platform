import os
import google.generativeai as genai
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from dependencies import get_current_user
import models

router = APIRouter(prefix="/chat", tags=["chat"])

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "dummy_key")
genai.configure(api_key=GEMINI_API_KEY)

class ChatMessage(BaseModel):
    message: str

@router.post("/message")
def send_message(
    chat_input: ChatMessage,
    current_user: models.User = Depends(get_current_user)
):
    system_prompt = "You are a supportive healthcare assistant. Provide general mental wellness guidance. Do not diagnose or prescribe medication."
    
    try:
        model = genai.GenerativeModel('gemini-3-flash-preview')
        response = model.generate_content(f"{system_prompt}\nUser: {chat_input.message}")
        reply = response.text
    except Exception as e:
        reply = f"Mock response (Gemini API key not set or invalid): Remember to take deep breaths and stay calm. Please consult a professional for medical advice. Error: {str(e)}"
        
    return {"reply": reply}
