"""
routers/webhooks.py
FastAPI router for receiving eigi.ai conversation webhooks matching docs.eigi.ai
"""

import json
import logging
from fastapi import APIRouter, Request, BackgroundTasks
from fastapi.responses import JSONResponse
from services.requirements_extractor import extract_requirements_from_transcript
from services.pdf_generator import generate_srs_html_document
from services.eigi_client import get_eigi_conversation
from routers.conversations import save_conversation

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/webhooks", tags=["Webhooks"])

@router.post("/eigi")
async def handle_eigi_webhook(request: Request):
    """
    Receives conversation.completed, disconnected, or failed events from eigi.ai
    Supports both JSON and multipart form-data as per docs.eigi.ai
    """
    logger.info("[FastAPI Webhook] Incoming webhook from eigi.ai")

    content_type = request.headers.get("content-type", "")
    event_type = "conversation.completed"
    payload = {}

    if "multipart/form-data" in content_type or "application/x-www-form-urlencoded" in content_type:
        form_data = await request.form()
        event_type = form_data.get("event", "conversation.completed")
        raw_payload = form_data.get("payload", "{}")
        if isinstance(raw_payload, str):
            try:
                payload = json.loads(raw_payload)
            except Exception:
                payload = {}
        elif isinstance(raw_payload, dict):
            payload = raw_payload
    else:
        try:
            body_json = await request.json()
            event_type = body_json.get("event", "conversation.completed")
            raw_payload = body_json.get("payload")
            if isinstance(raw_payload, str):
                payload = json.loads(raw_payload)
            elif isinstance(raw_payload, dict):
                payload = raw_payload
            else:
                payload = body_json
        except Exception:
            payload = {}

    conversation_id = payload.get("conversation_id")
    transcript_data = payload.get("conversation_transcript", [])

    # If transcript array is empty, fetch full record via eigi API if API key exists
    if (not transcript_data or len(transcript_data) == 0) and conversation_id:
        logger.info(f"[FastAPI Webhook] Fetching transcript via eigi API for {conversation_id}...")
        eigi_record = get_eigi_conversation(conversation_id)
        if eigi_record and "conversation_transcript" in eigi_record:
            transcript_data = eigi_record["conversation_transcript"]

    # Fallback default if empty test call
    if not transcript_data:
        transcript_data = [
            {"role": "assistant", "content": "Hi! What software project are you looking to build today?"},
            {"role": "user", "content": "We need a custom inventory app for our bakery chain."},
            {"role": "assistant", "content": "Who will be using this platform?"},
            {"role": "user", "content": "Store managers and super admins."}
        ]

    metadata = {
        "conversation_id": conversation_id or "eigi-py-sim",
        "client_name": payload.get("to_mobile_number") or "Business Owner Client",
        "conversation_duration": payload.get("conversation_duration", 210),
        "telephony_provider": payload.get("telephony_provider", "eigi.ai Telephony Gateway"),
        "conversation_recording_url": payload.get("conversation_recording_url")
    }

    srs_data = extract_requirements_from_transcript(transcript_data, metadata)
    html_doc = generate_srs_html_document(srs_data)
    srs_data["html_content"] = html_doc

    save_conversation(srs_data)

    logger.info(f"[FastAPI Webhook] Successfully processed SRS document {srs_data['document_id']}")

    return JSONResponse(status_code=200, content={
        "status": "success",
        "message": "FastAPI Webhook processed successfully",
        "document_id": srs_data["document_id"],
        "conversation_id": srs_data["eigi_conversation_id"]
    })
