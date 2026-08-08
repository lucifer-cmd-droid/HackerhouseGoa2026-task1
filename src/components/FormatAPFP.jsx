import React, { useEffect, useRef, useState } from 'react';
import { Download, Share2, Copy, Check, Layers, Palette, Move } from 'lucide-react';
import confetti from 'canvas-confetti';
import { renderFormatACanvas } from '../utils/canvasRenderer';

export function FormatAPFP({
  imageSrc,
  zoom,
  panX,
  panY,
  onPanChange,
  onTriggerLoading
}) {
  const canvasRef = useRef(null);
  const [theme, setTheme] = useState('teal');
  const [tag, setTag] = useState('BUILDER');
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
        renderFormatACanvas(canvas, img, { zoom, panX, panY, theme, tag });
      };
    } else {
      renderFormatACanvas(canvas, null, { zoom, panX, panY, theme, tag });
    }
  }, [imageSrc, zoom, panX, panY, theme, tag]);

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

  // Download High-Res PNG (1080x1080)
  const handleDownload = () => {
    onTriggerLoading("Preparing 1080x1080 High-Res PFP...");
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `HH_Goa_2026_PFP_${tag}.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#14b8a6', '#a855f7', '#ffffff']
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
    const text = encodeURIComponent("Locked in for HH Goa 2026! Ready to build on the coast. #FrameInGoa");
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-5 p-5 glass-panel rounded-2xl border border-white/10 shadow-glass">
      
      {/* Component Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-mono text-[#14b8a6] uppercase tracking-widest block mb-0.5">
            Format A // Profile Picture
          </span>
          <h2 className="text-lg font-bold font-display text-white">
            X PFP Overlay Frame
          </h2>
        </div>
        <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
          1080 x 1080px
        </span>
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
          className="w-full max-w-[420px] aspect-square rounded-lg shadow-2xl cursor-grab active:cursor-grabbing transition-transform"
        />

        {/* Drag to Pan indicator badge */}
        <div className="absolute top-4 right-4 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-sm border border-white/20 text-[11px] font-mono text-teal-300">
            <Move className="w-3 h-3 text-[#14b8a6]" />
            Drag to pan photo
          </div>
        </div>
      </div>

      {/* Customization Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        
        {/* Theme Glow Picker */}
        <div>
          <label className="text-xs font-mono text-gray-400 mb-2 flex items-center gap-1.5">
            <Palette className="w-3.5 h-3.5 text-[#14b8a6]" />
            Frame Theme Glow:
          </label>
          <div className="flex items-center gap-2">
            {[
              { id: 'teal', label: 'Teal', bg: 'bg-[#14b8a6]' },
              { id: 'purple', label: 'Purple', bg: 'bg-[#a855f7]' },
              { id: 'dual', label: 'Dual', bg: 'bg-gradient-to-r from-[#14b8a6] to-[#a855f7]' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-mono border transition-all flex items-center justify-center gap-1.5 ${
                  theme === t.id
                    ? 'border-white bg-white/10 text-white shadow-lg'
                    : 'border-white/10 bg-white/5 text-gray-400 hover:border-white/30'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${t.bg}`} />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Status Tag */}
        <div>
          <label className="text-xs font-mono text-gray-400 mb-2 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#a855f7]" />
            Badge Status Tag:
          </label>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="w-full bg-[#121217] border border-white/10 focus:border-[#14b8a6] rounded-lg px-3 py-1.5 text-xs font-mono text-white outline-none"
          >
            <option value="BUILDER">BUILDER</option>
            <option value="VIP PASS">VIP PASS</option>
            <option value="SPEAKER">SPEAKER</option>
            <option value="FELLOW">FELLOW</option>
            <option value="HACKER">HACKER</option>
          </select>
        </div>

      </div>

      {/* Actions: Download & Share */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        
        {/* Instant Download Button */}
        <button
          onClick={handleDownload}
          className="w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm font-display flex items-center justify-center gap-2 cyber-button-teal shadow-glow-teal"
        >
          <Download className="w-4 h-4" />
          Download High-Res PFP (PNG)
        </button>

        {/* Share to X Button */}
        <button
          onClick={handleShareToX}
          className="w-full sm:w-auto py-3 px-4 rounded-xl font-bold text-xs sm:text-sm font-display flex items-center justify-center gap-2 cyber-button-purple shrink-0"
        >
          <Share2 className="w-4 h-4" />
          Share to X
        </button>

        {/* Copy to Clipboard */}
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
