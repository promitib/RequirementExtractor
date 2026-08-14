"""
main.py
FastAPI Application Entry Point for eigi.ai Voice Requirements Intake & PDF Generator
"""

import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.webhooks import router as webhooks_router
from routers.conversations import router as conversations_router

app = FastAPI(
    title="eigi.ai Requirements Intake & PDF Generator API",
    description="FastAPI backend integrating with eigi.ai voice agents to generate SRS PDF documents.",
    version="1.0.0"
)

# CORS Middleware Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(webhooks_router)
app.include_router(conversations_router)

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "framework": "FastAPI",
        "service": "eigi-requirements-agent-fastapi",
        "eigi_base_url": os.getenv("EIGI_BASE_URL", "https://api.eigi.ai/v1/public"),
        "has_api_key": bool(os.getenv("EIGI_API_KEY"))
    }

if __name__ == "__main__":
    print("====================================================")
    print("🚀 FastAPI eigi.ai Requirements Engine Starting...")
    print("📡 Health Check: http://localhost:8000/api/health")
    print("🔗 Webhook Endpoint: http://localhost:8000/api/webhooks/eigi")
    print("====================================================")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
