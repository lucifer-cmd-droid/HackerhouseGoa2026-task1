import React, { useRef, useState } from 'react';
import { Download, Share2, Copy, RefreshCw, Check, User, Code, Hash, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { toPng, toBlob } from 'html-to-image';
import { BadgeCanvas } from './BadgeCanvas';
import { SAMPLE_STACKS, generateBadgeId } from '../utils/cyberTitles';

export function FormatBBadge({ onTriggerLoading }) {
  const badgeRef = useRef(null);

  const [name, setName] = useState('Selvamani');
  const [stack, setStack] = useState('AI Researcher // Rust');
  const [title, setTitle] = useState('Student Founder & AI Researcher');
  const [badgeId, setBadgeId] = useState(() => generateBadgeId());
  const [copied, setCopied] = useState(false);

  const handleRegenerateId = () => {
    setBadgeId(generateBadgeId());
  };

  const handleDownload = async () => {
    if (!badgeRef.current) return;

    onTriggerLoading('Building 1200x630 Vintage Badge...');

    try {
      const dataUrl = await toPng(badgeRef.current, {
        width: 1200,
        height: 630,
        pixelRatio: 2,
        cacheBust: true
      });

      const link = document.createElement('a');
      link.download = `HH_Goa_2026_Vintage_Badge_${name.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.52 },
        colors: ['#d6a84b', '#c85f4d', '#6c8c38', '#f6e6b2']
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
    const text = encodeURIComponent('Just created my HH Goa 2026 vintage badge! #FrameInGoa');
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-5 p-5 vintage-panel rounded-2xl border border-[#78623f]/20 shadow-[0_24px_120px_rgba(38,28,8,0.18)]">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono text-[#8b683d] uppercase tracking-[0.22em] block mb-1">
            Format B // Vintage Postcard Badge
          </span>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#2e2f23]">
            Goa Tropical Postcard Generator
          </h2>
        </div>
        <div className="rounded-full bg-[#fff4d5]/90 px-3 py-1 border border-[#d0b56a] text-xs font-semibold text-[#423a20]">
          1200 x 630px • Print-ready
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 p-4 rounded-3xl bg-[#fff8eb]/80 border border-[#c7b07c]/25">
        <div className="space-y-3">
          <label className="text-xs font-mono uppercase tracking-[0.25em] text-[#5f542f] flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-[#b35a2a]" />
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
          <label className="text-xs font-mono uppercase tracking-[0.25em] text-[#5f542f] flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#c17826]" />
            Title / Tagline
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Student Founder & AI Researcher"
            className="badge-input"
          />
        </div>

        <div className="space-y-3">
          <label className="text-xs font-mono uppercase tracking-[0.25em] text-[#5f542f] flex items-center gap-2">
            <Code className="w-3.5 h-3.5 text-[#ba4f78]" />
            Role / Focus
          </label>
          <input
            type="text"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            placeholder="AI Researcher // Builder"
            className="badge-input"
          />
        </div>

        <div className="xl:col-span-3 flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7a6949]">Quick Picks:</span>
          {SAMPLE_STACKS.slice(0, 4).map((s) => (
            <button
              key={s}
              onClick={() => setStack(s)}
              className="text-[10px] font-mono uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[#f5e5b6] text-[#5a4534] border border-[#d4bc7b] hover:bg-[#eedb9c] transition"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="xl:col-span-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-[#d5c292]/40">
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#7c6b45]">Builder ID</div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff1c1] px-4 py-2 text-sm font-semibold text-[#5e4b29] border border-[#d6bf79]">
              <Hash className="w-3.5 h-3.5 text-[#a77d29]" />
              {badgeId}
            </div>
          </div>

          <button onClick={handleRegenerateId} className="vintage-button w-full sm:w-auto">
            <RefreshCw className="w-4 h-4" />
            Regenerate ID
          </button>
        </div>
      </div>

      <div className="badge-canvas-wrapper mx-auto rounded-[32px] overflow-hidden border border-[#e2d6b5]/80 bg-[#fcfaf2] shadow-[0_18px_60px_rgba(0,0,0,0.16)]">
        <BadgeCanvas
          ref={badgeRef}
          name={name}
          stack={stack}
          title={title}
          badgeId={badgeId}
        />
      </div>
      <div className="mt-3 rounded-[24px] border border-[#d9c79e] bg-[#fffaf0] px-5 py-4 text-center text-sm text-[#4e503d] tracking-[0.15em] uppercase shadow-[0_10px_40px_rgba(148,129,85,0.08)]">
        Export size: 1200 x 630 px • preserves fixed layout and text spacing
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button onClick={handleDownload} className="vintage-button w-full sm:col-span-2">
          <Download className="w-4 h-4" />
          Download Vintage Postcard
        </button>

        <button onClick={handleShareToX} className="vintage-button w-full">
          <Share2 className="w-4 h-4" />
          Share to X
        </button>

        <button onClick={handleCopyClipboard} className="vintage-button w-full sm:col-span-2">
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#4b3b16]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copy Image
            </>
          )}
        </button>
      </div>
    </div>
  );
}
