import type { ChecklistItemDef } from '../types';

export const EXPORT_CHECKLIST_ITEMS: ChecklistItemDef[] = [
  {
    id: 'chk-ktp-domisili',
    stage: 1,
    label: {
      id: 'KTP Pemilik & Surat Keterangan Domisili Usaha Desa',
      en: 'Owner ID & Village Business Domicile Letter',
    },
    hint: {
      id: 'Identitas penanggung jawab UMKM yang terverifikasi oleh pemerintah desa setempat di Kecamatan Mandiraja.',
      en: 'Verified owner identification and village domicile endorsement from Mandiraja local administration.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-nib',
    stage: 1,
    label: {
      id: 'Nomor Induk Berusaha (NIB) OSS RBA',
      en: 'Business Identification Number (NIB)',
    },
    hint: {
      id: 'Legalitas dasar berusaha melalui sistem OSS sebagai syarat utama pendaftaran perizinan lanjutan dan pembiayaan.',
      en: 'Foundational business registration via OSS RBA required for further licensing and B2B procurement.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-foto-bersih',
    stage: 1,
    label: {
      id: 'Foto Produk Bersih & Spesifikasi Ukuran/Berat',
      en: 'Clean Studio Product Photos & Dimension Specs',
    },
    hint: {
      id: 'Minimal 3 foto pencahayaan netral tanpa teks promosi berlebih serta data ukuran, berat bersih, dan varian.',
      en: 'At least 3 neutral-lit photos without promotional overlays plus exact dimensions and net weight.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-kapasitas',
    stage: 1,
    label: {
      id: 'Kapasitas Produksi Rutin Bulanan Terukur',
      en: 'Measurable Routine Monthly Production Capacity',
    },
    hint: {
      id: 'Catatan output bulanan yang konsisten serta ketersediaan bahan baku lokal atau kelompok pengrajin binaan.',
      en: 'Consistent monthly output records backed by reliable local raw materials or artisan groups.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-sertifikat',
    stage: 2,
    label: {
      id: 'Sertifikat Legalitas Sektor (Halal / P-IRT / SVLK)',
      en: 'Sectoral Certification (Halal / P-IRT / SVLK)',
    },
    hint: {
      id: 'Sertifikasi Halal & P-IRT untuk produk pangan/rempah atau SVLK/legalitas kayu untuk kerajinan kayu & bambu.',
      en: 'Halal & P-IRT for food/spice products or SVLK timber legality verification for woodcraft.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-kemasan',
    stage: 2,
    label: {
      id: 'Kemasan Tahan Kirim Jarak Jauh / Standar Ekspor',
      en: 'Long-Haul & Export-Grade Protective Packaging',
    },
    hint: {
      id: 'Kemasan kedap lembab (aluminium foil/vacuum/desiccant) atau karton bergelombang ganda untuk pengiriman kargo.',
      en: 'Moisture-barrier pouches or double-wall corrugated export cartons suitable for freight handling.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-masa-simpan',
    stage: 2,
    label: {
      id: 'Estimasi Masa Simpan & Pelabelan Komposisi Jelas',
      en: 'Defined Shelf Life & Bilingual Ingredient Labeling',
    },
    hint: {
      id: 'Uji ketahanan produk minimal 6–12 bulan (pangan) atau ketahanan anti-jamur (kriya) dengan label kode produksi.',
      en: 'Verified 6–12 month shelf stability (food) or anti-fungal treatment (craft) with batch codes.',
    },
    weight: 12.5,
  },
  {
    id: 'chk-kurasi-sampel',
    stage: 2,
    label: {
      id: 'Kesiapan Sampel Fisik untuk Kurasi Kecamatan & Buyer',
      en: 'Physical Sample Readiness for Curator & Buyer Review',
    },
    hint: {
      id: 'Stok sampel minimal 3–5 unit siap kirim dalam 48 jam apabila ada permintaan RFQ dari calon buyer.',
      en: 'Minimum 3–5 physical sample units ready for dispatch within 48 hours upon buyer RFQ.',
    },
    weight: 12.5,
  },
];

export function calculateReadinessScore(completedIds: string[]): number {
  const total = EXPORT_CHECKLIST_ITEMS.reduce((acc, item) => {
    return completedIds.includes(item.id) ? acc + item.weight : acc;
  }, 0);
  return Math.round(total);
}
