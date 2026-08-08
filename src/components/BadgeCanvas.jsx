import React from 'react';

export const BadgeCanvas = React.forwardRef(
  ({ name, stack, title, badgeId, className }, ref) => {
    const displayName = name.trim() || 'Selvamani';
    const displayTitle = title.trim() || 'Student Founder & AI Researcher';
    const displayStack = stack.trim() || 'AI Researcher // Rust';

    return (
      <div
        ref={ref}
        className={`badge-canvas-wrapper ${className ?? ''}`}
      >
        <div className="badge-card">
          <div className="absolute left-[6.5%] top-[5%] w-[87%] h-[18%] rounded-[24px] bg-[#f6efdf] border border-[#0f381e]/10 p-6">
            <div className="badge-label text-[#0f381e] text-[12px] uppercase tracking-[0.28em]">
              Vintage Builder Postcard
            </div>
            <h1 className="text-[56px] leading-[0.95] font-[900] uppercase text-[#0f381e] mt-3">
              HACKER HOUSE 2026
            </h1>
            <p className="mt-2 text-[17px] text-[#3a4b3b] uppercase tracking-[0.22em]">
              Goan coastal pass • printed edition
            </p>
          </div>

          <div className="absolute left-[6.5%] top-[30%] w-[44%] h-[24%] rounded-[24px] bg-[#eef2e6]/80 border border-[#0f381e]/10 p-8">
            <span className="badge-label text-[#0f381e] text-[12px] uppercase tracking-[0.28em]">
              Builder Name
            </span>
            <h2 className="mt-4 text-[48px] leading-[1.02] font-[800] uppercase text-[#152f1c] tracking-[-0.02em]">
              {displayName}
            </h2>
            <p className="mt-4 text-[18px] leading-[1.5] text-[#3a4b3b] uppercase tracking-[0.22em]">
              {displayTitle}
            </p>
          </div>

          <div className="absolute left-[54.5%] top-[30%] w-[36%] h-[24%] rounded-[24px] bg-[#fcfaf2] border border-[#0f381e]/15 p-8 shadow-[inset_0_0_0_1px_rgba(15,56,30,0.05)]">
            <div className="badge-label text-[#0f381e] text-[12px] uppercase tracking-[0.28em]">
              Builder Focus
            </div>
            <div className="mt-4 text-[20px] leading-[1.4] text-[#233628] uppercase tracking-[0.18em]">
              {displayStack}
            </div>
            <div className="mt-8 rounded-[18px] border border-[#0f381e]/15 bg-[#f5efe1] p-4 text-[#2c3d2f] text-[15px] leading-[1.6]">
              Clean typography, fixed coordinates, and zero overlap layout for a reliable badge export.
            </div>
          </div>

          <div className="absolute left-[6.5%] top-[58%] w-[44%] h-[26%] rounded-[24px] bg-[#f5f0dc] border border-[#0f381e]/10 p-8">
            <div className="badge-label text-[#0f381e] text-[12px] uppercase tracking-[0.28em]">
              Beach Bag Items
            </div>
            <div className="mt-5 space-y-3 text-[#2d3b2f] text-[16px] leading-[1.7] uppercase tracking-[0.16em]">
              <div className="badge-item flex items-center gap-3">
                <span className="inline-flex h-3.5 w-3.5 rounded-full bg-[#0f381e]" /> Artisan Coconut
              </div>
              <div className="badge-item flex items-center gap-3">
                <span className="inline-flex h-3.5 w-3.5 rounded-full bg-[#0f381e]" /> Code & Cardamom
              </div>
              <div className="badge-item flex items-center gap-3">
                <span className="inline-flex h-3.5 w-3.5 rounded-full bg-[#0f381e]" /> Sunset Sketches
              </div>
            </div>
          </div>

          <div className="absolute left-[54.5%] top-[58%] w-[36%] h-[26%] rounded-[24px] bg-[#fffdf7] border border-[#0f381e]/10 p-8">
            <div className="badge-label text-[#0f381e] text-[12px] uppercase tracking-[0.28em]">
              Pass Details
            </div>
            <div className="mt-5 text-[#152f1c] text-[22px] leading-[1.4] font-[700] uppercase tracking-[0.12em]">
              Badge ID
            </div>
            <div className="mt-2 text-[28px] leading-[1.05] font-[800] text-[#0f381e] tracking-[0.02em] break-words">
              {badgeId}
            </div>
            <div className="mt-8 text-[#3d4b3e] text-[15px] leading-[1.7] uppercase tracking-[0.2em]">
              Goa, India
            </div>
            <div className="mt-1 text-[#3d4b3e] text-[15px] leading-[1.7] uppercase tracking-[0.2em]">
              October 2026
            </div>
          </div>

          <div className="absolute left-[6.5%] top-[88%] w-[87%] h-[6%] rounded-[18px] bg-[#0f381e] text-[#fcfaf2] text-[15px] font-[700] uppercase tracking-[0.32em] flex items-center justify-center">
            fixed 1200 x 630 layout • vintage seaside pass • export-ready
          </div>
        </div>
      </div>
    );
  }
);
