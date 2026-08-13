export interface Transformation {
  id: string;
  title: string;
  category: 'Weight Loss' | 'Muscle Building' | 'Fat Loss' | 'Metabolism Reset';
  before_image_url: string;
  after_image_url: string;
  duration: string;
  stats: {
    fat_reduced?: string;
    muscle_gained?: string;
    weight_loss?: string;
    waist_reduced?: string;
  };
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  benefits: string[];
  dosage: string;
  image_url: string;
  order_link: string;
  featured?: boolean;
}

export interface Resource {
  id: string;
  title: string;
  category: 'Nutrition' | 'Weight Loss' | 'Workouts' | 'Product Slides';
  description: string;
  pdf_url: string;
  thumbnail_url: string;
  download_count: number;
  file_size: string;
  page_count: number;
  featured?: boolean;
}

export const MOCK_TRANSFORMATIONS: Transformation[] = [
  {
    id: 'tf-1',
    title: 'คุณนนท์ - ปรับระบบเผาผลาญ & ลดไขมันหน้าท้อง',
    category: 'Fat Loss',
    before_image_url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    after_image_url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
    duration: '12 สัปดาห์',
    stats: {
      fat_reduced: '-14%',
      weight_loss: '-12.5 kg',
      waist_reduced: '-4.5 นิ้ว'
    },
    description: 'เปลี่ยนหุ่นมีพุงให้เป็นร่องซิกแพคชัดเจน โดยไม่ต้องอดอาหาร เน้นการคำนวณสารอาหารแบบปรับสมดุลและสร้างนิสัยยั่งยืน'
  },
  {
    id: 'tf-2',
    title: 'คุณเมย์ - กระชับสัดส่วน & ปั้นหุ่นสวยมีส่วนโค้งเว้า',
    category: 'Weight Loss',
    before_image_url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    after_image_url: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80',
    duration: '8 สัปดาห์',
    stats: {
      fat_reduced: '-9%',
      muscle_gained: '+2.1 kg',
      weight_loss: '-7.0 kg'
    },
    description: 'ลดไขมันส่วนเกินบริเวณต้นขาและหน้าท้อง พร้อมสร้างความฟิตแอนด์เฟิร์มด้วยเวทเทรนนิ่งเบาๆ และโภชนาการตรงจุด'
  },
  {
    id: 'tf-3',
    title: 'คุณกอล์ฟ - เปลี่ยนผอมมีพุงเป็นกล้ามเนื้อสมส่วน',
    category: 'Muscle Building',
    before_image_url: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=800&q=80',
    after_image_url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80',
    duration: '16 สัปดาห์',
    stats: {
      muscle_gained: '+5.8 kg',
      fat_reduced: '-6%',
      waist_reduced: '-2.0 นิ้ว'
    },
    description: 'เพิ่มมวลกล้ามเนื้อและความแข็งแรง อกไหล่กว้างขึ้น ลีนไขมันสะสม เพิ่มพลังงานในการทำงานระหว่างวัน'
  },
  {
    id: 'tf-4',
    title: 'คุณเจมส์ - ฟื้นฟูระบบเผาผลาญพังจากการโยโย่',
    category: 'Metabolism Reset',
    before_image_url: 'https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=800&q=80',
    after_image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    duration: '10 สัปดาห์',
    stats: {
      weight_loss: '-9.2 kg',
      fat_reduced: '-11%',
      waist_reduced: '-3.8 นิ้ว'
    },
    description: 'แก้ไขปัญหาน้ำหนักนิ่งจากการทานน้อยเกินไป ปรับ Reverse Dieting จนทานได้เยอะขึ้นแต่น้ำหนักและไขมันยังคงลดลงต่อเนื่อง'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'BodyKey by Nutrilite',
    category: 'Meal Replacement',
    description: 'ผลิตภัณฑ์ทดแทนมื้ออาหาร สารอาหารครบ 5 หมู่ แคลอรีต่ำ ให้โปรตีน ใยอาหาร วิตามินและแร่ธาตุจำเป็น ช่วยควบคุมแคลอรีและดูแลรูปร่างอย่างปลอดภัย',
    benefits: [
      'สารอาหารครบถ้วน 5 หมู่ สามารถทดแทนมื้ออาหารได้จริง',
      'คุมแคลอรีเพียง ~200 kcal ต่อมื้อ อิ่มท้องนาน',
      'โปรตีนสูง พร้อมใยอาหารช่วยกระตุ้นการขับถ่าย',
      '0% ไขมันทรานส์ ปราศจากสารกันเสีย'
    ],
    dosage: 'ชง 1 ซอง ผสมน้ำเย็นหรือนมถั่วเหลือง 250 ml ทานทดแทนมื้อเช้า หรือมื้อเย็น',
    image_url: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: true
  },
  {
    id: 'prod-2',
    name: 'Nutrilite All Plant Protein',
    category: 'Plant-Based Protein',
    description: 'โปรตีนสกัดจากพืชธรรมชาติ 100% (ถั่วเหลือง, ข้าวสาลี, ถั่วลันเตา) ให้กรดอะมิโนจำเป็นครบถ้วน ปราศจากไขมันและโคเลสเตอรอล',
    benefits: [
      'โปรตีนสกัดจากพืช 100% ดูดซึมง่าย สบายท้อง',
      'ให้กรดอะมิโนจำเป็นครบถ้วนทั้ง 9 ชนิด',
      '0% Cholesterol, 0% Fat, ปราศจากน้ำตาลแลคโตส',
      'ช่วยซ่อมแซมและเสริมสร้างมวลกล้ามเนื้อให้ฟิตแอนด์เฟิร์ม'
    ],
    dosage: 'ชง 2 ช้อนตวง (10g โปรตีน) ผสมน้ำเย็นหรือเครื่องดื่มตามชอบ วันละ 1-2 ครั้ง',
    image_url: 'https://images.unsplash.com/photo-1593095940071-007dd245818d?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: true
  },
  {
    id: 'prod-3',
    name: 'Nutrilite Double X Phytoblend',
    category: 'Multivitamins & Phytonutrients',
    description: 'วิตามินรวม เกลือแร่รวม และสารสกัดไฟโตนิวเทรียนท์จากพืช 5 สี 22 ชนิด ช่วยต่อต้านอนุมูลอิสระ ชะลอวัย และฟื้นฟูเซลล์ร่างกาย',
    benefits: [
      'วิตามินรวม 12 ชนิด + เกลือแร่รวม 10 ชนิด',
      'เข้มข้นด้วยสารสกัดไฟโตนิวเทรียนท์จากพืชหลากสี 22 ชนิด',
      'ช่วยต่อต้านอนุมูลอิสระและปกป้องเซลล์จากการถูกทำลาย',
      'เพิ่มภูมิคุ้มกันและความสดชื่น ตื่นมาไม่อ่อนเพลีย'
    ],
    dosage: 'รับประทานอย่างละ 1 เม็ด (วิตามิน, เกลือแร่, ไฟโตนิวเทรียนท์) พร้อมมื้ออาหาร วันละ 2 ครั้ง',
    image_url: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: true
  },
  {
    id: 'prod-4',
    name: 'Nutrilite Salmon Omega-3 Complex',
    category: 'Essential Fatty Acids',
    description: 'น้ำมันปลาแซลมอนสกัดบริสุทธิ์ ให้กรดไขมันจำเป็นกลุ่มโอเมก้า-3 (EPA & DHA) ช่วยบำรุงหัวใจ สมอง หลอดเลือด และลดการอักเสบในร่างกาย',
    benefits: [
      'อุดมด้วย EPA & DHA สกัดบริสุทธิ์จากปลาแซลมอนธรรมชาติ',
      'ช่วยลดระดับไตรกลีเซอไรด์และไขมันเลวในเลือด',
      'บำรุงระบบประสาท สมอง และสายตา',
      'ลดอาการอักเสบของข้อต่อและกล้ามเนื้อหลังออกกำลังกาย'
    ],
    dosage: 'รับประทานวันละ 1-2 แคปซูล พร้อมมื้ออาหาร',
    image_url: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: false
  },
  {
    id: 'prod-5',
    name: 'Nutrilite Green-T Plus',
    category: 'Fat Burner & EGCG',
    description: 'สารสกัดจากชาเขียวปราศจากคาเฟอีน อุดมด้วย EGCG เข้มข้น ช่วยเพิ่มอัตราการเผาผลาญไขมันสะสม สลายไขมันหน้าท้อง และคุมระดับน้ำตาล',
    benefits: [
      'มีสาร EGCG สูง สกัดชาเขียวเทคโนโลยี GreenSelect Phytosome',
      'ช่วยเร่งอัตราการเผาผลาญพลังงานและไขมันสะสม (Thermogenesis)',
      'สลายไขมันส่วนเกินบริเวณหน้าท้องและรอบเอว',
      'ปราศจากคาเฟอีน ไม่ทำให้ใจสั่น นอนหลับสบาย'
    ],
    dosage: 'รับประทาน 1 เม็ด พร้อมมื้ออาหารเช้า และ 1 เม็ด พร้อมมื้ออาหารเย็น',
    image_url: 'https://images.unsplash.com/photo-1550572017-edf706cf4646?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: false
  }
];

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'res-1',
    title: 'สไลด์บรรยาย: โภชนาการปลดล็อกไขมันหน้าท้อง (Fat Loss Blueprint)',
    category: 'Nutrition',
    description: 'เอกสารประกอบการบรรยายสไลด์ฉบับเต็ม เจาะลึกการคำนวณ TDEE/BMR การจัดสัดส่วน Macro และเทคนิคเลือกอาหารทานนอกบ้าน',
    pdf_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    thumbnail_url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    download_count: 1420,
    file_size: '6.8 MB',
    page_count: 32,
    featured: true
  },
  {
    id: 'res-2',
    title: 'คู่มือแก้ไขระบบเผาผลาญพัง & Reverse Dieting Guide',
    category: 'Weight Loss',
    description: 'สไลด์สรุปขั้นตอนการไต่ระดับแคลอรีเพิ่มการเผาผลาญ สำหรับคนที่เจอกำแพงน้ำหนักนิ่ง หรือโยโย่จากการทานน้อย',
    pdf_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    thumbnail_url: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    download_count: 980,
    file_size: '4.2 MB',
    page_count: 24,
    featured: true
  },
  {
    id: 'res-3',
    title: 'ตารางฝึกเวทเทรนนิ่ง 4 วัน/สัปดาห์ สำหรับผู้เริ่มต้นถึงระดับกลาง',
    category: 'Workouts',
    description: 'โปรแกรมฝึก Upper/Lower Split พร้อมรูปประกอบท่าทาง มุมองศาโฟกัส และจำนวนเซต/ครั้งเพื่อสร้างกล้ามเนื้อ',
    pdf_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    thumbnail_url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    download_count: 2150,
    file_size: '8.5 MB',
    page_count: 18,
    featured: true
  },
  {
    id: 'res-4',
    title: 'สไลด์แนะนำกลุ่มผลิตภัณฑ์ Nutrilite Health & Slimming Set',
    category: 'Product Slides',
    description: 'ข้อมูลเชิงลึกทางวิทยาศาสตร์ กลไกการทำงานของ Nutrilite BodyKey, All Plant Protein, Double X, Fish Oil & Green-T Plus',
    pdf_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    thumbnail_url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    download_count: 650,
    file_size: '5.1 MB',
    page_count: 15,
    featured: false
  }
];
