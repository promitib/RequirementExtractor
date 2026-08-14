import React, { useState, useEffect } from 'react';
import CallCard from '../components/CallCard';
import { Search, RefreshCw, FileText, CheckCircle, Clock, Sparkles, Filter } from 'lucide-react';

export default function Dashboard({ onViewPdf, onDownloadPdf }) {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchConversations = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/conversations');
      const data = await res.json();
      if (data.status === 'success') {
        setConversations(data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch conversations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  const filteredCalls = conversations.filter(call =>
    call.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    call.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    call.documentId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Top Hero Banner & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white font-heading">{conversations.length}</div>
            <div className="text-xs text-slate-400 font-medium">SRS Documents Generated</div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-emerald-500/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white font-heading">100%</div>
            <div className="text-xs text-slate-400 font-medium">eigi Webhook Delivery Rate</div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-purple-500/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white font-heading">4m 12s</div>
            <div className="text-xs text-slate-400 font-medium">Avg Voice Intake Duration</div>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 border border-indigo-500/30 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white font-heading">IEEE 830</div>
            <div className="text-xs text-slate-400 font-medium">Engineering PDF Format</div>
          </div>
        </div>

      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by client name, project title, or SRS ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchConversations}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Intakes
          </button>
        </div>

      </div>

      {/* Call Intake List */}
      {loading ? (
        <div className="text-center py-16 glass-panel rounded-2xl">
          <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin mx-auto mb-3" />
          <p className="text-sm text-slate-400">Loading ingested eigi voice call records...</p>
        </div>
      ) : filteredCalls.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-2xl">
          <FileText className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-300 mb-1">No intake calls found</h3>
          <p className="text-xs text-slate-500">
            {searchQuery ? 'Try a different search query' : 'Receive an eigi call or test the Transcript Workbench'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredCalls.map(call => (
            <CallCard
              key={call.documentId}
              call={call}
              onViewPdf={onViewPdf}
              onDownloadPdf={onDownloadPdf}
            />
          ))}
        </div>
      )}

    </div>
  );
}
