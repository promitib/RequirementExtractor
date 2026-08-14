/**
 * eigiClient.js
 * Official API client wrapper for eigi.ai endpoints as documented in docs.eigi.ai
 */

import fetch from 'node-fetch';

const EIGI_BASE_URL = process.env.EIGI_BASE_URL || 'https://api.eigi.ai/v1/public';
const EIGI_API_KEY = process.env.EIGI_API_KEY || '';

/**
 * Fetch full conversation details by conversation_id from eigi.ai
 * Endpoint: GET https://api.eigi.ai/v1/public/conversations/{conversation_id}
 */
export async function getEigiConversation(conversationId, apiKey = EIGI_API_KEY) {
  if (!apiKey) {
    console.warn('[eigiClient] Warning: No EIGI_API_KEY provided. Returning mock dataset if needed.');
  }

  try {
    const response = await fetch(`${EIGI_BASE_URL}/conversations/${conversationId}`, {
      method: 'GET',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`eigi API error (${response.status}): ${errText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('[eigiClient] Failed to fetch conversation from eigi:', error.message);
    throw error;
  }
}

/**
 * Initiate outbound call via eigi.ai API
 * Endpoint: POST https://api.eigi.ai/v1/public/calls/outbound
 */
export async function initiateEigiOutboundCall({ agentId, phoneNumber, variables = {} }, apiKey = EIGI_API_KEY) {
  try {
    const response = await fetch(`${EIGI_BASE_URL}/calls/outbound`, {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        agent_id: agentId,
        phone_number: phoneNumber,
        variables
      })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`eigi API error (${response.status}): ${err}`);
    }

    return await response.json();
  } catch (error) {
    console.error('[eigiClient] Outbound call trigger failed:', error.message);
    throw error;
  }
}

/**
 * Sync / Create System Prompt in eigi.ai
 * Endpoint: POST https://api.eigi.ai/v1/public/prompts
 */
export async function syncEigiPrompt({ name, content }, apiKey = EIGI_API_KEY) {
  try {
    const response = await fetch(`${EIGI_BASE_URL}/prompts`, {
      method: 'POST',
      headers: {
        'X-API-Key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, content })
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`eigi API prompt sync error (${response.status}): ${err}`);
    }

    return await response.json();
  } catch (error) {
    console.error('[eigiClient] Prompt sync failed:', error.message);
    throw error;
  }
}
