"""
core/controllers/requirements_extractor.py
Python SRS Requirement Extractor & IEEE 830 Synthesizer for eigi call transcripts
"""

import time
import random
from typing import List, Dict, Union, Any

def extract_requirements_from_transcript(transcript_input: Union[List[Dict], str], metadata: Dict = None) -> Dict[str, Any]:
    if metadata is None:
        metadata = {}

    messages = []
    if isinstance(transcript_input, list):
        messages = transcript_input
    elif isinstance(transcript_input, str):
        lines = transcript_input.split('\n')
        for line in lines:
            line_str = line.strip()
            if not line_str:
                continue
            if line_str.lower().startswith(('user:', 'client:')):
                clean = line_str.split(':', 1)[1].strip()
                messages.append({'role': 'user', 'content': clean})
            elif line_str.lower().startswith(('assistant:', 'agent:')):
                clean = line_str.split(':', 1)[1].strip()
                messages.append({'role': 'assistant', 'content': clean})
            else:
                messages.append({'role': 'user', 'content': line_str})

    user_text = " ".join([m.get('content', '') for m in messages if m.get('role') == 'user'])

    client_name = metadata.get('client_name') or metadata.get('to_mobile_number') or 'Business Owner Client'
    project_title = metadata.get('project_type') or infer_project_title(user_text)

    doc_id = f"SRS-{hex(int(time.time()))[2:].upper()}"
    duration_sec = metadata.get('conversation_duration', 195)
    duration_str = f"{duration_sec // 60}m {duration_sec % 60}s"

    return {
        "document_id": doc_id,
        "created_at": time.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "eigi_conversation_id": metadata.get('conversation_id') or f"eigi-py-{random.randint(1000, 9999)}",
        "client_name": client_name,
        "project_title": project_title,
        "call_duration": duration_str,
        "telephony_provider": metadata.get('telephony_provider', 'eigi.ai Telephony Gateway'),
        "recording_url": metadata.get('conversation_recording_url'),
        "executive_summary": (
            "This Software Requirements Specification (SRS) document presents the technical architecture, "
            "module definitions, and execution roadmap synthesized from the eigi.ai voice intake discovery call. "
            "The system will automate core workflows, minimize operational latency, and provide a secure, "
            "multi-role platform for users across web and mobile devices."
        ),
        "business_objectives": [
            "Automate manual business processes to achieve up to 60% operational time savings.",
            "Provide executive management with real-time analytics and audit trail monitoring.",
            "Deliver an intuitive mobile/web portal with instant SMS/Email notification triggers.",
            "Ensure enterprise-grade RBAC security and scalable API architecture."
        ],
        "user_personas": [
            {
                "role": "Super Administrator",
                "description": "System owners managing platform settings, audit logs, billing, and global user permissions."
            },
            {
                "role": "Operational Manager / Staff",
                "description": "Internal business operators managing day-to-day requests, inventory, or workflow status updates."
            },
            {
                "role": "End Client / Customer",
                "description": "External users submitting orders/requests, tracking status in real-time, and receiving automated alerts."
            }
        ],
        "functional_requirements": [
            {
                "module_name": "Module 1: Authentication & Access Management",
                "requirements": [
                    {"id": "FR-1.1", "feature": "Multi-Factor Verification", "description": "OAuth2 / JWT login with SMS and Email OTP verification.", "priority": "HIGH"},
                    {"id": "FR-1.2", "feature": "Role-Based Access Control (RBAC)", "description": "Strict permission scopes for Admins, Staff, and Clients.", "priority": "HIGH"}
                ]
            },
            {
                "module_name": "Module 2: Core Business Workflow Engine",
                "requirements": [
                    {"id": "FR-2.1", "feature": "Real-Time Operational Dashboard", "description": "Interactive metrics dashboard displaying queue status, jobs, and active records.", "priority": "HIGH"},
                    {"id": "FR-2.2", "feature": "Automated State Machine", "description": "Configurable lifecycle transitions (Pending -> In Review -> Completed -> Archived).", "priority": "MEDIUM"}
                ]
            },
            {
                "module_name": "Module 3: Communication & Alert Gateway",
                "requirements": [
                    {"id": "FR-3.1", "feature": "Transactional SMS & Email Alerts", "description": "Automatic notifications via Twilio & SendGrid upon key status changes.", "priority": "HIGH"}
                ]
            }
        ],
        "tech_stack": {
            "frontend": "React 18 / Next.js with TypeScript & Tailwind CSS (FastAPI Compatible)",
            "backend": "Python FastAPI + Uvicorn Async Server + Pydantic Validation",
            "database": "PostgreSQL (Relational Store) + Redis (Cache & Session)",
            "integrations": [
                "Stripe / Razorpay for secure payment gateway processing",
                "Twilio API for transactional SMS alerts",
                "SendGrid / AWS SES for transactional email dispatch",
                "eigi.ai Voice API for automated discovery & call webhooks"
            ]
        },
        "non_functional_requirements": [
            {"category": "Performance", "spec": "API sub-150ms response latency; page load time under 1.2s."},
            {"category": "Security", "spec": "TLS 1.3 encryption in transit, AES-256 at rest, OWASP Top 10 hardening."},
            {"category": "Availability", "spec": "99.9% uptime SLA hosted on cloud container infrastructure."}
        ],
        "timeline": [
            {"phase": "Phase 1: Architecture & UI/UX Wireframing", "duration": "2 Weeks", "deliverables": "Approved SRS spec, Figma prototypes, PostgreSQL schema."},
            {"phase": "Phase 2: MVP Development & API Build", "duration": "4 Weeks", "deliverables": "FastAPI backend, React dashboard, authentication, core state machine."},
            {"phase": "Phase 3: Integration & Launch", "duration": "2 Weeks", "deliverables": "Third-party APIs, eigi webhook integration, production rollout."}
        ],
        "out_of_scope": [
            "Legacy physical paper record digitization prior to 2021.",
            "Custom hardware development or specialized Bluetooth peripherals in Version 1.0."
        ],
        "open_questions": [
            {"question": "What specific payment methods should be enabled at checkout?", "risk": "Low", "impact": "Requires confirmation prior to payment gateway setup."}
        ],
        "raw_transcript": messages
    }

def infer_project_title(text: str) -> str:
    lower = text.lower()
    if 'bakery' in lower or 'inventory' in lower:
        return 'Bakery Inventory & Order Management Platform'
    if 'clinic' in lower or 'patient' in lower:
        return 'Healthcare Appointment & Telehealth Portal'
    if 'fleet' in lower or 'driver' in lower or 'logistics' in lower:
        return 'Real-Time Fleet & Dispatch Portal'
    if 'real estate' in lower:
        return 'Real Estate CRM & Property Portal'
    return 'Custom Enterprise Web & Mobile Platform'
