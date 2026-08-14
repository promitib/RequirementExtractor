"""
routers/conversations.py
FastAPI router for SRS conversation listings, document retrieval, HTML rendering, and transcript synthesis workbench
"""

from fastapi import APIRouter, HTTPException
from fastapi.responses import HTMLResponse, JSONResponse
from pydantic import BaseModel
from typing import Optional, List
from services.requirements_extractor import extract_requirements_from_transcript
from services.pdf_generator import generate_srs_html_document

router = APIRouter(prefix="/api/conversations", tags=["Conversations"])

# In-memory database store
CONVERSATIONS_STORE = {}

def save_conversation(srs_data: dict):
    doc_id = srs_data.get("document_id")
    if doc_id:
        CONVERSATIONS_STORE[doc_id] = srs_data

def seed_initial_fastapi_data():
    if len(CONVERSATIONS_STORE) > 0:
        return

    sample_transcript_1 = [
        {"role": "assistant", "content": "Hi there! Tell me about the software you want to build?"},
        {"role": "user", "content": "We own a chain of 4 gourmet bakeries. We are spending hours every day tracking ingredients manually."},
        {"role": "assistant", "content": "What key features do you need in Version 1.0?"},
        {"role": "user", "content": "Real-time inventory tracking, low-stock SMS alerts, purchase orders, and Square POS integration."},
        {"role": "assistant", "content": "Who will be using this system?"},
        {"role": "user", "content": "Store managers and super admins."}
    ]

    srs1 = extract_requirements_from_transcript(sample_transcript_1, {
        "conversation_id": "eigi-call-8f92a11b",
        "client_name": "Sarah Jenkins (Artisan Bakery Co.)",
        "conversation_duration": 215,
        "telephony_provider": "eigi.ai Telephony Edge",
        "to_mobile_number": "+1 (415) 892-3041"
    })
    srs1["html_content"] = generate_srs_html_document(srs1)
    CONVERSATIONS_STORE[srs1["document_id"]] = srs1

    sample_transcript_2 = [
        {"role": "assistant", "content": "Hello! What project can we help you spec out today?"},
        {"role": "user", "content": "We operate a dental clinic and need a telehealth and appointment scheduling portal for patients."},
        {"role": "assistant", "content": "What primary features are needed?"},
        {"role": "user", "content": "Online calendar booking, automated SMS reminders, video consultation, and copay billing."}
    ]

    srs2 = extract_requirements_from_transcript(sample_transcript_2, {
        "conversation_id": "eigi-call-3c441b80",
        "client_name": "Dr. Marcus Vance (SmileCare Clinic)",
        "conversation_duration": 310,
        "telephony_provider": "eigi.ai Telephony Edge",
        "to_mobile_number": "+1 (212) 555-0198"
    })
    srs2["html_content"] = generate_srs_html_document(srs2)
    CONVERSATIONS_STORE[srs2["document_id"]] = srs2

# Seed mock data
seed_initial_fastapi_data()

class SynthesizeRequest(BaseModel):
    transcript: str
    clientName: Optional[str] = "Workbench Client"
    projectType: Optional[str] = None

@router.get("")
def list_conversations():
    """
    List all ingested intake calls and generated SRS specs
    """
    items = []
    for doc in CONVERSATIONS_STORE.values():
        total_reqs = sum(len(m.get("requirements", [])) for m in doc.get("functional_requirements", []))
        items.append({
            "documentId": doc.get("document_id"),
            "createdAt": doc.get("created_at"),
            "eigiConversationId": doc.get("eigi_conversation_id"),
            "clientName": doc.get("client_name"),
            "projectTitle": doc.get("project_title"),
            "callDuration": doc.get("call_duration"),
            "telephonyProvider": doc.get("telephony_provider"),
            "featureCount": total_reqs,
            "recordingUrl": doc.get("recording_url")
        })

    return {"status": "success", "count": len(items), "data": items}

@router.get("/{doc_id}")
def get_conversation(doc_id: str):
    """
    Retrieve full SRS JSON data by document ID
    """
    if doc_id not in CONVERSATIONS_STORE:
        raise HTTPException(status_code=404, detail="SRS Document not found")
    return {"status": "success", "data": CONVERSATIONS_STORE[doc_id]}

@router.get("/{doc_id}/html", response_class=HTMLResponse)
def get_conversation_html(doc_id: str):
    """
    Render standalone SRS HTML document for browser preview and print
    """
    if doc_id not in CONVERSATIONS_STORE:
        return HTMLResponse(content="<h2>SRS Document not found</h2>", status_code=404)
    doc = CONVERSATIONS_STORE[doc_id]
    html_content = doc.get("html_content") or generate_srs_html_document(doc)
    return HTMLResponse(content=html_content, status_code=200)

@router.post("/synthesize")
def synthesize_transcript(req: SynthesizeRequest):
    """
    Manual workbench endpoint to convert raw transcript text to SRS document
    """
    if not req.transcript or not req.transcript.strip():
        raise HTTPException(status_code=400, detail="Transcript text is required")

    metadata = {
        "client_name": req.clientName,
        "project_type": req.projectType,
        "conversation_id": "eigi-fastapi-synth",
        "conversation_duration": 180,
        "telephony_provider": "FastAPI Workbench Sandbox"
    }

    srs_data = extract_requirements_from_transcript(req.transcript, metadata)
    html_doc = generate_srs_html_document(srs_data)
    srs_data["html_content"] = html_doc

    save_conversation(srs_data)

    return {
        "status": "success",
        "documentId": srs_data["document_id"],
        "data": srs_data
    }
