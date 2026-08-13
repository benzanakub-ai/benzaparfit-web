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
    name: 'ProLean Protein Isolate Clean & Lean',
    category: 'Protein & Lean Muscle',
    description: 'เวย์โปรตีนไอโซเลทบริสุทธิ์สูง ดูดซึมไว อัดแน่นด้วยโปรตีน 27g ต่อซอง แคลอรีต่ำ ปราศจากไขมันและน้ำตาล',
    benefits: [
      'เสริมสร้างและซ่อมแซมมวลกล้ามเนื้อ',
      'ช่วยให้อิ่มนาน ลดความอยากกินจุกจิกระหว่างวัน',
      '0% Fat, 0% Added Sugar, Lactose Free',
      'ผสม BCAAs ช่วยลดอาการล้าหลังออกกำลังกาย'
    ],
    dosage: 'ชง 1 ซอง ผสมน้ำเย็น 250-300 ml ทานหลังออกกำลังกาย หรือทดแทนมื้อเช้า',
    image_url: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: true
  },
  {
    id: 'prod-2',
    name: 'MetaBurn Thermal Fat Igniter',
    category: 'Fat Burner & Energy',
    description: 'สูตรสารสกัดธรรมชาติกระตุ้น Thermogenesis ช่วยดึงไขมันเก่าออกมาเผาผลาญเป็นพลังงานตลอดทั้งวัน',
    benefits: [
      'เพิ่มอัตราการเผาผลาญพลังงาน (BMR)',
      'สกัดจากชาเขียว, L-Carnitine, และสารสกัดพริกไทยดำ',
      'ช่วยเพิ่มสมาธิและความอึดในการออกกำลังกาย',
      'ไม่ทำให้ใจสั่น ไม่กระตุกพลังงาน'
    ],
    dosage: 'รับประทาน 1-2 แคปซูล ก่อนอาหารเช้า หรือก่อนออกกำลังกาย 30 นาที',
    image_url: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: true
  },
  {
    id: 'prod-3',
    name: 'FiberGut Daily Detox & Prebiotics',
    category: 'Digestive & Gut Health',
    description: 'ไฟเบอร์พรีไบโอติกส์เข้มข้น ปรับสมดุลจุลินทรีย์ในลำไส้ ลดอาการท้องผูก หน้าท้องยุบ ล้างสารพิษสะสม',
    benefits: [
      'ปรับระบบขับถ่ายให้เป็นปกติทุกเช้า',
      'อุ้มน้ำ ขับไขมันตกค้างในลำไส้ใหญ่',
      'ช่วยให้ผิวพรรณสดใส ลดการเกิดสิว',
      'รสชาติอร่อย ทานง่าย ไม่ปวดบิด'
    ],
    dosage: 'ชง 1 ซองกับน้ำเย็น 200 ml ดื่มก่อนนอนวันละ 1 ครั้ง',
    image_url: 'https://images.unsplash.com/photo-1550572017-edf706cf4646?auto=format&fit=crop&w=800&q=80',
    order_link: 'https://line.me/ti/p/@benzaparfit',
    featured: false
  },
  {
    id: 'prod-4',
    name: 'VitalMulti 360 Complex',
    category: 'Vitamins & Health Maintenance',
    description: 'วิตามินและแร่ธาตุรวม 24 ชนิด เสริมภูมิคุ้มกัน ชะลอวัย และเพิ่มความสดชื่น เหมาะสำหรับผู้ที่คุมอาหารหนัก',
    benefits: [
      'ป้องกันภาวะขาดวิตามินช่วงคุมน้ำหนัก',
      'ช่วยบำรุงระบบประสาทและการนอนหลับ',
      'มีต้านอนุมูลอิสระสูง ป้องกันเซลล์เสื่อม',
      'บำรุงผม เล็บ และผิวพรรณ'
    ],
    dosage: 'รับประทาน 1 เม็ดพร้อมมื้ออาหารเช้า',
    image_url: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80',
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
    title: 'สไลด์แนะนำกลุ่มผลิตภัณฑ์เสริมอาหาร ProLean & MetaBurn',
    category: 'Product Slides',
    description: 'ข้อมูลเชิงลึกทางวิทยาศาสตร์ กลไกการทำงานของสารสกัด และตารางเวลาการรับประทานคู่กับการออกกำลังกาย',
    pdf_url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    thumbnail_url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    download_count: 650,
    file_size: '5.1 MB',
    page_count: 15,
    featured: false
  }
];
