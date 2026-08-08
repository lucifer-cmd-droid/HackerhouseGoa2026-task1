import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, ZoomIn, ZoomOut, RotateCcw, Sliders, AlertCircle, Move, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { SAMPLE_AVATARS } from '../utils/sampleAvatars';

export function ImageUploader({
  imageSrc,
  onImageChange,
  zoom,
  onZoomChange,
  panX,
  panY,
  onPanChange,
  onResetPosition
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (file) => {
    setErrorMessage('');
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'image/gif', 'image/svg+xml'];
    const isExtensionValid = /\.(jpe?g|png|webp|heic|heif|gif|svg)$/i.test(file.name);

    if (!validTypes.includes(file.type) && !isExtensionValid) {
      setErrorMessage('Unsupported file format. Please upload JPG, PNG, WEBP, or HEIC images.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onImageChange(e.target.result);
      onResetPosition();
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  return (
    <div className="flex flex-col gap-5 p-5 glass-panel rounded-2xl border border-white/10 shadow-glass">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Upload className="w-4 h-4 text-[#14b8a6]" />
          <h2 className="text-base font-bold font-display text-white">
            1. Universal Photo Upload
          </h2>
        </div>
        <span className="text-[11px] font-mono text-[#14b8a6] bg-[#14b8a6]/10 px-2.5 py-0.5 rounded border border-[#14b8a6]/30">
          Smart Auto-Fit
        </span>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex flex-col items-center justify-center p-6 sm:p-8 rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer text-center group ${
          isDragging
            ? 'border-[#14b8a6] bg-[#14b8a6]/10 scale-[1.01]'
            : 'border-white/20 bg-white/[0.02] hover:border-[#14b8a6]/60 hover:bg-white/[0.04]'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp, image/heic, image/heif"
          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
          className="hidden"
        />

        <div className="relative mb-3">
          <div className="w-12 h-12 rounded-xl bg-[#14b8a6]/10 flex items-center justify-center border border-[#14b8a6]/30 group-hover:scale-110 transition-transform">
            <ImageIcon className="w-6 h-6 text-[#14b8a6]" />
          </div>
        </div>

        <p className="text-sm font-semibold text-gray-200 mb-1">
          <span className="text-[#14b8a6] underline decoration-dotted">Click to upload</span> or drag and drop photo
        </p>
        <p className="text-xs text-gray-400 font-mono">
          Supports JPG, PNG, WEBP, HEIC • Drag or use pan controls
        </p>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Preset Avatars */}
      <div>
        <label className="text-xs font-mono text-gray-400 mb-2 block">
          Or pick a sample avatar:
        </label>
        <div className="grid grid-cols-3 gap-2">
          {SAMPLE_AVATARS.map((avatar) => (
            <button
              key={avatar.id}
              onClick={() => {
                onImageChange(avatar.url);
                onResetPosition();
              }}
              className="flex items-center gap-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#14b8a6]/50 transition-all text-left text-xs font-mono group"
            >
              <img
                src={avatar.url}
                alt={avatar.name}
                className="w-7 h-7 rounded-full object-cover border border-white/20 group-hover:border-[#14b8a6]"
              />
              <span className="truncate text-gray-300 group-hover:text-white">{avatar.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Fine-Tuning Scale & Pan Controls */}
      <div className="pt-3 border-t border-white/10 flex flex-col gap-4">
        
        {/* Scale Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-gray-300">
            <span className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-[#14b8a6]" />
              Scale Factor: {(zoom * 100).toFixed(0)}%
            </span>
            <button
              onClick={onResetPosition}
              className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-[#14b8a6] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Frame
            </button>
          </div>

          <div className="flex items-center gap-3">
            <ZoomOut className="w-4 h-4 text-gray-400 shrink-0" />
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.05"
              value={zoom}
              onChange={(e) => onZoomChange(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#14b8a6]"
            />
            <ZoomIn className="w-4 h-4 text-[#14b8a6] shrink-0" />
          </div>
        </div>

        {/* Directional Pan Controls */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-gray-300">
            <span className="flex items-center gap-1.5">
              <Move className="w-3.5 h-3.5 text-[#a855f7]" />
              Pan / Reposition Offset:
            </span>
            <span className="text-[11px] text-gray-500 font-mono">
              X: {panX}px | Y: {panY}px
            </span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="grid grid-cols-3 gap-1.5 w-36">
              <div></div>
              <button
                onClick={() => onPanChange(panX, panY - 20)}
                className="p-2 rounded bg-white/5 hover:bg-[#14b8a6]/20 text-gray-300 hover:text-[#14b8a6] flex items-center justify-center border border-white/10 text-xs transition-colors"
                title="Pan Up"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <div></div>

              <button
                onClick={() => onPanChange(panX - 20, panY)}
                className="p-2 rounded bg-white/5 hover:bg-[#14b8a6]/20 text-gray-300 hover:text-[#14b8a6] flex items-center justify-center border border-white/10 text-xs transition-colors"
                title="Pan Left"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <div className="flex items-center justify-center text-[10px] font-mono text-gray-500">
                <Move className="w-3.5 h-3.5 opacity-50" />
              </div>
              <button
                onClick={() => onPanChange(panX + 20, panY)}
                className="p-2 rounded bg-white/5 hover:bg-[#14b8a6]/20 text-gray-300 hover:text-[#14b8a6] flex items-center justify-center border border-white/10 text-xs transition-colors"
                title="Pan Right"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div></div>
              <button
                onClick={() => onPanChange(panX, panY + 20)}
                className="p-2 rounded bg-white/5 hover:bg-[#14b8a6]/20 text-gray-300 hover:text-[#14b8a6] flex items-center justify-center border border-white/10 text-xs transition-colors"
                title="Pan Down"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <div></div>
            </div>
          </div>
          <p className="text-[11px] font-mono text-gray-400 text-center">
            Or drag directly on the canvas preview to pan photo
          </p>
        </div>

      </div>

    </div>
  );
}
