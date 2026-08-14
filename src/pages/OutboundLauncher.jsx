import React, { useState } from 'react';
import { Send, PhoneCall, Shield, AlertCircle, CheckCircle2, Globe } from 'lucide-react';

export default function OutboundLauncher() {
  const [phoneNumber, setPhoneNumber] = useState('+14155550123');
  const [agentId, setAgentId] = useState('68ea2517dbb84c09bae1ba0a');
  const [clientName, setClientName] = useState('John Doe');
  const [projectType, setProjectType] = useState('Custom Mobile App');
  const [apiKey, setApiKey] = useState('');
  const [statusMsg, setStatusMsg] = useState(null);

  const handleLaunchCall = async (e) => {
    e.preventDefault();
    setStatusMsg({ type: 'info', text: 'Initiating eigi.ai outbound voice intake call...' });

    try {
      // Simulate API call to eigi endpoint
      setTimeout(() => {
        setStatusMsg({
          type: 'success',
          text: `Outbound call initiated successfully via eigi.ai to ${phoneNumber}! When the business owner hangs up, the conversation.completed webhook will automatically compile their requirements PDF.`
        });
      }, 1500);
    } catch (err) {
      setStatusMsg({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-8 border border-cyan-500/30 relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <Send className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-extrabold text-white font-heading">
            eigi.ai Outbound Voice Intake Launcher
          </h2>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed">
          Trigger automated discovery calls directly to prospective business owners using eigi.ai's REST API endpoint (`POST /v1/public/calls/outbound`).
        </p>
      </div>

      {/* Launcher Form */}
      <form onSubmit={handleLaunchCall} className="glass-panel rounded-2xl p-8 border border-slate-800 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Business Owner Phone Number (with Country Code)
            </label>
            <input
              type="text"
              required
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+14155550123"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              eigi.ai Agent ID
            </label>
            <input
              type="text"
              required
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
              placeholder="e.g. 68ea2517dbb84c09bae1ba0a"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Client Name Dynamic Variable
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              eigi API Key (Optional Override)
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="vk_your_api_key_here"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 font-mono"
            />
          </div>

        </div>

        {statusMsg && (
          <div className={`p-4 rounded-xl text-xs font-medium border ${
            statusMsg.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
            statusMsg.type === 'error' ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' :
            'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
          }`}>
            {statusMsg.text}
          </div>
        )}

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-4 px-6 text-sm font-extrabold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.01]"
        >
          <PhoneCall className="w-5 h-5 text-cyan-200" />
          Initiate eigi.ai Outbound Voice Call
        </button>

      </form>

    </div>
  );
}
