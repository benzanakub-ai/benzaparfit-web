# benzaparfit — Personal Portfolio & Resource Center

Modern, high-performance personal portfolio and slide resources web platform for **benzaparfit** built with Next.js (App Router), Tailwind CSS, Lucide Icons, and Supabase PostgreSQL.

---

## Features

- **Dark Modern & Vibrant Electric Fitness Aesthetic**: Deep Navy/Slate theme (`#020617`, `#0F172A`), Neon Mint/Lime accents (`#10B981`, `#22C55E`), Soft Cyan highlights (`#06B6D4`), and translucent glassmorphism (`backdrop-blur-md`).
- **Typography**: Google Fonts `Kanit` & `Prompt` for crisp Thai and English rendering.
- **Hero Section**: Catchy headline *"Transform Your Body, Elevate Your Life"*, subtitle, stat counters (500+ Transformations, 98.5% Success Rate), and fast CTA actions.
- **About & Philosophy**: benzaparfit profile card, core mission, and 3 key pillars (Nutrition & Diet, Tailored Fitness, Sustainable Habits).
- **Interactive Transformation Portfolio**: Drag-and-swipe Before & After image comparison slider, category filter tabs, and key metrics badges (Fat % Reduced, Muscle Gained, Duration).
- **Products Showcase**: Recommended health & nutrition products with benefits list, recommended dosage, and direct LINE Official order CTA button.
- **Presentation & Slide Resources Hub (Key Feature)**: Downloadable presentation slide decks and PDF guides, live search input, category filters, and an **embedded PDF Preview Modal** for reading slides directly on the site with download count tracking.
- **Contact & Floating Action**: Social media channels (TikTok, Instagram, Facebook, YouTube, Line), quick consultation form, and a fixed bottom-right floating LINE Official CTA button with pulse animation.
- **Supabase Integration & Fallback**: Native Supabase database support with seamless fallback to realistic mock data if Supabase keys aren't configured yet.

---

## Getting Started

### 1. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 2. Connect Supabase Database (Optional)

1. Create a project on [Supabase](https://supabase.com/).
2. Run the SQL script located in [`supabase/schema.sql`](./supabase/schema.sql) in your Supabase SQL Editor.
3. Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. Restart dev server (`npm run dev`). The site will automatically fetch live data from your Supabase PostgreSQL instance!

---

## Production Build

```bash
npm run build
npm run start
```
