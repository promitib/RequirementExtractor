"""
main.py
FastAPI Application Entry Point inside eigi-backend
"""

import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from core.apis.webhooks import router as webhooks_router
from core.apis.conversations import router as conversations_router

app = FastAPI(
    title="eigi.ai Requirements Intake & PDF Generator API",
    description="FastAPI backend integrating with eigi.ai voice agents to generate SRS PDF documents.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(webhooks_router)
app.include_router(conversations_router)

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "framework": "FastAPI",
        "service": "eigi-backend",
        "eigi_base_url": os.getenv("EIGI_BASE_URL", "https://api.eigi.ai/v1/public"),
        "has_api_key": bool(os.getenv("EIGI_API_KEY"))
    }

if __name__ == "__main__":
    print("====================================================")
    print("🚀 eigi-backend FastAPI Server Starting...")
    print("📡 Health Check: http://localhost:8000/api/health")
    print("🔗 Webhook Endpoint: http://localhost:8000/api/webhooks/eigi")
    print("====================================================")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
