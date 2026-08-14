/**
 * server/index.js
 * Express server entry point for eigi.ai Webhook Receiver & Requirements Generator API
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import webhooksRouter from './routes/webhooks.js';
import conversationsRouter from './routes/conversations.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'eigi-requirements-agent-backend',
    eigiBaseUrl: process.env.EIGI_BASE_URL || 'https://api.eigi.ai/v1/public',
    hasApiKey: Boolean(process.env.EIGI_API_KEY)
  });
});

// API Routes
app.use('/api/webhooks', webhooksRouter);
app.use('/api/conversations', conversationsRouter);

// Start Server
app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 eigi.ai Requirements Generator API Server Running`);
  console.log(`📡 Local API: http://localhost:${PORT}/api/health`);
  console.log(`🔗 Webhook Endpoint: http://localhost:${PORT}/api/webhooks/eigi`);
  console.log(`====================================================`);
});
