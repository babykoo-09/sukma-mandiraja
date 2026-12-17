export type Language = 'id' | 'en';

export type UserRole = 'guest' | 'umkm' | 'admin';

export type MandirajaVillage =
  | 'Somawangi'
  | 'Mandiraja Kulon'
  | 'Mandiraja Wetan'
  | 'Glempang'
  | 'Kaliwungu'
  | 'Kebanaran';

export type ProductCategoryKey = 'bamboo' | 'food' | 'sugar_spice' | 'wood';

export type LegalityBadge = 'NIB' | 'Halal' | 'P-IRT' | 'SVLK';

export type FacilitationStatus =
  | 'Draft'
  | 'Diajukan'
  | 'Review Kurator'
  | 'Perlu Revisi'
  | 'Layak Agregasi'
  | 'Terkoneksi Buyer';

export type InquiryStatus = 'Baru' | 'Diproses Kurator' | 'Sampel Dikirim' | 'Selesai';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProductSpecs {
  moq: LocalizedText;
  monthlyCapacity: LocalizedText;
  shelfLife: LocalizedText;
  packagingType: LocalizedText;
  hsCode: string;
  fobIndicative: LocalizedText;
}

export interface Product {
  id: string;
  slug: string;
  umkmId: string;
  umkmName: string;
  village: MandirajaVillage;
  category: ProductCategoryKey;
  name: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  imageUrl: string;
  legalities: LegalityBadge[];
  specs: ProductSpecs;
  isPublishedGlobal: boolean;
  isFeatured?: boolean;
  createdAt: string;
}

export interface ChecklistItemDef {
  id: string;
  stage: 1 | 2;
  label: LocalizedText;
  hint: LocalizedText;
  weight: number;
}

export interface UmkmChecklistState {
  completedIds: string[];
  facilitationRequestedIds: string[];
}

export interface UmkmProfile {
  id: string;
  businessName: string;
  ownerName: string;
  village: MandirajaVillage;
  phone: string;
  mainCategory: ProductCategoryKey;
  establishedYear: number;
  checklist: UmkmChecklistState;
}

export interface FacilitationTicket {
  id: string;
  ticketCode: string;
  umkmId: string;
  umkmName: string;
  village: MandirajaVillage;
  productId: string;
  productName: LocalizedText;
  targetMarket: 'Nasional / Luar Kota' | 'Ekspor / Mancanegara';
  requestedChecklistIds: string[];
  notes: string;
  status: FacilitationStatus;
  curatorNote: string;
  submittedAt: string;
  updatedAt: string;
}

export interface BuyerInquiry {
  id: string;
  inquiryCode: string;
  productId: string;
  productSlug: string;
  productName: LocalizedText;
  village: MandirajaVillage;
  companyName: string;
  destinationCountryCity: string;
  contactEmailOrWa: string;
  estimatedVolume: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}
