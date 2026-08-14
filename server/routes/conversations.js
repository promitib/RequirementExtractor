/**
 * conversations.js
 * REST API routes for listing ingested intake calls, retrieving SRS JSON/HTML, and manual workbench synthesis
 */

import express from 'express';
import { extractRequirementsFromTranscript } from '../services/requirementsExtractor.js';
import { generateSrsHtmlDocument } from '../services/pdfGenerator.js';

const router = express.Router();

// In-memory data store seeded with sample intake conversations
const conversationsStore = new Map();

/**
 * Seed realistic mock conversations for immediate UI demo & workbench testing
 */
function seedInitialData() {
  if (conversationsStore.size > 0) return;

  const mock1Transcript = [
    { role: 'assistant', content: 'Hi there! I am your AI Intake Specialist. Tell me about the software you want to build?' },
    { role: 'user', content: 'We own a chain of 4 gourmet bakeries. We are spending hours every day tracking ingredients and stock manually on spreadsheets.' },
    { role: 'assistant', content: 'I understand. What key features do you need in Version 1.0 to automate this?' },
    { role: 'user', content: 'We need real-time inventory tracking, low-stock threshold alerts via SMS, supplier purchase order management, and multi-location dashboard.' },
    { role: 'assistant', content: 'Who will be the primary users accessing this system?' },
    { role: 'user', content: 'Store Managers at each bakery location and a Super Admin account for myself and our CFO.' },
    { role: 'assistant', content: 'Are there any third-party tools or payment systems we should integrate with?' },
    { role: 'user', content: 'Yes, we use Square for POS at the counters and QuickBooks for accounting. We want sales from Square to automatically deduct inventory.' },
    { role: 'assistant', content: 'What is your target launch timeline and budget?' },
    { role: 'user', content: 'We want to launch an MVP in 8 weeks before the holiday season rush.' }
  ];

  const srs1 = extractRequirementsFromTranscript(mock1Transcript, {
    conversation_id: 'eigi-call-8f92a11b',
    client_name: 'Sarah Jenkins (Artisan Bakery Co.)',
    conversation_duration: 215,
    telephony_provider: 'eigi.ai Telephony Edge',
    to_mobile_number: '+1 (415) 892-3041'
  });
  srs1.htmlContent = generateSrsHtmlDocument(srs1);
  conversationsStore.set(srs1.documentId, srs1);

  const mock2Transcript = [
    { role: 'assistant', content: 'Hello! I am your AI Software Requirement Specialist. What project can we help you spec out today?' },
    { role: 'user', content: 'We operate a multi-specialty dental clinic and need a telehealth and appointment scheduling portal for patients.' },
    { role: 'assistant', content: 'That sounds great! What are the primary features needed for patient self-service?' },
    { role: 'user', content: 'Online calendar booking with automated SMS reminders, video consultation room, medical history form upload, and credit card copay billing.' },
    { role: 'assistant', content: 'Are there specific security or HIPAA compliance rules we must enforce?' },
    { role: 'user', content: 'Yes, full HIPAA compliance, encrypted video calls, and role-based access for Dentists, Receptionists, and Patients.' }
  ];

  const srs2 = extractRequirementsFromTranscript(mock2Transcript, {
    conversation_id: 'eigi-call-3c441b80',
    client_name: 'Dr. Marcus Vance (SmileCare Clinic)',
    conversation_duration: 310,
    telephony_provider: 'eigi.ai Telephony Edge',
    to_mobile_number: '+1 (212) 555-0198'
  });
  srs2.htmlContent = generateSrsHtmlDocument(srs2);
  conversationsStore.set(srs2.documentId, srs2);
}

// Seed data on module load
seedInitialData();

export function saveConversation(srsData) {
  conversationsStore.set(srsData.documentId, srsData);
}

export function getConversationById(docId) {
  return conversationsStore.get(docId);
}

/**
 * GET /api/conversations
 * List all ingested requirement calls
 */
router.get('/', (req, res) => {
  const list = Array.from(conversationsStore.values()).map(item => ({
    documentId: item.documentId,
    createdAt: item.createdAt,
    eigiConversationId: item.eigiConversationId,
    clientName: item.clientName,
    projectTitle: item.projectTitle,
    callDuration: item.callDuration,
    telephonyProvider: item.telephonyProvider,
    featureCount: item.functionalRequirements.reduce((acc, m) => acc + m.requirements.length, 0),
    recordingUrl: item.recordingUrl
  }));

  res.json({ status: 'success', count: list.length, data: list });
});

/**
 * GET /api/conversations/:id
 * Get full SRS JSON data
 */
router.get('/:id', (req, res) => {
  const doc = conversationsStore.get(req.params.id);
  if (!doc) {
    return res.status(404).json({ status: 'error', message: 'Document not found' });
  }
  res.json({ status: 'success', data: doc });
});

/**
 * GET /api/conversations/:id/html
 * Render standalone SRS HTML document for iframe or PDF download
 */
router.get('/:id/html', (req, res) => {
  const doc = conversationsStore.get(req.params.id);
  if (!doc) {
    return res.status(404).send('<h2>Document not found</h2>');
  }
  res.setHeader('Content-Type', 'text/html');
  res.send(doc.htmlContent || generateSrsHtmlDocument(doc));
});

/**
 * POST /api/conversations/synthesize
 * Manual workbench endpoint to paste any transcript text and generate SRS document
 */
router.post('/synthesize', (req, res) => {
  const { transcript, clientName, projectType } = req.body;

  if (!transcript || transcript.trim().length === 0) {
    return res.status(400).json({ status: 'error', message: 'Transcript text is required' });
  }

  const srsData = extractRequirementsFromTranscript(transcript, {
    client_name: clientName || 'Manual Workbench Client',
    project_type: projectType || undefined,
    conversation_id: `eigi-manual-${Date.now()}`,
    conversation_duration: 180,
    telephony_provider: 'eigi.ai Workbench Sandbox'
  });

  const htmlContent = generateSrsHtmlDocument(srsData);
  srsData.htmlContent = htmlContent;

  saveConversation(srsData);

  res.json({
    status: 'success',
    documentId: srsData.documentId,
    data: srsData
  });
});

export default router;
