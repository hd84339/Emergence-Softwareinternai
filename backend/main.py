from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv
import requests
from database import init_db, save_message

load_dotenv()

# Initialize database
init_db()

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

@app.get("/")
def read_root():
    return {"message": "Backend running"}

@app.post("/api/chat")
def chat(request: ChatRequest):
    user_message = request.message
    
    # Read resume content
    resume_path = "resume.txt"
    resume_content = ""
    if os.path.exists(resume_path):
        with open(resume_path, "r") as f:
            resume_content = f.read()
    
    # OpenRouter API call
    api_key = os.getenv("OPENROUTER_API_KEY")
    if not api_key:
        return {"response": "Error: OPENROUTER_API_KEY not found in .env"}
    
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    
    payload = {
        "model": "google/gemini-2.0-flash-exp:free", # Using a free model for testing
        "messages": [
            {"role": "system", "content": f"You are an AI assistant helping with a job application. Here is the candidate's resume:\n\n{resume_content}\n\nAnswer questions based on this resume."},
            {"role": "user", "content": user_message}
        ]
    }
    
    try:
        response = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=payload)
        response.raise_for_status()
        data = response.json()
        ai_response = data['choices'][0]['message']['content']
        
        # Save to database
        save_message(user_message, ai_response)
        
        return {"response": ai_response}
    except Exception as e:
        return {"response": f"Error calling OpenRouter: {str(e)}"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
