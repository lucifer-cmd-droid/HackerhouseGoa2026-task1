import React, { useEffect, useRef, useState } from 'react';
import { Download, Share2, Copy, RefreshCw, Check, User, Code, Award, Hash, Palette, Shuffle, Move } from 'lucide-react';
import confetti from 'canvas-confetti';
import { renderFormatBCanvas } from '../utils/canvasRenderer';
import { getRandomTitle, SAMPLE_STACKS, generateBadgeId } from '../utils/cyberTitles';

export function FormatBBadge({
  imageSrc,
  zoom,
  panX,
  panY,
  onPanChange,
  onTriggerLoading
}) {
  const canvasRef = useRef(null);
  
  // Inputs state with Student Founder / CEO default
  const [name, setName] = useState('Selvamani');
  const [stack, setStack] = useState('CyberSecurity / Python');
  const [title, setTitle] = useState('Vikselora CEO');
  const [badgeId, setBadgeId] = useState(() => generateBadgeId());
  const [theme, setTheme] = useState('teal');
  
  const [copied, setCopied] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, startPanX: 0, startPanY: 0 });

  // Render canvas on state updates
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';

    if (imageSrc) {
      img.src = imageSrc;
      img.onload = () => {
        renderFormatBCanvas(canvas, img, { name, stack, title, badgeId, zoom, panX, panY, theme });
      };
    } else {
      renderFormatBCanvas(canvas, null, { name, stack, title, badgeId, zoom, panX, panY, theme });
    }
  }, [imageSrc, name, stack, title, badgeId, zoom, panX, panY, theme]);

  // Interactive mouse / touch drag to pan
  const handleMouseDown = (e) => {
    setIsMouseDown(true);
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    dragStartRef.current = { x: clientX, y: clientY, startPanX: panX, startPanY: panY };
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const dx = clientX - dragStartRef.current.x;
    const dy = clientY - dragStartRef.current.y;
    onPanChange(dragStartRef.current.startPanX + dx * 2, dragStartRef.current.startPanY + dy * 2);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  // Title Shuffle Handler (Strictly NO Emojis)
  const handleShuffleTitle = () => {
    const newTitle = getRandomTitle(title);
    setTitle(newTitle);
  };

  const handleRegenerateId = () => {
    setBadgeId(generateBadgeId());
  };

  // Instant High-Res PNG Card Download (1200x630px)
  const handleDownload = () => {
    onTriggerLoading("Building 1200x630 Official ID Card...");
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `HH_Goa_2026_Badge_${name.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#14b8a6', '#a855f7', '#ec4899', '#eab308']
      });
    }, 400);
  };

  // Copy Image to Clipboard
  const handleCopyClipboard = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (blob) {
          await navigator.clipboard.write([
            new ClipboardItem({ [blob.type]: blob })
          ]);
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        }
      });
    } catch (err) {
      console.warn('Direct image copy fallback:', err);
    }
  };

  // Share to X Intent (Strictly NO Emojis)
  const handleShareToX = () => {
    const text = encodeURIComponent("Got my official badge for HH Goa 2026! Let's ship some code. #FrameInGoa");
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-5 p-5 glass-panel rounded-2xl border border-white/10 shadow-glass">
      
      {/* Component Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono text-[#a855f7] uppercase tracking-widest block mb-0.5">
            Format B // Event Badge
          </span>
          <h2 className="text-lg font-bold font-display text-white">
            Builder ID Card Generator
          </h2>
        </div>
        <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
          1200 x 630px
        </span>
      </div>

      {/* Inputs & Customization Form */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
        
        {/* Full Name */}
        <div>
          <label className="text-xs font-mono text-gray-300 mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#14b8a6]" />
            Full Name:
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex Rivera"
            className="w-full bg-[#121217] border border-white/10 focus:border-[#14b8a6] rounded-lg px-3 py-2 text-xs font-mono text-white outline-none transition-all"
          />
        </div>

        {/* Primary Stack / Role */}
        <div>
          <label className="text-xs font-mono text-gray-300 mb-1.5 flex items-center gap-1.5">
            <Code className="w-3.5 h-3.5 text-[#a855f7]" />
            Primary Stack / Role:
          </label>
          <input
            type="text"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            placeholder="e.g. AI Architect // Rust"
            className="w-full bg-[#121217] border border-white/10 focus:border-[#a855f7] rounded-lg px-3 py-2 text-xs font-mono text-white outline-none transition-all"
          />
        </div>

        {/* Builder Title with Interactive Shuffle Button */}
        <div className="sm:col-span-2">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-mono text-gray-300 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-purple-400" />
              Builder Title:
            </label>
            <button
              onClick={handleShuffleTitle}
              className="flex items-center gap-1.5 text-xs font-mono text-[#a855f7] hover:text-purple-300 bg-purple-500/10 hover:bg-purple-500/20 px-2.5 py-1 rounded-lg border border-purple-500/30 transition-all active:scale-95"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle</span>
            </button>
          </div>
          
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Student Founder / CEO"
            className="w-full bg-[#121217] border border-white/10 focus:border-[#a855f7] rounded-lg px-3 py-2 text-xs font-mono text-purple-300 font-bold outline-none"
          />
        </div>

        {/* Quick Preset Stack Chips */}
        <div className="sm:col-span-2 flex flex-wrap gap-1.5 pt-1">
          <span className="text-[11px] font-mono text-gray-500 self-center mr-1">Presets:</span>
          {SAMPLE_STACKS.slice(0, 4).map((s) => (
            <button
              key={s}
              onClick={() => setStack(s)}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-teal-300 border border-white/10 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Badge ID Generator */}
        <div className="flex items-center justify-between sm:col-span-2 pt-2 border-t border-white/10">
          <div className="flex items-center gap-2">
            <Hash className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-xs font-mono text-gray-400">Badge ID:</span>
            <span className="text-xs font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded border border-white/10">
              {badgeId}
            </span>
            <button
              onClick={handleRegenerateId}
              className="p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white"
              title="Generate new ID"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>

      {/* Live Canvas Preview with Drag-to-Pan */}
      <div className="relative group flex items-center justify-center p-2 rounded-xl bg-black/40 border border-white/10 overflow-hidden">
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleMouseDown}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseUp}
          className="w-full max-w-[560px] aspect-[1200/630] rounded-lg shadow-2xl cursor-grab active:cursor-grabbing transition-transform"
        />

        <div className="absolute top-4 right-4 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-sm border border-white/20 text-[11px] font-mono text-purple-300">
            <Move className="w-3 h-3 text-[#a855f7]" />
            Drag to pan avatar
          </div>
        </div>
      </div>

      {/* Actions: Download & Share */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        
        {/* Instant Download Button */}
        <button
          onClick={handleDownload}
          className="w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm font-display flex items-center justify-center gap-2 cyber-button-purple shadow-glow-purple"
        >
          <Download className="w-4 h-4" />
          Download Builder Card (PNG)
        </button>

        {/* Share to X Button */}
        <button
          onClick={handleShareToX}
          className="w-full sm:w-auto py-3 px-4 rounded-xl font-bold text-xs sm:text-sm font-display flex items-center justify-center gap-2 cyber-button-teal shrink-0"
        >
          <Share2 className="w-4 h-4" />
          Share to X
        </button>

        {/* Copy Image Button */}
        <button
          onClick={handleCopyClipboard}
          className="w-full sm:w-auto p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all text-xs font-mono flex items-center justify-center gap-1.5 shrink-0"
          title="Copy Image to Clipboard"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#14b8a6]" />
              <span className="text-[#14b8a6]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </>
          )}
        </button>

      </div>

    </div>
  );
}
