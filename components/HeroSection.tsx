'use client';

import React from 'react';
import HeroCarousel from './HeroCarousel';
import { ArrowDown, Flame, FileText, Sparkles, Users, Award, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden bg-hero-gradient">
      
      {/* Background Radial Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 w-full">
        
        {/* Top Image Carousel Slider */}
        <div className="mb-12">
          <HeroCarousel />
        </div>

        {/* Top Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md mb-8 shadow-lg shadow-emerald-500/10 animate-bounce-slow">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>Benzaparfit — Health & Fitness Transformation Hub</span>
        </div>

        {/* Catchy Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.15] max-w-5xl mx-auto">
          Transform Your Body, <br className="hidden sm:inline" />
          <span className="text-gradient-mint">Elevate Your Life</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
          Benzaparfit — เปลี่ยนรูปร่าง ลดไขมัน ปรับระบบเผาผลาญ และสร้างสุขภาพที่ดีอย่างยั่งยืน ด้วยโภชนาการที่ตรงจุดและการเทรนรายบุคคล
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 max-w-md mx-auto sm:max-w-none">
          <a
            href="#transformations"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all group"
          >
            <Flame className="w-5 h-5 text-slate-950 fill-slate-950/20 group-hover:scale-110 transition-transform" />
            <span>ดูผลลัพธ์การดูแล (Transformations)</span>
          </a>

          <a
            href="#resources"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-semibold text-base text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 backdrop-blur-md shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98] group"
          >
            <FileText className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>ดาวน์โหลดสไลด์ & เอกสาร (Resources)</span>
          </a>
        </div>

        {/* Key Stats Counter Badges */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          
          <div className="glass-panel glass-panel-hover p-5 rounded-2xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full pointer-events-none" />
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-prompt">500+</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">เคสเปลี่ยนรูปร่างสำเร็จ</p>
          </div>

          <div className="glass-panel glass-panel-hover p-5 rounded-2xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/10 rounded-bl-full pointer-events-none" />
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-prompt">98.5%</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">ความพึงพอใจและไม่โยโย่</p>
          </div>

          <div className="col-span-2 md:col-span-1 glass-panel glass-panel-hover p-5 rounded-2xl text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/10 rounded-bl-full pointer-events-none" />
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-xl bg-green-500/10 text-green-400 border border-green-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-white font-prompt">50+</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-medium">สไลด์ & คู่มือโภชนาการฟรี</p>
          </div>

        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-slate-500 text-xs">
        <span>เลื่อนลงเพื่อดูข้อมูลเพิ่มเติม</span>
        <ArrowDown className="w-4 h-4 animate-bounce text-emerald-400" />
      </div>

    </section>
  );
}
