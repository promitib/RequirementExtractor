import React from 'react';
import { X, Download, Printer, ExternalLink, Sparkles } from 'lucide-react';

export default function PdfPreviewModal({ docId, onClose }) {
  if (!docId) return null;

  const iframeUrl = `/api/conversations/${docId}/html`;

  const handlePrint = () => {
    const iframe = document.getElementById('srs-pdf-iframe');
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-5xl h-[90vh] rounded-2xl flex flex-col overflow-hidden border border-slate-700/80 shadow-2xl">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-heading">
                Software Requirements Specification (SRS PDF Preview)
              </h2>
              <p className="text-xs text-slate-400 font-mono">Document ID: {docId}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <a
              href={iframeUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 rounded-lg transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open Full Screen
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-all ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Embedded PDF/HTML Document */}
        <div className="flex-1 bg-white relative">
          <iframe
            id="srs-pdf-iframe"
            src={iframeUrl}
            title="SRS Document Viewer"
            className="w-full h-full border-0"
          />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Synthesized from eigi.ai voice intake call transcript • IEEE 830 Standard Format</span>
          <span className="text-cyan-400 font-medium">Ready for Engineering Team Review</span>
        </div>

      </div>
    </div>
  );
}
