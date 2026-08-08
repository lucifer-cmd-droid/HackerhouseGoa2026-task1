import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { FormatAPFP } from './components/FormatAPFP';
import { FormatBBadge } from './components/FormatBBadge';
import { LoadingOverlay } from './components/LoadingOverlay';
import { SAMPLE_AVATARS } from './utils/sampleAvatars';
import { Sparkles, ShieldCheck, ExternalLink } from 'lucide-react';

export function App() {
  // Shared Image & Control state
  const [imageSrc, setImageSrc] = useState(SAMPLE_AVATARS[0].url);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);

  // Loading overlay state
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Generating Previews...');

  // Mobile active format view state
  const [activeTab, setActiveTab] = useState('both');

  const triggerLoading = (msg = 'Generating Previews...') => {
    setLoadingMessage(msg);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  const handleImageChange = (newSrc) => {
    triggerLoading('Processing Photo Matrix...');
    setImageSrc(newSrc);
  };

  const handlePanChange = (newPanX, newPanY) => {
    setPanX(newPanX);
    setPanY(newPanY);
  };

  const handleResetPosition = () => {
    setZoom(1);
    setPanX(0);
    setPanY(0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#14b8a6] selection:text-black">
      
      {/* Navbar with hhgoa.com link */}
      <Header />

      {/* Cybernetic Loading Overlay */}
      <LoadingOverlay isVisible={isLoading} message={loadingMessage} />

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-10 flex flex-col gap-8">
        
        {/* Announcement Banner */}
        <div className="relative overflow-hidden glass-panel p-5 sm:p-6 rounded-2xl border border-teal-500/20 bg-gradient-to-r from-[#14b8a6]/10 via-[#a855f7]/10 to-[#ec4899]/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[#14b8a6]/20 text-[#14b8a6] border border-[#14b8a6]/40">
                  HH Goa 2026 Shortlisting Task
                </span>
                <span className="text-xs font-mono text-purple-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Instant Local Engine
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-display text-white">
                Frame & ID Card Builder Dashboard
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-mono mt-1">
                Customize your X PFP Overlay and Builder Badge in seconds. Zero server delays.
              </p>
            </div>

            {/* Format View Toggles */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/10 shrink-0">
              {[
                { id: 'both', label: 'Side-by-Side' },
                { id: 'formatA', label: 'Format A (PFP)' },
                { id: 'formatB', label: 'Format B (ID Card)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#14b8a6]/20 text-[#14b8a6] border border-[#14b8a6]/40 font-bold shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dashboard Split View Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* STEP 1: Inputs & Photo (Left Panel) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <ImageUploader
              imageSrc={imageSrc}
              onImageChange={handleImageChange}
              zoom={zoom}
              onZoomChange={setZoom}
              panX={panX}
              panY={panY}
              onPanChange={handlePanChange}
              onResetPosition={handleResetPosition}
            />

            {/* Feature Guarantee Card */}
            <div className="p-5 glass-panel rounded-2xl border border-white/10 text-xs font-mono text-gray-400 space-y-2.5">
              <div className="flex items-center gap-2 text-white font-bold font-display text-sm">
                <ShieldCheck className="w-4 h-4 text-[#14b8a6]" />
                Client-Side Security Guarantee
              </div>
              <p>
                Your images are processed 100% locally in your browser DOM. No photos or data are uploaded to external servers or cloud storage.
              </p>
            </div>
          </div>

          {/* STEP 2: Live Previews (Right Panel) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* Format A */}
            {(activeTab === 'both' || activeTab === 'formatA') && (
              <FormatAPFP
                imageSrc={imageSrc}
                zoom={zoom}
                panX={panX}
                panY={panY}
                onPanChange={handlePanChange}
                onTriggerLoading={triggerLoading}
              />
            )}

            {/* Format B */}
            {(activeTab === 'both' || activeTab === 'formatB') && (
              <FormatBBadge
                imageSrc={imageSrc}
                zoom={zoom}
                panX={panX}
                panY={panY}
                onPanChange={handlePanChange}
                onTriggerLoading={triggerLoading}
              />
            )}

          </div>

        </div>

      </main>

      {/* Sleek Cyber Footer */}
      <footer className="w-full glass-panel border-t border-white/10 py-6 mt-12 px-4 text-center text-xs font-mono text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-gray-400">
            <span>HH GOA 2026 // BUILDER DASHBOARD</span>
            <span>•</span>
            <span className="text-[#14b8a6]">#FrameInGoa</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://hhgoa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a855f7] hover:text-purple-300 transition-colors flex items-center gap-1"
            >
              <span>hhgoa.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <span>Coastal Hacker House • Goa, India</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
