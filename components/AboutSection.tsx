'use client';

import React from 'react';
import { Apple, Dumbbell, Repeat, CheckCircle2, HeartPulse, Target, Shield } from 'lucide-react';

export default function AboutSection() {
  const pillars = [
    {
      icon: Apple,
      color: 'from-emerald-500 to-green-500',
      textColor: 'text-emerald-400',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/20',
      title: '1. Nutrition & Diet',
      subtitle: 'โภชนาการที่เหมาะกับคุณ',
      description: 'คำนวณสัดส่วนสารอาหาร (Macros) และแคลอรีที่ตรงกับเป้าหมาย ไม่ต้องอดอาหาร ทานสิ่งที่คุณชอบได้ในสัดส่วนที่ถูกต้อง'
    },
    {
      icon: Dumbbell,
      color: 'from-cyan-500 to-blue-500',
      textColor: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/20',
      title: '2. Tailored Fitness',
      subtitle: 'การออกกำลังกายเฉพาะบุคคล',
      description: 'ออกแบบโปรแกรมฝึกเวทและคาร์ดิโอที่สอดคล้องกับเวลาและข้อจำกัดของคุณ ทำได้จริงที่บ้านหรือยิม เพิ่มความแข็งแรงของกล้ามเนื้อ'
    },
    {
      icon: Repeat,
      color: 'from-teal-500 to-emerald-400',
      textColor: 'text-teal-400',
      bgColor: 'bg-teal-500/10',
      borderColor: 'border-teal-500/20',
      title: '3. Sustainable Habits',
      subtitle: 'นิสัยยั่งยืน ไม่โยโย่',
      description: 'สร้าง Mindset และพฤติกรรมการกิน-การใช้ชีวิตระยะยาว เพื่อให้ผลลัพธ์คงอยู่ถาวร โดยไม่รู้สึกอึดอัดหรือทรมานร่าง'
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-slate-950 overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <HeartPulse className="w-4 h-4 text-emerald-400" />
            <span>ปรัชญา & แนวคิดการดูแลสุขภาพ</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            เปลี่ยนรูปร่างด้วย <span className="text-gradient-mint">แนวคิดที่ยั่งยืน</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            การลดไขมันและสร้างสุขภาพที่ดี ไม่ใช่เรื่องของการหักโหมหรือทรมานร่างกาย แต่คือการเข้าใจหลักโภชนาการและวิทยาศาสตร์ที่แท้จริง
          </p>
        </div>

        {/* Profile Card & Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          
          {/* Left: Profile Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden border border-slate-800/80 group hover:border-emerald-500/40 transition-all duration-300">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors" />
              
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative mb-6 border border-slate-800 shadow-xl">
                <img
                  src="/images/benzaparfit_coach.png"
                  alt="benzaparfit Coach Profile"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-bold text-white font-kanit">benzaparfit</h4>
                      <p className="text-xs text-emerald-400 font-medium">Certified Health & Fitness Consultant</p>
                    </div>
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <Target className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Checklist */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>เชี่ยวชาญการปรับโภชนาการคุมไขมันรายบุคคล</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>เน้นปรับระบบเผาผลาญ (Metabolism Restoration)</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>ดูแลให้คำปรึกษาอย่างใกล้ชิด วัดผลตามจริง</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Bio & Pillars Explanation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-8 rounded-3xl border border-slate-800/80">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3 font-kanit">
                <Shield className="w-6 h-6 text-emerald-400" />
                เกี่ยวกับ benzaparfit
              </h3>
              <p className="text-slate-300 leading-relaxed mb-6 font-light">
                ผมเชื่อว่าทุกคนสามารถมีรูปร่างที่มั่นใจและสุขภาพที่ดีได้ โดยไม่จำเป็นต้องละทิ้งความสุขในการกินหรือใช้ชีวิต ตลอดหลายปีที่ผ่านมา ผมได้ช่วยผู้เรียนกว่า 500+ คน เปลี่ยนแปลงตัวเองตั้งแต่เคสลดไขมันหน้าท้อง ปรับระบบเผาผลาญจากการทานน้อย จนถึงการสร้างกล้ามเนื้อ
              </p>
              <p className="text-slate-300 leading-relaxed font-light">
                หัวใจสำคัญของการดูแลคือ <strong className="text-emerald-400 font-semibold">"ความเข้าใจเฉพาะบุคคล"</strong> เพราะร่างกาย วิถีชีวิต และเป้าหมายของแต่ละคนไม่เหมือนกัน แผนการดูแลจึงถูกออกแบบมาให้เข้ากับไลฟ์สไตล์ของคุณที่สุด
              </p>
            </div>
          </div>

        </div>

        {/* 3 Key Pillars Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white text-center mb-10 font-kanit">
            3 เสาหลักสู่ <span className="text-gradient-mint">ความสำเร็จยั่งยืน</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const IconComponent = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="glass-panel glass-panel-hover p-8 rounded-3xl relative overflow-hidden group border border-slate-800"
                >
                  <div className={`w-14 h-14 rounded-2xl ${pillar.bgColor} ${pillar.borderColor} border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`w-7 h-7 ${pillar.textColor}`} />
                  </div>
                  
                  <span className={`text-xs font-semibold tracking-wider uppercase ${pillar.textColor} block mb-1`}>
                    {pillar.subtitle}
                  </span>
                  
                  <h4 className="text-xl font-bold text-white mb-3 font-kanit">
                    {pillar.title}
                  </h4>
                  
                  <p className="text-slate-400 text-sm leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
