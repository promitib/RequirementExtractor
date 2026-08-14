import React, { useState } from 'react';
import { Sparkles, FileText, Play, CheckCircle2, ArrowRight, Code } from 'lucide-react';

export default function Workbench({ onViewPdf }) {
  const [clientName, setClientName] = useState('David Miller (Metro Logistics)');
  const [projectType, setProjectType] = useState('Real-Time Fleet & Dispatch Portal');
  const [transcript, setTranscript] = useState(`Agent: Hi David! I am your AI Intake Specialist. Could you tell me about the software you want to build?
User: We operate a regional logistics fleet with 45 delivery vans. Right now dispatchers call drivers on the phone to give them dropoff routes.
Agent: Got it. What core features do you need in Version 1.0 to streamline this?
User: We need real-time GPS tracking of drivers on an interactive map, automated dispatch assignment, driver mobile app to mark packages delivered with photo proof, and automated SMS alerts to customers when the driver is 10 minutes away.
Agent: Perfect! Who will be using this system?
User: Dispatch Managers on desktop web, Drivers on mobile (iOS/Android), and Customers receiving tracking links via SMS.
Agent: Are there third-party tools or APIs we need to integrate?
User: Yes, Google Maps API for routing, Twilio for SMS, and Stripe for delivery invoice payment.
Agent: What is your estimated launch timeline?
User: We want an MVP deployed in 6 weeks.`);

  const [synthesizing, setSynthesizing] = useState(false);
  const [resultDocId, setResultDocId] = useState(null);

  const handleSynthesize = async () => {
    if (!transcript.trim()) return;
    setSynthesizing(true);
    setResultDocId(null);

    try {
      const res = await fetch('/api/conversations/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript,
          clientName,
          projectType
        })
      });
      const data = await res.json();
      if (data.status === 'success') {
        setResultDocId(data.documentId);
        onViewPdf(data.documentId);
      }
    } catch (err) {
      console.error('Synthesis error:', err);
    } finally {
      setSynthesizing(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-8 border border-purple-500/30 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-extrabold text-white font-heading">
            eigi.ai Transcript Sandbox & SRS Builder
          </h2>
        </div>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          Test requirements extraction instantly! Paste any spoken call transcript below to convert raw conversational audio transcripts into an engineer-ready Software Requirements Specification PDF.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Form Inputs & Transcript Area */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Client / Business Owner Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Project Title / Domain
                </label>
                <input
                  type="text"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Raw eigi.ai Call Transcript Log
                </label>
                <span className="text-[11px] text-slate-500">Multi-Turn Dialogue Format</span>
              </div>
              <textarea
                rows={12}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Paste call transcript here..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 leading-relaxed"
              />
            </div>

            <button
              onClick={handleSynthesize}
              disabled={synthesizing}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-extrabold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 rounded-xl shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.01] disabled:opacity-50"
            >
              {synthesizing ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin text-cyan-300" />
                  Synthesizing Requirements into SRS PDF...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-emerald-300" />
                  Synthesize Requirements & Generate PDF
                </>
              )}
            </button>

          </div>

        </div>

        {/* Right Column: Information & Processing Pipeline */}
        <div className="space-y-6">
          
          <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              SRS Extraction Pipeline
            </h3>
            
            <div className="space-y-3 text-xs text-slate-300">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="font-bold text-cyan-400 mb-1">1. Noise & Filler Filter</div>
                <p className="text-slate-400">Cleans conversational tangents, greetings, and filler words.</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="font-bold text-purple-400 mb-1">2. IEEE 830 Mapping</div>
                <p className="text-slate-400">Extracts personas, modules, API integrations, and SLA constraints.</p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="font-bold text-emerald-400 mb-1">3. Vector PDF Compilation</div>
                <p className="text-slate-400">Generates formatted multi-page PDF document with tables & badges.</p>
              </div>
            </div>
          </div>

          {resultDocId && (
            <div className="glass-panel rounded-2xl p-6 border border-emerald-500/40 bg-emerald-500/5 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-sm font-bold text-white">SRS Document Ready!</h4>
              <button
                onClick={() => onViewPdf(resultDocId)}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-lg transition-all"
              >
                <FileText className="w-4 h-4" />
                View Generated PDF Document
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
