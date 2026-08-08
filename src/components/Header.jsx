import React, { useState, useEffect } from 'react';
import { ExternalLink, Terminal } from 'lucide-react';

export function Header() {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUptime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-[#34d399]/20 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        
        {/* Sleek Typographic Badge Logo: HH GOA 2026 // BUILDER DASHBOARD */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#34d399]/20 via-[#10b981]/20 to-[#a855f7]/20 border border-[#34d399]/40 shadow-glow-mint">
            <div className="w-5 h-5 flex items-center justify-center text-[#34d399]">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#34d399] animate-ping" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-lg sm:text-xl tracking-wider font-display text-white">
                HH GOA 2026 <span className="cyber-gradient-text">// BUILDER DASHBOARD</span>
              </h1>
              <span className="hidden md:inline-flex items-center text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#34d399]/10 text-[#34d399] border border-[#34d399]/30">
                v2.0
              </span>
            </div>
            <p className="text-xs text-emerald-200/70 font-mono hidden sm:block">
              Frame & ID Card Generator • Instant Client-Side Engine
            </p>
          </div>
        </div>

        {/* Live System Status & External Link Tab to https://hhgoa.com/ */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border border-[#34d399]/20 text-xs font-mono text-emerald-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#34d399]"></span>
            </span>
            <span className="font-semibold text-[#34d399]">System Online</span>
            <span className="text-emerald-800 hidden md:inline">|</span>
            <span className="text-emerald-400/80 hidden md:inline">{formatUptime(uptime)}</span>
          </div>

          {/* External Link Navigation Tab to https://hhgoa.com/ */}
          <a
            href="https://hhgoa.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-[#34d399] hover:text-emerald-200 bg-[#34d399]/10 hover:bg-[#34d399]/20 px-3.5 py-1.5 rounded-full border border-[#34d399]/30 transition-all hover:scale-[1.02]"
          >
            <span>hhgoa.com</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

        </div>

      </div>
    </header>
  );
}
