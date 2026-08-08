import React, { useRef, useState } from 'react';
import { Download, Share2, Copy, RefreshCw, Check, User, Code, Hash } from 'lucide-react';
import confetti from 'canvas-confetti';
import { toPng, toBlob } from 'html-to-image';
import { BadgeCanvas } from './BadgeCanvas';
import { getRandomTitle, SAMPLE_STACKS, generateBadgeId } from '../utils/cyberTitles';

export function FormatBBadge({ imageSrc, onTriggerLoading }) {
  const badgeRef = useRef(null);

  const [name, setName] = useState('Selvamani');
  const [stack, setStack] = useState('AI Researcher // Rust');
  const [title, setTitle] = useState('Student Founder & AI Researcher');
  const [badgeId, setBadgeId] = useState(() => generateBadgeId());
  const [copied, setCopied] = useState(false);

  const handleRegenerateId = () => {
    setBadgeId(generateBadgeId());
  };

  const handleShuffleTitle = () => {
    setTitle(getRandomTitle(title));
  };

  const handleDownload = async () => {
    if (!badgeRef.current) return;
    onTriggerLoading('Generating high-res badge export...');

    try {
      const dataUrl = await toPng(badgeRef.current, {
        width: 1200,
        height: 630,
        pixelRatio: 2,
        cacheBust: true
      });

      const link = document.createElement('a');
      link.download = `HH_Goa_2026_Badge_${name.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#34d399', '#10b981', '#a855f7', '#ec4899']
      });
    } catch (err) {
      console.warn('Download error:', err);
    }
  };

  const handleCopyClipboard = async () => {
    if (!badgeRef.current) return;

    try {
      const blob = await toBlob(badgeRef.current, {
        width: 1200,
        height: 630,
        pixelRatio: 2,
        cacheBust: true
      });

      if (blob) {
        await navigator.clipboard.write([
          new ClipboardItem({ [blob.type]: blob })
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (err) {
      console.warn('Clipboard copy error:', err);
    }
  };

  const handleShareToX = () => {
    const text = encodeURIComponent('Got my official badge for HH Goa 2026! Let\'s ship some code. #FrameInGoa');
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-5 p-5 glass-panel rounded-2xl border border-[#0f381e]/20 shadow-[0_24px_120px_rgba(0,0,0,0.25)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#34d399] block mb-1">
            Format B // Builder ID Card
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Builder Badge Generator
          </h2>
        </div>
        <div className="rounded-full bg-[#0f381e]/90 px-4 py-2 text-xs font-semibold text-[#34d399] border border-[#34d399]/20">
          1200 x 630 px • High resolution
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 p-4 rounded-3xl bg-[#064e3b]/80 border border-[#34d399]/20">
        <div className="space-y-3">
          <label className="text-xs font-mono uppercase tracking-[0.25em] text-[#a6f3d3] block">
            Full Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Selvamani"
            className="badge-input"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-mono uppercase tracking-[0.25em] text-[#a6f3d3] block">
              Builder Title
            </label>
            <button
              onClick={handleShuffleTitle}
              className="text-[11px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-[#34d399]/30 bg-[#0f381e]/80 text-[#34d399] hover:bg-[#14b8a6]/10 transition"
            >
              Shuffle
            </button>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Student Founder & AI Researcher"
            className="badge-input"
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-mono uppercase tracking-[0.25em] text-[#a6f3d3] block">
            Primary Stack / Role
          </label>
          <input
            type="text"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            placeholder="AI Researcher // Rust"
            className="badge-input"
          />
        </div>

        <div className="xl:col-span-3 flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#a6f3d3]">Quick Roles:</span>
          {SAMPLE_STACKS.slice(0, 4).map((s) => (
            <button
              key={s}
              onClick={() => setStack(s)}
              className="text-[10px] font-mono uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#0f381e]/80 text-[#d4fdd4] border border-[#34d399]/20 hover:bg-[#14b8a6]/15 transition"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="xl:col-span-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-[#34d399]/20">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#9ee8d2]">
              Builder ID
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0f381e] px-4 py-2 text-sm font-semibold text-[#ecfdf5] border border-[#34d399]/30">
              <Hash className="w-3.5 h-3.5 text-[#34d399]" />
              {badgeId}
            </div>
          </div>

          <button onClick={handleRegenerateId} className="cyber-button-teal w-full sm:w-auto">
            <RefreshCw className="w-4 h-4" />
            Regenerate ID
          </button>
        </div>
      </div>

      <div className="badge-canvas-wrapper mx-auto overflow-hidden rounded-[32px] border border-[#34d399]/15 bg-[#021b17] shadow-[0_26px_96px_rgba(0,0,0,0.32)]">
        <BadgeCanvas
          ref={badgeRef}
          name={name}
          stack={stack}
          title={title}
          badgeId={badgeId}
          imageSrc={imageSrc}
        />
      </div>

      <div className="mt-3 rounded-[24px] border border-[#234436] bg-[#0a2b22] px-5 py-4 text-center text-sm text-[#98f5d8] tracking-[0.12em] uppercase shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
        Export size: 1200 x 630 px ・ dynamic QR payload & fixed badge layout
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button onClick={handleDownload} className="cyber-button-teal w-full sm:col-span-2">
          <Download className="w-4 h-4" />
          Download Badge PNG
        </button>

        <button onClick={handleShareToX} className="cyber-button-purple w-full">
          <Share2 className="w-4 h-4" />
          Share to X
        </button>

        <button onClick={handleCopyClipboard} className="w-full sm:col-span-2 py-3 rounded-xl border border-[#34d399]/20 bg-[#021f18] text-[#d8f5e3] text-sm font-mono uppercase tracking-[0.15em] transition hover:bg-[#0f4c36]">
          {copied ? (
            <span className="flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-[#34d399]" />
              Copied
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Copy className="w-4 h-4" />
              Copy Badge
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
