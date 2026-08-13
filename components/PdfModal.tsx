'use client';

import React from 'react';
import { Resource } from '@/lib/mockData';
import { X, Download, ExternalLink, FileText, Sparkles, BookOpen } from 'lucide-react';

interface PdfModalProps {
  resource: Resource | null;
  isOpen: boolean;
  onClose: () => void;
  onDownload: (resource: Resource) => void;
}

export default function PdfModal({ resource, isOpen, onClose, onDownload }: PdfModalProps) {
  if (!isOpen || !resource) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        className="glass-panel w-full max-w-5xl h-[90vh] rounded-3xl border border-slate-800 flex flex-col overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Top Header Bar */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider block">
                PDF Slide Preview • {resource.category}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white truncate font-kanit">
                {resource.title}
              </h3>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onDownload(resource)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-green-400 shadow-md hover:scale-105 transition-all"
            >
              <Download className="w-4 h-4 fill-slate-950/20" />
              <span className="hidden sm:inline">ดาวน์โหลด PDF</span>
            </button>

            <a
              href={resource.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="เปิดดูแบบเต็มจอในแท็บใหม่"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 border border-transparent transition-all"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content (PDF Embed Viewer) */}
        <div className="flex-1 bg-slate-950 relative overflow-hidden flex flex-col">
          <iframe
            src={`${resource.pdf_url}#toolbar=0&navpanes=0`}
            title={resource.title}
            className="w-full h-full border-0"
          >
            {/* Fallback iframe content if PDF iframe isn't supported */}
            <div className="p-8 text-center flex flex-col items-center justify-center h-full text-slate-400">
              <BookOpen className="w-12 h-12 text-emerald-400 mb-4 animate-bounce" />
              <p className="text-base text-white font-medium mb-2">ไม่สามารถแสดงตัวอย่าง PDF ในเบราว์เซอร์นี้ได้โดยตรง</p>
              <p className="text-sm text-slate-400 mb-6 max-w-md">คุณสามารถกดปุ่มด้านล่างเพื่อดาวน์โหลดเอกสารมาอ่านในเครื่องได้ทันที</p>
              <button
                onClick={() => onDownload(resource)}
                className="px-6 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm flex items-center gap-2 shadow-lg"
              >
                <Download className="w-4 h-4" />
                <span>ดาวน์โหลดไฟล์ PDF ({resource.file_size})</span>
              </button>
            </div>
          </iframe>
        </div>

        {/* Modal Bottom Footer Info */}
        <div className="px-6 py-3 border-t border-slate-800/80 bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 shrink-0">
          <div className="flex items-center gap-4">
            <span>ขนาดไฟล์: <strong className="text-slate-200">{resource.file_size}</strong></span>
            <span>•</span>
            <span>จำนวนหน้า: <strong className="text-slate-200">{resource.page_count} หน้า</strong></span>
            <span>•</span>
            <span>ยอดดาวน์โหลด: <strong className="text-emerald-400">{resource.download_count} ครั้ง</strong></span>
          </div>
          <span className="text-[11px] text-slate-500 font-light">
            ลิขสิทธิ์สื่อการสอนและสไลด์บรรยายโดย benzaparfit
          </span>
        </div>

      </div>

    </div>
  );
}
