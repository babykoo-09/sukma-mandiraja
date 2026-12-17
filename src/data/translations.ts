import type {
  FacilitationStatus,
  InquiryStatus,
  Language,
  MandirajaVillage,
  ProductCategoryKey,
} from '../types';

export const VILLAGES: MandirajaVillage[] = [
  'Somawangi',
  'Mandiraja Kulon',
  'Mandiraja Wetan',
  'Glempang',
  'Kaliwungu',
  'Kebanaran',
];

export const CATEGORY_LABELS: Record<ProductCategoryKey, { id: string; en: string }> = {
  bamboo: {
    id: 'Anyaman Bambu & Kriya',
    en: 'Bamboo Weaving & Crafts',
  },
  food: {
    id: 'Olahan Pangan & Keripik',
    en: 'Processed Foods & Chips',
  },
  sugar_spice: {
    id: 'Gula Kelapa & Rempah',
    en: 'Coconut Sugar & Spices',
  },
  wood: {
    id: 'Kayu',
    en: 'Timber & Woodcraft',
  },
};

export const FACILITATION_STATUS_ORDER: FacilitationStatus[] = [
  'Draft',
  'Diajukan',
  'Review Kurator',
  'Perlu Revisi',
  'Layak Agregasi',
  'Terkoneksi Buyer',
];

export const FACILITATION_STATUS_LABELS: Record<FacilitationStatus, { id: string; en: string }> = {
  Draft: { id: 'Draft', en: 'Draft' },
  Diajukan: { id: 'Diajukan', en: 'Submitted' },
  'Review Kurator': { id: 'Review Kurator', en: 'Curator Review' },
  'Perlu Revisi': { id: 'Perlu Revisi', en: 'Needs Revision' },
  'Layak Agregasi': { id: 'Layak Agregasi', en: 'Aggregation Ready' },
  'Terkoneksi Buyer': { id: 'Terkoneksi Buyer', en: 'Buyer Connected' },
};

export const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  'Baru',
  'Diproses Kurator',
  'Sampel Dikirim',
  'Selesai',
];

