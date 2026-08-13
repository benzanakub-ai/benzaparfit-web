'use client';

import React, { useState, useRef, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  altText?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  altText = 'Transformation before and after comparison'
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let positionPercentage = (x / rect.width) * 100;
    
    if (positionPercentage < 0) positionPercentage = 0;
    if (positionPercentage > 100) positionPercentage = 100;
    
    setSliderPosition(positionPercentage);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-[4/5] sm:aspect-square overflow-hidden rounded-2xl select-none group touch-none cursor-ew-resize bg-slate-900 border border-slate-800"
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Full width background layer) */}
      <img
        src={afterImage}
        alt={`${altText} - After`}
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* After Label Badge */}
      <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-emerald-500/90 text-slate-950 text-xs font-bold shadow-lg backdrop-blur-sm tracking-wide">
        {afterLabel}
      </div>

      {/* Before Image (Clipped layer on left) */}
      <div 
        className="absolute inset-0 overflow-hidden pointer-events-none transition-all duration-75"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={beforeImage}
          alt={`${altText} - Before`}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none max-w-none"
          style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
        />
        {/* Before Label Badge */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-slate-900/90 text-slate-200 border border-slate-700 text-xs font-bold shadow-lg backdrop-blur-sm tracking-wide">
          {beforeLabel}
        </div>
      </div>

      {/* Slider Line Divider */}
      <div 
        className="absolute top-0 bottom-0 z-20 w-1 bg-gradient-to-b from-emerald-400 via-white to-cyan-400 pointer-events-none shadow-[0_0_15px_rgba(16,185,129,0.8)]"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Draggable Knob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-950 border-2 border-emerald-400 text-emerald-400 shadow-xl flex items-center justify-center pointer-events-auto hover:scale-110 active:scale-95 transition-transform">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>

      {/* Hint Text overlay on initial render */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
        <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[11px] text-slate-300 border border-slate-800 flex items-center gap-1.5 shadow-md">
          <MoveHorizontal className="w-3.5 h-3.5 text-emerald-400" />
          เลื่อนเพื่อเปรียบเทียบ Before / After
        </span>
      </div>

    </div>
  );
}
