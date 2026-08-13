'use client';

import React from 'react';
import { Flame, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 py-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-400 p-0.5">
              <div className="w-full h-full bg-slate-950 rounded-[6px] flex items-center justify-center">
                <Flame className="w-4 h-4 text-emerald-400" />
              </div>
            </div>
            <div>
              <span className="text-lg font-bold text-white font-kanit">
                benza<span className="text-gradient-mint">parfit</span>
              </span>
              <p className="text-xs text-slate-500 font-light">
                Transform Your Body, Elevate Your Life
              </p>
            </div>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm">
            <a href="#hero" className="hover:text-emerald-400 transition-colors">หน้าแรก</a>
            <a href="#about" className="hover:text-emerald-400 transition-colors">เกี่ยวกับ</a>
            <a href="#transformations" className="hover:text-emerald-400 transition-colors">ผลลัพธ์</a>
            <a href="#products" className="hover:text-emerald-400 transition-colors">สินค้า</a>
            <a href="#resources" className="hover:text-emerald-400 transition-colors">สไลด์ & เอกสาร</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">ติดต่อ</a>
          </div>

          {/* Copyright */}
          <div className="text-xs text-slate-500 text-center md:text-right">
            <p>© {new Date().getFullYear()} benzaparfit. All rights reserved.</p>
            <p className="flex items-center justify-center md:justify-end gap-1 mt-1 text-[11px]">
              Crafted with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for sustainable health
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}
