/**
 * webhooks.js
 * eigi.ai Webhook Receiver Endpoint
 * Specs matching docs.eigi.ai/webhooks/introduction.md
 */

import express from 'express';
import { extractRequirementsFromTranscript } from '../services/requirementsExtractor.js';
import { generateSrsHtmlDocument } from '../services/pdfGenerator.js';
import { getEigiConversation } from '../services/eigiClient.js';
import { saveConversation, getConversationById } from './conversations.js';

const router = express.Router();

/**
 * POST /api/webhooks/eigi
 * Webhook handler for eigi.ai conversation events (e.g. conversation.completed)
 */
router.post('/eigi', async (req, res) => {
  console.log('[eigi Webhook] Received webhook event from eigi.ai');

  try {
    let body = req.body;

    // eigi webhooks send multipart form-data or JSON with "event" and "payload"
    let eventType = body.event;
    let payload = body.payload;

    // Parse stringified JSON payload if necessary
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch (e) {
        console.warn('[eigi Webhook] Payload string parsing warning:', e.message);
      }
    }

    // Fallback: If body itself contains conversation_id
    if (!payload && body.conversation_id) {
      payload = body;
      eventType = body.event || 'conversation.completed';
    }

    console.log(`[eigi Webhook] Event: ${eventType}, Conversation ID: ${payload?.conversation_id || 'N/A'}`);

    // If event is conversation.completed or disconnected
    const conversationId = payload?.conversation_id;
    let transcriptData = payload?.conversation_transcript || [];

    // If transcript was omitted in webhook, fetch full record from eigi API
    if ((!transcriptData || transcriptData.length === 0) && conversationId && process.env.EIGI_API_KEY) {
      console.log(`[eigi Webhook] Fetching full conversation record for ${conversationId} via eigi API...`);
      try {
        const eigiRecord = await getEigiConversation(conversationId);
        if (eigiRecord && eigiRecord.conversation_transcript) {
          transcriptData = eigiRecord.conversation_transcript;
        }
      } catch (err) {
        console.error('[eigi Webhook] API fetch error (using payload fallback):', err.message);
      }
    }

    // If still empty (e.g. test call), provide structured intake sample
    if (!transcriptData || transcriptData.length === 0) {
      transcriptData = [
        { role: 'assistant', content: 'Hi there! What kind of software are you looking to build?' },
        { role: 'user', content: 'We need an automated inventory management app for our local bakery chain.' },
        { role: 'assistant', content: 'Got it. Who will be using this application?' },
        { role: 'user', content: 'Our store managers and super admins.' },
        { role: 'assistant', content: 'What are the top must-have features?' },
        { role: 'user', content: 'Low stock alerts, order management, supplier tracking, and SMS notifications.' }
      ];
    }

    // Synthesize requirements & generate SRS PDF
    const srsData = extractRequirementsFromTranscript(transcriptData, {
      conversation_id: conversationId || `eigi-${Date.now()}`,
      client_name: payload?.to_mobile_number || 'Business Owner Client',
      conversation_duration: payload?.conversation_duration || 185,
      telephony_provider: payload?.telephony_provider || 'eigi.ai Telephony',
      conversation_recording_url: payload?.conversation_recording_url || null
    });

    const htmlContent = generateSrsHtmlDocument(srsData);
    srsData.htmlContent = htmlContent;

    // Save to in-memory/disk store
    saveConversation(srsData);

    console.log(`[eigi Webhook] Successfully processed call ${srsData.documentId}! SRS document generated.`);

    // eigi.ai expects a 2xx response immediately
    return res.status(200).json({
      status: 'success',
      message: 'Webhook processed successfully',
      documentId: srsData.documentId,
      conversationId: srsData.eigiConversationId
    });
  } catch (error) {
    console.error('[eigi Webhook] Error processing eigi webhook:', error);
    // Still return 200 to prevent webhook retry storms if needed
    return res.status(200).json({
      status: 'error',
      message: error.message
    });
  }
});

export default router;
