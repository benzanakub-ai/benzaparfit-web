import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: 'benzaparfit | Personal Portfolio, Fitness Transformation & Resource Center',
  description: 'benzaparfit - Health, Fitness, Weight Loss & Lifestyle Transformation. ดาวน์โหลดเอกสาร สไลด์โภชนาการ และดูผลลัพธ์การเปลี่ยนหุ่นแบบยั่งยืน',
  keywords: ['benzaparfit', 'ลดน้ำหนัก', 'สร้างกล้ามเนื้อ', 'ปรับระบบเผาผลาญ', 'ฟิตเนส', 'โภชนาการ', 'สไลด์โภชนาการ'],
  authors: [{ name: 'benzaparfit' }],
  openGraph: {
    title: 'benzaparfit - Transform Your Body, Elevate Your Life',
    description: 'Health, Fitness, Weight Loss & Lifestyle Transformation. รวมผลลัพธ์การเปลี่ยนหุ่น สไลด์ดาวน์โหลดฟรี และโภชนาการสุขภาพ',
    type: 'website',
    locale: 'th_TH',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="dark scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen selection:bg-emerald-500 selection:text-slate-950">
        {children}
      </body>
    </html>
  );
}
