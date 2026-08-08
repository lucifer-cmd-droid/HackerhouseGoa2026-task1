import React from 'react';
import { Cpu } from 'lucide-react';

export function LoadingOverlay({ isVisible, message = "Generating Previews..." }) {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-all duration-300">
      <div className="flex flex-col items-center gap-6 p-8 rounded-2xl glass-panel-glow max-w-sm w-full mx-4 text-center">
        
        {/* Cybernetic Multi-Ring Glowing Loader */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          {/* Outer Electric Teal Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#14b8a6] border-r-[#14b8a6]/40 animate-spin" />
          
          {/* Middle Neon Purple Ring */}
          <div className="absolute inset-2 rounded-full border-4 border-transparent border-b-[#a855f7] border-l-[#a855f7]/40 animate-spin-reverse" />
          
          {/* Inner Accent Ring */}
          <div className="absolute inset-4 rounded-full border-2 border-transparent border-t-white/60 animate-pulse" />

          {/* Central Cyber CPU Icon */}
          <Cpu className="w-8 h-8 text-[#14b8a6] animate-bounce" />
        </div>

        {/* Status Text & Indicator */}
        <div>
          <h3 className="text-lg font-bold font-display text-white tracking-wide">
            {message}
          </h3>
          <p className="text-xs font-mono text-teal-400/80 mt-1 animate-pulse">
            Processing local client canvas • High Resolution
          </p>
        </div>

        {/* Progress Bar Shimmer */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#14b8a6] via-[#a855f7] to-[#14b8a6] animate-shimmer" />
        </div>

      </div>
    </div>
  );
}
