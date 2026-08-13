'use client';

import React from 'react';
import { MessageSquare, Sparkles } from 'lucide-react';

export default function FloatingLineButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40 group">
      
      {/* Pulse Outer Glow Ring */}
      <div className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping pointer-events-none opacity-75" />

      {/* Hover Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900/95 border border-emerald-500/30 text-white text-xs font-semibold whitespace-nowrap shadow-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
        <span>สอบถาม/ประเมินรูปร่างฟรี ทัก LINE</span>
      </div>

      {/* Main Floating Button */}
      <a
        href="https://line.me/ti/p/@benzaparfit"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-500 via-green-400 to-cyan-400 text-slate-950 shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-slate-950"
        aria-label="Contact via LINE Official"
      >
        <MessageSquare className="w-7 h-7 fill-slate-950/20 stroke-[2.2]" />
        
        {/* Active Pulse Dot Badge */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-300 border-2 border-slate-950 shadow-sm" />
      </a>

    </div>
  );
}
