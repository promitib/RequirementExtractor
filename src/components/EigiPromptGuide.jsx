import React, { useState } from 'react';
import { Copy, Check, Terminal, Globe, Code, ShieldCheck, FileCode } from 'lucide-react';

export default function EigiPromptGuide() {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedWebhook, setCopiedWebhook] = useState(false);

  const promptContent = `# [Identity]
You are Architect AI, an expert Senior Software Systems Architect and Intake Specialist working for a premier software engineering firm. Your objective is to conduct a friendly, structured, and highly effective discovery call with business owners and clients who want software built for their business.

# [Style & Persona]
- Professional & Friendly: Warm, welcoming, articulate, and confident.
- Active Listener: Acknowledge what the business owner says before moving to the next question.
- Concise for Spoken Dialogue: Keep responses under 2-3 sentences per turn. Never monologue.

# [Core Goals & Interview Checklist]
1. Executive Goal & Problem Statement
2. Target Audience & User Personas
3. Core Functional Requirements & Key Features (MVP)
4. Tech Stack Preferences & Integrations
5. Non-Functional Requirements & Security
6. Budget, Timeline & Target Launch
7. Out of Scope & Edge Cases`;

  const webhookUrl = `${window.location.origin}/api/webhooks/eigi`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(promptContent);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopyWebhook = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopiedWebhook(true);
    setTimeout(() => setCopiedWebhook(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-8 border border-cyan-500/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="flex items-center gap-3 mb-3">
          <FileCode className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-extrabold text-white font-heading">
            Inputting <span className="text-cyan-400">discovery_agent.md</span> into eigi.ai
          </h2>
        </div>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          `eigi.ai` natively accepts Markdown prompt files. Below is your optimized software discovery prompt template and webhook setup guide to connect your voice agent to this automated PDF engine.
        </p>
      </div>

      {/* 3 Input Methods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Method 1: eigi Dashboard */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">1. eigi.ai Dashboard</h3>
          <p className="text-xs text-slate-400 mb-4">
            Log in to <strong>eigi.ai Dashboard → Agent Builder → Prompt Editor</strong> and paste the `.md` content below.
          </p>
          <button
            onClick={handleCopyPrompt}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all"
          >
            {copiedPrompt ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copiedPrompt ? 'Copied Prompt .md!' : 'Copy Prompt Markdown'}
          </button>
        </div>

        {/* Method 2: eigi CLI */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-4">
            <Terminal className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">2. Terminal eigi CLI</h3>
          <p className="text-xs text-slate-400 mb-2">
            Run eigi CLI directly from your terminal to push local `.md` prompt files:
          </p>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-[11px] text-purple-300 mb-2">
            eigi push prompts/discovery_agent.md
          </div>
        </div>

        {/* Method 3: eigi REST API */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white mb-2">3. eigi REST API</h3>
          <p className="text-xs text-slate-400 mb-2">
            Upload programmatically via docs.eigi.ai endpoint:
          </p>
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-[11px] text-emerald-300">
            POST https://api.eigi.ai/v1/public/prompts
          </div>
        </div>

      </div>

      {/* Webhook Configuration Section */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-lg font-bold text-white">eigi.ai Webhook Configuration</h3>
            <p className="text-xs text-slate-400">
              In <strong>eigi.ai Dashboard → Webhooks → Add Destination</strong>, set your HTTPS endpoint:
            </p>
          </div>
          <button
            onClick={handleCopyWebhook}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-all"
          >
            {copiedWebhook ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedWebhook ? 'Copied URL!' : 'Copy Webhook Endpoint'}
          </button>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 flex items-center justify-between">
          <span>{webhookUrl}</span>
          <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            Event: conversation.completed
          </span>
        </div>
      </div>

      {/* Prompt Code View */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileCode className="w-4 h-4 text-cyan-400" />
            prompts/discovery_agent.md Preview
          </h3>
          <button
            onClick={handleCopyPrompt}
            className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1"
          >
            <Copy className="w-3.5 h-3.5" /> Copy Code
          </button>
        </div>

        <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto max-h-96 leading-relaxed">
          {promptContent}
        </pre>
      </div>

    </div>
  );
}
