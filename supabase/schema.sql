-- Supabase Schema for benzaparfit Personal Portfolio & Resource Center

-- 1. Transformations Table
CREATE TABLE IF NOT EXISTS public.transformations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'Weight Loss', -- 'Weight Loss', 'Muscle Building', 'Fat Loss', 'Metabolism Reset'
    before_image_url TEXT NOT NULL,
    after_image_url TEXT NOT NULL,
    duration VARCHAR(50) NOT NULL, -- e.g. '12 Weeks'
    stats JSONB NOT NULL DEFAULT '{}'::jsonb, -- e.g. {"fat_reduced": "12%", "muscle_gained": "+3.5kg", "starting_weight": "85kg", "current_weight": "71kg"}
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Products Table
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- 'Nutrition', 'Supplements', 'Protein', 'Meal Replacement', 'Vitamins'
    description TEXT NOT NULL,
    benefits JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of string benefits e.g. ["เร่งการเผาผลาญไขมัน", "เสริมสร้างกล้ามเนื้อ"]
    dosage TEXT, -- e.g. "รับประทาน 1 ซอง ก่อนออกกำลังกาย 30 นาที"
    image_url TEXT NOT NULL,
    order_link TEXT NOT NULL, -- Line Official or e-commerce URL
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Resources Table (Slide Decks & PDF Guides)
CREATE TABLE IF NOT EXISTS public.resources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- 'Nutrition', 'Weight Loss', 'Workouts', 'Product Slides'
    description TEXT NOT NULL,
    pdf_url TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL,
    download_count INT DEFAULT 0,
    file_size VARCHAR(50), -- e.g. '4.2 MB'
    page_count INT DEFAULT 1,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.transformations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Allow public read access on transformations" ON public.transformations FOR SELECT USING (true);
CREATE POLICY "Allow public read access on products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read access on resources" ON public.resources FOR SELECT USING (true);

-- Storage bucket setup instructions:
-- Create a public bucket named 'benzaparfit-assets' in Supabase Dashboard -> Storage
-- Allow public read access to 'benzaparfit-assets'
