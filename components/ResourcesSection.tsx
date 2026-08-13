'use client';

import React, { useState, useEffect } from 'react';
import PdfModal from './PdfModal';
import { getResources, incrementDownloadCount } from '@/lib/dataService';
import { Resource } from '@/lib/mockData';
import { FileText, Search, Download, Eye, BookOpen, Filter, Sparkles, CheckCircle2 } from 'lucide-react';

export default function ResourcesSection() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ทั้งหมด');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getResources();
      setResources(data);
      setLoading(false);
    }
    loadData();
  }, []);

  const categories = ['ทั้งหมด', 'Nutrition', 'Weight Loss', 'Workouts', 'Product Slides'];

  const categoryLabels: Record<string, string> = {
    'ทั้งหมด': 'ทั้งหมด',
    'Nutrition': 'โภชนาการ & อาหาร',
    'Weight Loss': 'ลดน้ำหนัก/ระบบเผาผลาญ',
    'Workouts': 'ตารางออกกำลังกาย',
    'Product Slides': 'คู่มือสินค้า & สไลด์'
  };

  const filteredResources = resources.filter((item) => {
    const matchesCategory = activeCategory === 'ทั้งหมด' || item.category === activeCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePreview = (resource: Resource) => {
    setSelectedResource(resource);
    setIsModalOpen(true);
  };

  const handleDownload = async (resource: Resource) => {
    // Trigger download counter bump
    const updatedCount = await incrementDownloadCount(resource.id);
    
    // Update local state count
    setResources(prev => prev.map(r => r.id === resource.id ? { ...r, download_count: updatedCount } : r));

    // Open file in new window or download anchor
    const link = document.createElement('a');
    link.href = resource.pdf_url;
    link.target = '_blank';
    link.download = `${resource.title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resources" className="py-24 relative bg-slate-900/40 backdrop-blur-sm border-y border-slate-800/80">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>คลังความรู้ & สไลด์บรรยาย (Free Downloads)</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Presentation & <span className="text-gradient-mint">Slide Resources Hub</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            แหล่งรวบรวมสไลด์บรรยาย คู่มือการทานอาหาร ตารางฝึก และเอกสารความรู้เรื่องสุขภาพ อ่านฟรีทางหน้าเว็บหรือดาวน์โหลดเก็บไว้ได้ทันที
          </p>
        </div>

        {/* Search Bar & Category Filters */}
        <div className="max-w-4xl mx-auto mb-14 space-y-6">
          
          {/* Real-time Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาสไลด์ เช่น 'โภชนาการ', 'ลดพุง', 'ตารางเวท', 'กล้ามเนื้อ'..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/60 focus:ring-1 focus:ring-emerald-500/40 text-sm sm:text-base shadow-xl transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white bg-slate-800 px-2.5 py-1 rounded-lg"
              >
                ล้างคำค้น
              </button>
            )}
          </div>

          {/* Category Pills */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-950/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {categoryLabels[cat] || cat}
              </button>
            ))}
          </div>

        </div>

        {/* Resources Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="glass-panel p-6 rounded-3xl animate-pulse h-[400px]" />
            ))}
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="text-center py-16 glass-panel rounded-3xl max-w-xl mx-auto border border-slate-800">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h4 className="text-lg font-bold text-white mb-2">ไม่พบสไลด์ที่ตรงกับคำค้นหาของคุณ</h4>
            <p className="text-sm text-slate-400 mb-6">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่ "ทั้งหมด"</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('ทั้งหมด'); }}
              className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700"
            >
              ดูสไลด์ทั้งหมด
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((item) => (
              <div
                key={item.id}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-slate-800 flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail / Cover */}
                  <div 
                    onClick={() => handlePreview(item)}
                    className="aspect-[16/10] rounded-2xl overflow-hidden mb-5 border border-slate-800 relative cursor-pointer group-hover:border-emerald-500/40 transition-colors bg-slate-950"
                  >
                    <img
                      src={item.thumbnail_url}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <span className="px-4 py-2 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg">
                        <Eye className="w-4 h-4" />
                        เปิดดูสไลด์ (Preview)
                      </span>
                    </div>

                    {/* Page Count Overlay */}
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[11px] font-medium text-slate-300 border border-slate-800">
                      {item.page_count} หน้า • {item.file_size}
                    </div>
                  </div>

                  {/* Category Tag */}
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 mb-3 inline-block">
                    {categoryLabels[item.category] || item.category}
                  </span>

                  {/* Title & Description */}
                  <h3 
                    onClick={() => handlePreview(item)}
                    className="text-lg font-bold text-white mb-2 font-kanit group-hover:text-emerald-300 transition-colors cursor-pointer line-clamp-2"
                  >
                    {item.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed mb-6 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Actions Bar */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{item.download_count} ครั้ง</span>
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePreview(item)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800/90 text-slate-200 text-xs font-semibold hover:bg-slate-700 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-cyan-400" />
                      <span>อ่าน</span>
                    </button>

                    <button
                      onClick={() => handleDownload(item)}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-slate-950 text-xs font-bold hover:scale-105 transition-transform flex items-center gap-1.5 shadow-md shadow-emerald-500/15"
                    >
                      <Download className="w-3.5 h-3.5 fill-slate-950/20" />
                      <span>โหลด PDF</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* PDF Embed Preview Modal */}
      <PdfModal
        resource={selectedResource}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onDownload={handleDownload}
      />

    </section>
  );
}
