import React from 'react';
import { FileText, Clock, Phone, Layers, Play, CheckCircle2, ExternalLink, Download } from 'lucide-react';

export default function CallCard({ call, onViewPdf, onDownloadPdf }) {
  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-6 relative overflow-hidden group">
      
      {/* Decorative gradient corner */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/10 via-purple-500/5 to-transparent rounded-bl-full pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> SRS Synthesized
            </span>
            <span className="text-xs text-slate-500 font-mono">
              ID: {call.documentId}
            </span>
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
            {call.projectTitle}
          </h3>
          
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              {call.clientName}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-500" />
              {call.callDuration}
            </span>
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              {call.featureCount || 8} Modules Spec'd
            </span>
          </div>
        </div>

        {/* Primary PDF Action Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onViewPdf(call.documentId)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02]"
          >
            <FileText className="w-4 h-4" />
            View PDF SRS Document
          </button>
          
          <button
            onClick={() => onDownloadPdf(call.documentId)}
            title="Download PDF"
            className="p-2.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Audio & eigi Telephony Footer */}
      <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span>Provider: <strong className="text-slate-300">{call.telephonyProvider || 'eigi.ai Telephony'}</strong></span>
        </div>
        <div className="font-mono text-[11px] text-slate-500">
          eigi ID: {call.eigiConversationId}
        </div>
      </div>

    </div>
  );
}
