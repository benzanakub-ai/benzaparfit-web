'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { getProducts } from '@/lib/dataService';
import { Product } from '@/lib/mockData';
import { ShoppingBag, Sparkles, ShieldCheck } from 'lucide-react';

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    }
    loadData();
  }, []);

  return (
    <section id="products" className="py-24 relative bg-slate-950">
      
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShoppingBag className="w-4 h-4 text-cyan-400" />
            <span>ผลิตภัณฑ์ Nutrilite & โภชนาการ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Nutrilite <span className="text-gradient-cyan">Nutrition Solutions</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            ผลิตภัณฑ์เสริมอาหารและโภชนาการคุณภาพสูงจาก Nutrilite คัดสรรเพื่อช่วยดูแลสุขภาพ เร่งการเผาผลาญ และเสริมมวลกล้ามเนื้อ
          </p>
        </div>

        {/* Products Grid (6 Columns on 2XL Screens) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="glass-panel p-6 rounded-3xl animate-pulse h-[450px]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Quality Guarantee Banner */}
        <div className="mt-16 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 text-center max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-slate-300">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-lg font-bold text-white font-kanit">การันตีความปลอดภัยและคุณภาพ Nutrilite 100%</h4>
              <p className="text-sm text-slate-400 font-light">
                ทุกผลิตภัณฑ์ผ่านการรับรองมาตรฐานสากล สามารถทักสอบถามวิธีจัดตารางการทานให้เหมาะกับเป้าหมายฟรีกับ benzaparfit
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
