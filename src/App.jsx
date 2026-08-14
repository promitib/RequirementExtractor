import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Workbench from './pages/Workbench';
import OutboundLauncher from './pages/OutboundLauncher';
import EigiPromptGuide from './components/EigiPromptGuide';
import PdfPreviewModal from './components/PdfPreviewModal';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [previewDocId, setPreviewDocId] = useState(null);

  const handleViewPdf = (docId) => {
    setPreviewDocId(docId);
  };

  const handleDownloadPdf = (docId) => {
    window.open(`/api/conversations/${docId}/html`, '_blank');
  };

  return (
    <div className="min-h-screen pb-16">
      
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'dashboard' && (
          <Dashboard onViewPdf={handleViewPdf} onDownloadPdf={handleDownloadPdf} />
        )}

        {activeTab === 'workbench' && (
          <Workbench onViewPdf={handleViewPdf} />
        )}

        {activeTab === 'launcher' && (
          <OutboundLauncher />
        )}

        {activeTab === 'guide' && (
          <EigiPromptGuide />
        )}
      </main>

      {/* PDF Modal Viewer */}
      {previewDocId && (
        <PdfPreviewModal
          docId={previewDocId}
          onClose={() => setPreviewDocId(null)}
        />
      )}

    </div>
  );
}
