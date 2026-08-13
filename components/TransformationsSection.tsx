'use client';

import React, { useState, useEffect } from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { getTransformations } from '@/lib/dataService';
import { Transformation } from '@/lib/mockData';
import { Flame, Clock, TrendingDown, BicepsFlexed, Scale, Sparkles, Filter } from 'lucide-react';

export default function TransformationsSection() {
  const [transformations, setTransformations] = useState<Transformation[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ทั้งหมด');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getTransformations();
      setTransformations(data);
      setLoading(false);
    }
    loadData();
  }, []);

  const categories = ['ทั้งหมด', 'Fat Loss', 'Weight Loss', 'Muscle Building', 'Metabolism Reset'];

  const categoryLabels: Record<string, string> = {
    'ทั้งหมด': 'ทั้งหมด',
    'Fat Loss': 'ลดไขมัน/กระชับพุง',
    'Weight Loss': 'ลดน้ำหนัก/สัดส่วน',
    'Muscle Building': 'สร้างกล้ามเนื้อ',
    'Metabolism Reset': 'ปรับระบบเผาผลาญ'
  };

  const filteredTransformations = activeCategory === 'ทั้งหมด'
    ? transformations
    : transformations.filter(t => t.category === activeCategory);

  return (
    <section id="transformations" className="py-24 relative bg-slate-900/50 backdrop-blur-sm border-y border-slate-800/80">
      
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Flame className="w-4 h-4 text-emerald-400" />
            <span>ผลลัพธ์จริงจากผู้เข้ารับการดูแล</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Transformation <span className="text-gradient-mint">Portfolio</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            พิสูจน์ผลลัพธ์ด้วยภาพ Before & After จริง ลากสไลเดอร์เพื่อดูการเปลี่ยนแปลงและสถิติสำคัญของผู้เรียนแต่ละท่าน
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-400 text-xs font-medium mr-2 hidden sm:flex">
            <Filter className="w-3.5 h-3.5 text-emerald-400" />
            <span>กรองตามประเภท:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20 scale-105'
                  : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {categoryLabels[cat] || cat}
            </button>
          ))}
        </div>

        {/* Transformation Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((n) => (
              <div key={n} className="glass-panel p-6 rounded-3xl animate-pulse h-[500px]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredTransformations.map((item) => (
              <div 
                key={item.id} 
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800 flex flex-col justify-between group"
              >
                
                <div>
                  {/* Card Header & Title */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 mb-2 inline-block">
                        {categoryLabels[item.category] || item.category}
                      </span>
                      <h3 className="text-xl font-bold text-white font-kanit group-hover:text-emerald-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    
                    {/* Duration Badge */}
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-medium shrink-0">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{item.duration}</span>
                    </div>
                  </div>

                  {/* Before / After Drag Slider Component */}
                  <div className="mb-6">
                    <BeforeAfterSlider
                      beforeImage={item.before_image_url}
                      afterImage={item.after_image_url}
                      beforeLabel="ก่อนดูแล"
                      afterLabel="หลังดูแล"
                      altText={item.title}
                    />
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 font-light">
                    {item.description}
                  </p>
                </div>

                {/* Key Metrics Badges */}
                <div className="pt-4 border-t border-slate-800/80">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-3">
                    สถิติการเปลี่ยนแปลง (Key Metrics)
                  </span>
                  
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {item.stats.fat_reduced && (
                      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
                        <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs mb-1">
                          <TrendingDown className="w-3.5 h-3.5" />
                          <span>ลดไขมัน</span>
                        </div>
                        <span className="text-lg font-bold text-white font-prompt">{item.stats.fat_reduced}</span>
                      </div>
                    )}

                    {item.stats.weight_loss && (
                      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
                        <div className="flex items-center justify-center gap-1 text-cyan-400 text-xs mb-1">
                          <Scale className="w-3.5 h-3.5" />
                          <span>ลดน้ำหนัก</span>
                        </div>
                        <span className="text-lg font-bold text-white font-prompt">{item.stats.weight_loss}</span>
                      </div>
                    )}

                    {item.stats.muscle_gained && (
                      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
                        <div className="flex items-center justify-center gap-1 text-green-400 text-xs mb-1">
                          <BicepsFlexed className="w-3.5 h-3.5" />
                          <span>เพิ่มกล้ามเนื้อ</span>
                        </div>
                        <span className="text-lg font-bold text-white font-prompt">{item.stats.muscle_gained}</span>
                      </div>
                    )}

                    {item.stats.waist_reduced && !item.stats.muscle_gained && (
                      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-center">
                        <div className="flex items-center justify-center gap-1 text-emerald-400 text-xs mb-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>ลดรอบเอว</span>
                        </div>
                        <span className="text-lg font-bold text-white font-prompt">{item.stats.waist_reduced}</span>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
