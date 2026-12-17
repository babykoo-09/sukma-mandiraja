import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  INITIAL_INQUIRIES,
  INITIAL_PRODUCTS,
  INITIAL_TICKETS,
  INITIAL_UMKMS,
} from '../data/mockData';
import type {
  BuyerInquiry,
  FacilitationStatus,
  FacilitationTicket,
  InquiryStatus,
  MandirajaVillage,
  Product,
  ProductCategoryKey,
  UmkmProfile,
} from '../types';

interface PortalPersistedState {
  umkms: UmkmProfile[];
  products: Product[];
  tickets: FacilitationTicket[];
  inquiries: BuyerInquiry[];
}

interface NewTicketInput {
  umkmId: string;
  productId: string;
  targetMarket: 'Nasional / Luar Kota' | 'Ekspor / Mancanegara';
  requestedChecklistIds: string[];
  notes: string;
}

interface NewInquiryInput {
  productId: string;
  companyName: string;
  destinationCountryCity: string;
  contactEmailOrWa: string;
  estimatedVolume: string;
  message: string;
}

interface RegisterUmkmInput {
  businessName: string;
  ownerName: string;
  village: MandirajaVillage;
  phone: string;
  mainCategory: ProductCategoryKey;
  sampleProductName: string;
}

interface PortalDataContextValue extends PortalPersistedState {
  toggleChecklistItem: (umkmId: string, itemId: string) => void;
  toggleFacilitationRequest: (umkmId: string, itemId: string) => void;
  submitFacilitationTicket: (input: NewTicketInput) => FacilitationTicket | null;
  updateTicketReview: (
    ticketId: string,
    status: FacilitationStatus,
    curatorNote: string
  ) => void;
  toggleProductPublish: (productId: string) => void;
  submitBuyerInquiry: (input: NewInquiryInput) => BuyerInquiry | null;
  updateInquiryStatus: (inquiryId: string, status: InquiryStatus) => void;
  registerDemoUmkm: (input: RegisterUmkmInput) => UmkmProfile;
  resetDemoData: () => void;
}

const PortalDataContext = createContext<PortalDataContextValue | undefined>(undefined);

const STORAGE_KEY = 'gem_mandiraja_data_v1';

const DEFAULT_STATE: PortalPersistedState = {
  umkms: INITIAL_UMKMS,
  products: INITIAL_PRODUCTS,
  tickets: INITIAL_TICKETS,
  inquiries: INITIAL_INQUIRIES,
};

