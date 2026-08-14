"""
services/eigi_client.py
Official eigi.ai API client wrapper in Python matching specs from docs.eigi.ai
"""

import os
import requests
import logging

logger = logging.getLogger(__name__)

EIGI_BASE_URL = os.getenv("EIGI_BASE_URL", "https://api.eigi.ai/v1/public")
EIGI_API_KEY = os.getenv("EIGI_API_KEY", "")

def get_eigi_conversation(conversation_id: str, api_key: str = None) -> dict:
    """
    Fetch full conversation details by conversation_id from eigi.ai
    GET https://api.eigi.ai/v1/public/conversations/{conversation_id}
    """
    key = api_key or EIGI_API_KEY
    headers = {
        "X-API-Key": key,
        "Content-Type": "application/json"
    }

    try:
        response = requests.get(f"{EIGI_BASE_URL}/conversations/{conversation_id}", headers=headers, timeout=10)
        if response.status_code != 200:
            logger.error(f"[eigi_client] Failed status {response.status_code}: {response.text}")
            return None
        return response.json()
    except Exception as e:
        logger.error(f"[eigi_client] Exception fetching conversation {conversation_id}: {e}")
        return None

def initiate_eigi_outbound_call(agent_id: str, phone_number: str, variables: dict = None, api_key: str = None) -> dict:
    """
    Initiate outbound voice call via eigi.ai API
    POST https://api.eigi.ai/v1/public/calls/outbound
    """
    key = api_key or EIGI_API_KEY
    headers = {
        "X-API-Key": key,
        "Content-Type": "application/json"
    }

    payload = {
        "agent_id": agent_id,
        "phone_number": phone_number,
        "variables": variables or {}
    }

    try:
        response = requests.post(f"{EIGI_BASE_URL}/calls/outbound", json=payload, headers=headers, timeout=10)
        return response.json()
    except Exception as e:
        logger.error(f"[eigi_client] Exception starting outbound call: {e}")
        return {"status": "error", "message": str(e)}
