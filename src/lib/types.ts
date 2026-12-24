// ─── Domain types for Fadi Realty ───────────────────────────────────────────

export type PropertyType = "شقة" | "فيلا" | "تاون هاوس";
export type ProjectStatus = "تحت التنفيذ" | "جاهز" | "إطلاق جديد";

export interface PaymentPlan {
  label: string; // e.g. "60 / 40"
  down: number; // % on booking
  during: number; // % during construction
  onHandover: number; // % on handover
  postHandoverYears: number; // years of post-handover installments (0 = none)
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  area: string;
  community: string;
  type: PropertyType;
  status: ProjectStatus;
  priceMin: number; // AED
  priceMax: number; // AED
  bedrooms: string[]; // "استوديو" | "1" | "2" | "3" | "4" | "5" | "6" | "7"
  bathroomsMin: number;
  sizeMin: number; // sqft
  sizeMax: number; // sqft
  handover: string;
  handoverYear: number;
  developer: string;
  paymentPlan: PaymentPlan;
  amenities: string[];
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
  featured: boolean;
  roi: number; // expected rental yield %
  views: number;
  createdAt: string;
}

export type LeadStage =
  | "جديد"
  | "تم التواصل"
  | "مؤهل"
  | "معاينة"
  | "تفاوض"
  | "فوز"
  | "خسارة";

export type LeadSource = "إنستغرام" | "واتساب" | "الموقع" | "إحالة" | "معرض" | "هاتف";

export interface LeadNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  source: LeadSource;
  interest?: string; // project slug or ""
  budget?: number;
  stage: LeadStage;
  priority: "عالية" | "متوسطة" | "منخفضة";
  notes: LeadNote[];
  nextFollowUp?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  projectInterest?: string;
  read: boolean;
  createdAt: string;
}

export type TaskType = "مكالمة" | "اجتماع" | "معاينة" | "متابعة";

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  dueDate: string;
  leadName?: string;
  notes?: string;
  done: boolean;
  createdAt: string;
}

export interface SiteSettings {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  instagram: string;
  orN: string;
  advNo: string;
}

export interface User {
  id: string;
  username: string;
  passwordHash: string;
  salt: string;
  name: string;
  role: string;
}

export interface DB {
  users: User[];
  projects: Project[];
  leads: Lead[];
  messages: Message[];
  tasks: Task[];
  settings: SiteSettings;
}