const CATEGORY_FALLBACK_IMAGE: Record<ProductCategoryKey, string> = {
  bamboo: '/src/assets/images/product_bamboo_hamper_1797478900132.jpg',
  food: '/src/assets/images/product_cassava_chips_1797478901047.jpg',
  sugar_spice: '/src/assets/images/product_coconut_sugar_1797478900179.jpg',
  wood: '/src/assets/images/product_teak_craft_1797478896410.jpg',
};

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function PortalDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PortalPersistedState>(() => {
    if (typeof window === 'undefined') return DEFAULT_STATE;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      const parsed = JSON.parse(raw) as Partial<PortalPersistedState>;
      if (
        Array.isArray(parsed.umkms) &&
        Array.isArray(parsed.products) &&
        Array.isArray(parsed.tickets) &&
        Array.isArray(parsed.inquiries)
      ) {
        return {
          umkms: parsed.umkms,
          products: parsed.products,
          tickets: parsed.tickets,
          inquiries: parsed.inquiries,
        };
      }
      return DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleChecklistItem = (umkmId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      umkms: prev.umkms.map((u) => {
        if (u.id !== umkmId) return u;
        const exists = u.checklist.completedIds.includes(itemId);
        const completedIds = exists
          ? u.checklist.completedIds.filter((id) => id !== itemId)
          : [...u.checklist.completedIds, itemId];
        const facilitationRequestedIds = exists
          ? u.checklist.facilitationRequestedIds
          : u.checklist.facilitationRequestedIds.filter((id) => id !== itemId);
        return {
          ...u,
          checklist: { completedIds, facilitationRequestedIds },
        };
      }),
    }));
  };

  const toggleFacilitationRequest = (umkmId: string, itemId: string) => {
    setState((prev) => ({
      ...prev,
      umkms: prev.umkms.map((u) => {
        if (u.id !== umkmId) return u;
        if (u.checklist.completedIds.includes(itemId)) return u;
        const exists = u.checklist.facilitationRequestedIds.includes(itemId);
        const facilitationRequestedIds = exists
          ? u.checklist.facilitationRequestedIds.filter((id) => id !== itemId)
          : [...u.checklist.facilitationRequestedIds, itemId];
        return {
          ...u,
          checklist: {
            ...u.checklist,
            facilitationRequestedIds,
          },
        };
      }),
    }));
  };

  const submitFacilitationTicket = (input: NewTicketInput): FacilitationTicket | null => {
    const umkm = state.umkms.find((u) => u.id === input.umkmId);
    const product = state.products.find((p) => p.id === input.productId);
    if (!umkm || !product) return null;

    const now = todayIso();
    const nextNum = state.tickets.length + 17;
    const newTicket: FacilitationTicket = {
      id: `tkt-${Date.now()}`,
      ticketCode: `GEM-2026-0${nextNum}`,
      umkmId: umkm.id,
      umkmName: umkm.businessName,
      village: umkm.village,
      productId: product.id,
      productName: product.name,
      targetMarket: input.targetMarket,
      requestedChecklistIds: input.requestedChecklistIds,
      notes: input.notes.trim(),
      status: 'Diajukan',
      curatorNote: 'Menunggu penjadwalan review oleh Kurator Ekspor Kecamatan Mandiraja.',
      submittedAt: now,
      updatedAt: now,
    };

    setState((prev) => ({
      ...prev,
      tickets: [newTicket, ...prev.tickets],
    }));
    return newTicket;
  };

  const updateTicketReview = (
    ticketId: string,
    status: FacilitationStatus,
    curatorNote: string
  ) => {
    const now = todayIso();
    setState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status,
              curatorNote: curatorNote.trim() || t.curatorNote,
              updatedAt: now,
            }
          : t
      ),
    }));
  };

  const toggleProductPublish = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, isPublishedGlobal: !p.isPublishedGlobal } : p
      ),
    }));
  };

  const submitBuyerInquiry = (input: NewInquiryInput): BuyerInquiry | null => {
    const product = state.products.find((p) => p.id === input.productId);
    if (!product) return null;

    const nextNum = state.inquiries.length + 95;
    const inquiry: BuyerInquiry = {
      id: `inq-${Date.now()}`,
      inquiryCode: `RFQ-2026-0${nextNum}`,
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      village: product.village,
      companyName: input.companyName.trim(),
      destinationCountryCity: input.destinationCountryCity.trim(),
      contactEmailOrWa: input.contactEmailOrWa.trim(),
      estimatedVolume: input.estimatedVolume.trim(),
      message: input.message.trim(),
      status: 'Baru',
      createdAt: todayIso(),
    };

    setState((prev) => ({
      ...prev,
      inquiries: [inquiry, ...prev.inquiries],
    }));
    return inquiry;
  };

  const updateInquiryStatus = (inquiryId: string, status: InquiryStatus) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === inquiryId ? { ...inq, status } : inq
      ),
    }));
  };

  const registerDemoUmkm = (input: RegisterUmkmInput): UmkmProfile => {
    const timestamp = Date.now();
    const umkmId = `umkm-${timestamp}`;
    const newUmkm: UmkmProfile = {
      id: umkmId,
      businessName: input.businessName.trim(),
      ownerName: input.ownerName.trim(),
      village: input.village,
      phone: input.phone.trim(),
      mainCategory: input.mainCategory,
      establishedYear: new Date().getFullYear(),
      checklist: {
        completedIds: ['chk-ktp-domisili'],
        facilitationRequestedIds: [],
      },
    };

    const productLabel =
      input.sampleProductName.trim() || `Produk Unggulan ${input.businessName.trim()}`;
    const slugBase = productLabel
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const starterProduct: Product = {
      id: `prod-${timestamp}`,
      slug: `${slugBase}-${timestamp}`,
      umkmId,
      umkmName: newUmkm.businessName,
      village: newUmkm.village,
      category: newUmkm.mainCategory,
      name: {
        id: productLabel,
        en: productLabel,
      },
      shortDesc: {
        id: `Produk baru terdaftar oleh ${newUmkm.businessName} dari Desa ${newUmkm.village} untuk proses kurasi ekspor.`,
        en: `Newly registered commodity by ${newUmkm.businessName} from ${newUmkm.village} Village for export curation.`,
      },
      description: {
        id: `Produk didaftarkan melalui SUKMA (Sentra Usaha & Karya Mandiraja) oleh ${newUmkm.ownerName} (${newUmkm.businessName}), Desa ${newUmkm.village}. Menunggu kelengkapan checklist dan kurasi kecamatan.`,
        en: `Registered via SUKMA (Sentra Usaha & Karya Mandiraja) by ${newUmkm.ownerName} (${newUmkm.businessName}), ${newUmkm.village} Village. Pending checklist completion and district curation.`,
      },
      imageUrl: CATEGORY_FALLBACK_IMAGE[newUmkm.mainCategory],
      legalities: [],
      specs: {
        moq: { id: '100 Unit (Estimasi awal)', en: '100 Units (Initial estimate)' },
        monthlyCapacity: { id: '500 Unit / bulan', en: '500 Units / month' },
        shelfLife: { id: '12 bulan', en: '12 months' },
        packagingType: {
          id: 'Menunggu pendampingan standar kemasan',
          en: 'Pending packaging standardization',
        },
        hsCode: 'Menunggu Kurasi',
        fobIndicative: { id: 'Hubungi Kurator', en: 'Contact Curator' },
      },
      isPublishedGlobal: false,
      createdAt: todayIso(),
    };

    setState((prev) => ({
      ...prev,
      umkms: [newUmkm, ...prev.umkms],
      products: [starterProduct, ...prev.products],
    }));

    return newUmkm;
  };

  const resetDemoData = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <PortalDataContext.Provider
      value={{
        ...state,
        toggleChecklistItem,
        toggleFacilitationRequest,
        submitFacilitationTicket,
        updateTicketReview,
        toggleProductPublish,
        submitBuyerInquiry,
        updateInquiryStatus,
        registerDemoUmkm,
        resetDemoData,
      }}
    >
      {children}
    </PortalDataContext.Provider>
  );
}

export function usePortalData() {
  const ctx = useContext(PortalDataContext);
  if (!ctx) {
    throw new Error('usePortalData must be used within PortalDataProvider');
  }
  return ctx;
}
