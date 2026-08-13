'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Mail, Phone, ExternalLink } from 'lucide-react';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: 'ลดไขมัน/กระชับสัดส่วน',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    // Auto redirect to Line after brief delay
    setTimeout(() => {
      const lineText = encodeURIComponent(
        `สวัสดีครับ benzaparfit! ผมชื่อ ${formData.name} (${formData.phone}) สนใจเรื่อง: ${formData.goal} ${formData.message ? `รายละเอียด: ${formData.message}` : ''}`
      );
      window.open(`https://line.me/ti/p/@benzaparfit?text=${lineText}`, '_blank');
    }, 1000);
  };

  const socialLinks = [
    {
      name: 'LINE Official',
      label: '@benzaparfit',
      href: 'https://line.me/ti/p/@benzaparfit',
      icon: MessageSquare,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-emerald-500/10',
      textColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/30'
    },
    {
      name: 'Instagram',
      label: '@benzaparfit',
      href: 'https://instagram.com',
      icon: ExternalLink,
      color: 'from-pink-500 to-purple-600',
      bgColor: 'bg-pink-500/10',
      textColor: 'text-pink-400',
      borderColor: 'border-pink-500/30'
    },
    {
      name: 'TikTok',
      label: '@benzaparfit.official',
      href: 'https://tiktok.com',
      icon: ExternalLink,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-500/10',
      textColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/30'
    },
    {
      name: 'YouTube',
      label: 'benzaparfit Official',
      href: 'https://youtube.com',
      icon: ExternalLink,
      color: 'from-red-500 to-rose-600',
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-400',
      borderColor: 'border-red-500/30'
    },
    {
      name: 'Facebook',
      label: 'Benzaparfit Health & Fit',
      href: 'https://facebook.com',
      icon: ExternalLink,
      color: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-blue-500/10',
      textColor: 'text-blue-400',
      borderColor: 'border-blue-500/30'
    }
  ];

  return (
    <section id="contact" className="py-24 relative bg-slate-950 overflow-hidden">
      
      {/* Glow */}
      <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>ปรึกษาฟรี & ติดต่อสอบถาม</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            พร้อมเปลี่ยนรูปร่างแล้วหรือยัง? <br />
            <span className="text-gradient-mint">เริ่มปรึกษาได้ทันที</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            สอบถามคำถามเรื่องโภชนาการ สมัครโปรแกรมดูแลส่วนตัว หรือขอรับคำปรึกษาประเมินรูปร่างฟรี
          </p>
        </div>

        {/* Social Icons Bar & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Social Media Link Cards (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 font-kanit">ช่องทางติดตาม & ติดต่อด่วน</h3>
            
            {socialLinks.map((social) => {
              const IconComp = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover p-4 rounded-2xl border border-slate-800 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-xl ${social.bgColor} ${social.borderColor} border flex items-center justify-center ${social.textColor}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-kanit group-hover:text-emerald-400 transition-colors">
                        {social.name}
                      </h4>
                      <p className="text-xs text-slate-400 font-light">{social.label}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
                </a>
              );
            })}
          </div>

          {/* Quick Consultation Inquiry Form (Right 7 Cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-3xl border border-slate-800 relative">
              <h3 className="text-2xl font-bold text-white mb-2 font-kanit">ส่งข้อความปรึกษาล่วงหน้า</h3>
              <p className="text-slate-400 text-sm font-light mb-6">
                กรอกข้อมูลเบื้องต้น ระบบจะพาคุณไปยังช่องทาง LINE Official พร้อมข้อความของคุณทันที
              </p>

              {formSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30 animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white font-kanit">กำลังนำท่านไปยัง LINE Official...</h4>
                  <p className="text-sm text-slate-400">หากหน้านี้ไม่เปลี่ยนโดยอัตโนมัติ กรุณาคลิกปุ่มด้านล่าง</p>
                  <a
                    href="https://line.me/ti/p/@benzaparfit"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm shadow-lg"
                  >
                    <span>ไปยัง LINE Official บัดนี้</span>
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">ชื่อของคุณ *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="เช่น คุณกิตติ"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">เบอร์โทรศัพท์ / LINE ID *</label>
                      <input
                        type="text"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="เช่น 081-234-xxxx"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">เป้าหมายที่สนใจ *</label>
                    <select
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white focus:outline-none focus:border-emerald-500 text-sm"
                    >
                      <option value="ลดไขมัน/กระชับสัดส่วน">ลดไขมัน / กระชับสัดส่วน</option>
                      <option value="ปรับระบบเผาผลาญพัง/แก้โยโย่">ปรับระบบเผาผลาญพัง / แก้โยโย่</option>
                      <option value="สร้างกล้ามเนื้อ/เพิ่มน้ำหนัก">สร้างกล้ามเนื้อ / เพิ่มมวลกล้าม</option>
                      <option value="สนใจผลิตภัณฑ์โภชนาการ">สนใจผลิตภัณฑ์โภชนาการ</option>
                      <option value="สอบถามสไลด์/เอกสารบรรยาย">สอบถามสไลด์ / เอกสารบรรยาย</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">ข้อความเพิ่มเติม (ถ้ามี)</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="เช่น ปัจจุบันหนัก 75kg อยากลดเหลือ 65kg ทานอาหารเช้าไม่ทัน..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-base text-slate-950 bg-gradient-to-r from-emerald-400 via-green-400 to-cyan-400 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all"
                  >
                    <Send className="w-5 h-5 fill-slate-950/20" />
                    <span>ส่งข้อความ & ทัก LINE Official</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
