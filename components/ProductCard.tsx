'use client';

import React from 'react';
import { Product } from '@/lib/mockData';
import { CheckCircle2, ShoppingBag, ExternalLink, Sparkles, Clock } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="glass-panel glass-panel-hover rounded-3xl p-6 border border-slate-800 flex flex-col justify-between group h-full relative overflow-hidden">
      
      {/* Featured Badge if featured */}
      {product.featured && (
        <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 text-slate-950 text-xs font-bold shadow-lg flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
          <span>แนะนำโดย benzaparfit</span>
        </div>
      )}

      <div>
        {/* Product Image */}
        <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 border border-slate-800 relative bg-slate-950 group-hover:border-emerald-500/30 transition-colors">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Category Tag & Name */}
        <span className="text-xs font-semibold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 mb-3 inline-block">
          {product.category}
        </span>

        <h3 className="text-xl font-bold text-white mb-2 font-kanit group-hover:text-emerald-400 transition-colors">
          {product.name}
        </h3>

        <p className="text-slate-300 text-sm mb-5 font-light leading-relaxed">
          {product.description}
        </p>

        {/* Key Benefits List */}
        <div className="mb-6 space-y-2.5">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">คุณประโยชน์หลัก (Key Benefits)</h4>
          {product.benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        {/* Recommended Dosage */}
        {product.dosage && (
          <div className="mb-6 p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2.5">
            <Clock className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-cyan-400 block mb-0.5">วิธีรับประทานแนะนำ:</span>
              <span>{product.dosage}</span>
            </div>
          </div>
        )}
      </div>

      {/* Direct Order CTA Button */}
      <div className="pt-4 border-t border-slate-800/80">
        <a
          href={product.order_link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-2xl font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <ShoppingBag className="w-4 h-4 fill-slate-950/20" />
          <span>สอบถาม / สั่งซื้อผลิตภัณฑ์</span>
          <ExternalLink className="w-4 h-4 ml-1 opacity-70" />
        </a>
      </div>

    </div>
  );
}