export const UI_TEXT = {
  brandName: {
    id: 'SUKMA',
    en: 'SUKMA',
  },
  brandSubtitle: {
    id: 'Sentra Usaha & Karya Mandiraja',
    en: 'Mandiraja MSME & Craft Center',
  },
  tagline: {
    id: 'Jiwa UMKM Mandiraja, Siap Ekspor',
    en: 'The Soul of Mandiraja MSMEs, Export Ready',
  },
  nav: {
    home: { id: 'Beranda', en: 'Home' },
    catalog: { id: 'Katalog B2B', en: 'B2B Catalog' },
    umkmPortal: { id: 'Area UMKM', en: 'MSME Area' },
    adminPortal: { id: 'Admin Kecamatan', en: 'District Admin' },
    accessControl: { id: 'Akses Uji Peran', en: 'Trial Role Access' },
  },
  hero: {
    regionLine: {
      id: 'Kecamatan Mandiraja · Kabupaten Banjarnegara · Jawa Tengah',
      en: 'Mandiraja District · Banjarnegara Regency · Central Java',
    },
    title: {
      id: 'Kurasi komoditas dan fasilitasi ekspor UMKM Mandiraja menuju pasar global.',
      en: 'Curating Mandiraja MSME commodities and facilitating export readiness for global buyers.',
    },
    subtitle: {
      id: 'Platform terpadu tingkat kecamatan untuk memetakan kesiapan legalitas produsen desa, mengkurasi standar B2B, serta mengagregasi kapasitas pasok ke buyer nasional dan mancanegara.',
      en: 'A district-level export facilitation portal mapping producer legality readiness, curating B2B trade specifications, and aggregating village supply capacity for international buyers.',
    },
    ctaCatalog: {
      id: 'Jelajahi Katalog B2B',
      en: 'Explore B2B Catalog',
    },
    ctaUmkm: {
      id: 'Cek Kesiapan UMKM',
      en: 'Check MSME Readiness',
    },
    trialBarLabel: {
      id: 'Simulasi Peran Cepat',
      en: 'Quick Role Simulation',
    },
    loginUmkmBtn: {
      id: 'Masuk: UMKM Mandiraja',
      en: 'Sign in: Mandiraja MSME',
    },
    loginAdminBtn: {
      id: 'Masuk: Admin Kecamatan',
      en: 'Sign in: District Admin',
    },
    logoutBtn: {
      id: 'Kembali ke Publik',
      en: 'Switch to Public',
    },
  },
  stats: {
    curatedUmkms: { id: 'UMKM Terkurasi', en: 'Curated MSMEs' },
    exportReadyProducts: { id: 'Produk Tayang B2B', en: 'Published B2B SKUs' },
    connectedVillages: { id: 'Desa Sentra Aktif', en: 'Active Producer Villages' },
    monthlySupply: { id: 'Kapasitas Agregasi/Bln', en: 'Aggregated Capacity/Mo' },
  },
  pillars: {
    heading: {
      id: 'Tiga Pilar Fasilitasi Ekspor Tingkat Kecamatan',
      en: 'Three Pillars of District-Scale Export Facilitation',
    },
    subheading: {
      id: 'Menjembatani pengrajin dan produsen pangan desa dengan standar pengadaan buyer profesional.',
      en: 'Bridging village artisans and food producers with professional international procurement standards.',
    },
    items: [
      {
        index: '01',
        title: {
          id: 'Katalog B2B Dwibahasa',
          en: 'Bilingual B2B Catalog',
        },
        desc: {
          id: 'Menampilkan produk yang telah lolos kurasi kecamatan beserta MOQ, kapasitas pasok bulanan, masa simpan, dan sertifikasi legalitas dalam Bahasa Indonesia dan Inggris.',
          en: 'Showcases district-curated commodities with clear MOQ, monthly supply capacity, shelf life, and legality credentials in both Indonesian and English.',
        },
      },
      {
        index: '02',
        title: {
          id: 'Checklist & Fasilitasi Ekspor',
          en: 'Export Readiness & Facilitation',
        },
        desc: {
          id: 'Asesmen mandiri dua tahap untuk memetakan kelengkapan NIB, Halal, P-IRT, SVLK, hingga kemasan tahan kirim, dilengkapi tiket pendampingan langsung oleh tim kecamatan.',
          en: 'Two-stage self-assessment mapping NIB, Halal, P-IRT, SVLK, and export-grade packaging gaps with direct facilitation tickets handled by district curators.',
        },
      },
      {
        index: '03',
        title: {
          id: 'Agregasi Kapasitas Desa',
          en: 'Village Capacity Aggregation',
        },
        desc: {
          id: 'Menghimpun pasokan dari sentra Somawangi, Mandiraja Kulon, Glempang, hingga Kebanaran agar memenuhi volume pemesanan buyer grosir maupun eksportir.',
          en: 'Consolidates production across Somawangi, Mandiraja Kulon, Glempang, and Kebanaran clusters to reliably meet wholesale and export container volumes.',
        },
      },
    ],
  },
  featured: {
    heading: {
      id: 'Pratinjau Komoditas Unggulan Terkurasi',
      en: 'Featured Curated Commodities',
    },
    subheading: {
      id: 'Produk siap sampel yang telah diverifikasi legalitas dan kapasitas produksinya oleh kurator Kecamatan Mandiraja.',
      en: 'Sample-ready products verified for legality compliance and steady production capacity by Mandiraja district curators.',
    },
    viewAll: {
      id: 'Lihat Semua Produk',
      en: 'View Full Catalog',
    },
  },
  catalog: {
    title: {
      id: 'Katalog Komoditas B2B Mandiraja',
      en: 'Mandiraja B2B Commodity Catalog',
    },
    subtitle: {
      id: 'Menampilkan produk UMKM terkurasi yang berstatus tayang global dan siap permintaan sampel.',
      en: 'Displaying curated MSME products approved for global publication and B2B sample requests.',
    },
    searchPlaceholder: {
      id: 'Cari nama produk, UMKM, atau spesifikasi...',
      en: 'Search product name, producer, or specs...',
    },
    filterVillage: { id: 'Desa Asal', en: 'Origin Village' },
    allVillages: { id: 'Semua Desa', en: 'All Villages' },
    filterCategory: { id: 'Kategori', en: 'Category' },
    allCategories: { id: 'Semua Kategori', en: 'All Categories' },
    filterLegality: { id: 'Legalitas', en: 'Certifications' },
    allLegalities: { id: 'Semua Legalitas', en: 'All Certifications' },
    resetFilters: { id: 'Reset Filter', en: 'Reset Filters' },
    showingCount: {
      id: 'produk terkurasi ditampilkan',
      en: 'curated products shown',
    },
    emptyTitle: {
      id: 'Tidak ada produk yang cocok dengan filter',
      en: 'No products match the selected filters',
    },
    emptyDesc: {
      id: 'Ubah kombinasi desa, kategori, atau sertifikasi legalitas untuk melihat komoditas Mandiraja lainnya.',
      en: 'Adjust village, category, or certification filters to browse other Mandiraja commodities.',
    },
    viewSpecs: {
      id: 'Spesifikasi & RFQ',
      en: 'Specs & RFQ',
    },
  },
  pdp: {
    backToCatalog: {
      id: 'Kembali ke Katalog',
      en: 'Back to Catalog',
    },
    originProducer: {
      id: 'Produsen & Sentra Desa',
      en: 'Producer & Origin Village',
    },
    verifiedCredentials: {
      id: 'Sertifikasi & Legalitas Terverifikasi',
      en: 'Verified Trade & Legality Credentials',
    },
    tradeSpecsTitle: {
      id: 'Spesifikasi Perdagangan B2B',
      en: 'B2B Trade Specifications',
    },
    moq: { id: 'Minimum Order (MOQ)', en: 'Minimum Order (MOQ)' },
    capacity: { id: 'Kapasitas Produksi / Bulan', en: 'Monthly Supply Capacity' },
    shelfLife: { id: 'Estimasi Masa Simpan', en: 'Estimated Shelf Life' },
    packaging: { id: 'Tipe Kemasan Ekspor', en: 'Packaging Specification' },
    hsCode: { id: 'Kode HS Referensi', en: 'Reference HS Code' },
    fobIndicative: { id: 'Indikasi Harga FOB', en: 'Indicative FOB Range' },
    rfqTitle: {
      id: 'Ajukan Permintaan Sampel / RFQ',
      en: 'Request Sample / Submit RFQ',
    },
    rfqSubtitle: {
      id: 'Tim Kurator Kecamatan Mandiraja akan menghubungkan kebutuhan Anda dengan produsen dan mengoordinasikan pengiriman sampel.',
      en: 'Mandiraja District Trade Curators will coordinate sample dispatch and supply aggregation directly with the producer.',
    },
    companyLabel: {
      id: 'Nama Perusahaan / Institusi *',
      en: 'Company / Institution Name *',
    },
    companyPlaceholder: {
      id: 'Contoh: PT Nusantara Trading / Pacific Craft Pte Ltd',
      en: 'e.g. Pacific Craft Pte Ltd',
    },
    destinationLabel: {
      id: 'Negara / Kota Tujuan *',
      en: 'Destination Country / City *',
    },
    destinationPlaceholder: {
      id: 'Contoh: Singapura / Jakarta Selatan / Osaka, Jepang',
      en: 'e.g. Singapore / Osaka, Japan',
    },
    contactLabel: {
      id: 'Kontak Email / WhatsApp *',
      en: 'Email / WhatsApp Contact *',
    },
    contactPlaceholder: {
      id: 'procurement@perusahaan.com / +62 812...',
      en: 'procurement@company.com / +65...',
    },
    volumeLabel: {
      id: 'Estimasi Volume Kebutuhan *',
      en: 'Estimated Order Volume *',
    },
    volumePlaceholder: {
      id: 'Contoh: 500 unit uji coba, lalu 2.000 unit/bulan',
      en: 'e.g. 500 pcs trial, 2,000 pcs monthly',
    },
    notesLabel: {
      id: 'Catatan Tambahan (Opsional)',
      en: 'Additional Notes (Optional)',
    },
    notesPlaceholder: {
      id: 'Kebutuhan label OEM, standar kadar air, atau jadwal sampel...',
      en: 'OEM labeling, moisture specs, or sample timeline...',
    },
    submitRfq: {
      id: 'Kirim Permintaan Sampel / RFQ',
      en: 'Submit Sample Request / RFQ',
    },
    rfqSuccessTitle: {
      id: 'Permintaan Sampel / RFQ Berhasil Dicatat',
      en: 'Sample Request / RFQ Recorded',
    },
    rfqSuccessDesc: {
      id: 'Permintaan Anda telah masuk ke antrean Kurator Ekspor Kecamatan Mandiraja untuk ditindaklanjuti.',
      en: 'Your inquiry has been logged in the Mandiraja District Export Curator queue for follow-up.',
    },
    sendAnotherRfq: {
      id: 'Kirim Permintaan Lain',
      en: 'Submit Another Inquiry',
    },
  },
  footer: {
    desc: {
      id: 'SUKMA (Sentra Usaha & Karya Mandiraja) — Jiwa UMKM Mandiraja, Siap Ekspor. Inisiatif kurasi komoditas dan pendampingan ekspor Kecamatan Mandiraja, Banjarnegara.',
      en: 'SUKMA (Sentra Usaha & Karya Mandiraja) — The Soul of Mandiraja MSMEs, Export Ready. District-level commodity curation and export facilitation for Mandiraja, Banjarnegara.',
    },
    publicLinks: { id: 'Area Publik', en: 'Public Area' },
    portalLinks: { id: 'Layanan UMKM', en: 'MSME Services' },
    copyright: {
      id: '© 2026 SUKMA · Sentra Usaha & Karya Mandiraja, Banjarnegara',
      en: '© 2026 SUKMA · Mandiraja MSME & Craft Center, Banjarnegara',
    },
  },
};

export function tr(text: { id: string; en: string }, lang: Language): string {
  return text[lang];
}
