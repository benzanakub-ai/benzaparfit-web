'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Flame, Apple, Dumbbell, ShieldCheck } from 'lucide-react';

export interface CarouselSlide {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ElementType;
  imageUrl: string;
  tag: string;
  highlights: string[];
}

export default function HeroCarousel() {
  const slides: CarouselSlide[] = [
    {
      id: 'slide-1',
      title: 'Holistic Body Transformation',
      subtitle: 'เปลี่ยนรูปร่างแบบองค์รวม ปรับโภชนาการคู่กับการเทรนเฉพาะบุคคล',
      badge: 'การดูแลระดับพรีเมียม',
      icon: Flame,
      imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1600&q=80',
      tag: '01 / TRANSFORMATION',
      highlights: ['คำนวณ Macros ตรงจุด', 'ติดตามผลทุกสัปดาห์', 'การันตีไม่โยโย่']
    },
    {
      id: 'slide-2',
      title: 'Scientific Nutrition & Diet',
      subtitle: 'โภชนาการตามหลักวิทยาศาสตร์ ไม่อดอาหาร ทานอร่อยแบบมีทิศทาง',
      badge: 'โภชนาการแม่นยำ',
      icon: Apple,
      imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=80',
      tag: '02 / NUTRITION',
      highlights: ['เมนูอาหารทานง่าย', 'คุมแคลอรีไม่เครียด', 'ฟื้นฟูระบบเผาผลาญ']
    },
    {
      id: 'slide-3',
      title: 'Sustainable Active Lifestyle',
      subtitle: 'สร้างนิสัยและพฤติกรรมสุขภาพระยะยาว สุขภาพดีจากข้างในสู่ข้างนอก',
      badge: 'ผลลัพธ์ยั่งยืน',
      icon: Dumbbell,
      imageUrl: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1600&q=80',
      tag: '03 / LIFESTYLE',
      highlights: ['ตารางฝึกยืดหยุ่น', 'เพิ่มพลังงานการทำงาน', 'สร้าง Mindset สุขภาพดี']
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto-play interval
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="py-12 relative bg-slate-950 overflow-hidden">
      
      {/* Background Accent Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Carousel Outer Glass Container */}
        <div 
          className="relative rounded-3xl overflow-hidden glass-panel border border-slate-800 shadow-2xl group"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          
          {/* Main Slide Image & Overlay Content */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full min-h-[380px] sm:min-h-[460px] overflow-hidden">
            
            {slides.map((slide, idx) => {
              const IconComp = slide.icon;
              const isActive = idx === currentIndex;

              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    isActive ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {/* Background Image */}
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-1000 ease-out"
                  />

                  {/* Dark Gradient Overlay for optimal readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30" />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />

                  {/* Slide Text Content Card */}
                  <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-end max-w-3xl">
                    
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md mb-4 w-fit shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{slide.badge}</span>
                      <span className="text-slate-500 font-normal">|</span>
                      <span className="text-cyan-400">{slide.tag}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3 font-kanit leading-tight">
                      {slide.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-slate-300 text-sm sm:text-lg font-light leading-relaxed mb-6 max-w-2xl">
                      {slide.subtitle}
                    </p>

                    {/* Highlight Pills */}
                    <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                      {slide.highlights.map((item, i) => (
                        <div 
                          key={i} 
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md text-xs font-medium text-slate-200"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>
              );
            })}

          </div>

          {/* Navigation Controls: Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-950/80 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/50 hover:bg-slate-900 backdrop-blur-md transition-all flex items-center justify-center shadow-xl opacity-80 group-hover:opacity-100"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Controls: Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-950/80 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/50 hover:bg-slate-900 backdrop-blur-md transition-all flex items-center justify-center shadow-xl opacity-80 group-hover:opacity-100"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Pagination Indicators & Progress Bar */}
          <div className="absolute bottom-4 right-4 sm:right-8 z-20 flex items-center gap-2 bg-slate-950/80 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-md shadow-xl">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex 
                    ? 'w-8 bg-gradient-to-r from-emerald-400 to-green-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]' 
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
