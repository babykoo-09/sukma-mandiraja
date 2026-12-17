import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { ResilientImage } from '../components/ResilientImage';
import { SukmaLogo } from '../components/SukmaLogo';
import { useLanguage } from '../context/LanguageContext';
import { usePortalData } from '../context/PortalDataContext';
import { CATEGORY_LABELS, UI_TEXT, tr } from '../data/translations';
import type { ProductCategoryKey } from '../types';

const CATEGORY_SHOWCASE: {
  key: ProductCategoryKey;
  image: string;
  pill: { id: string; en: string };
}[] = [
  {
    key: 'bamboo',
    image: '/src/assets/images/product_bamboo_hamper_1797478900132.jpg',
    pill: { id: 'Somawangi', en: 'Somawangi' },
  },
  {
    key: 'sugar_spice',
    image: '/src/assets/images/product_coconut_sugar_1797478900179.jpg',
    pill: { id: 'Mandiraja Kulon', en: 'Mandiraja Kulon' },
  },
  {
    key: 'food',
    image: '/src/assets/images/product_cassava_chips_1797478901047.jpg',
    pill: { id: 'Glempang', en: 'Glempang' },
  },
  {
    key: 'wood',
    image: '/src/assets/images/product_teak_craft_1797478896410.jpg',
    pill: { id: 'Mandiraja Wetan', en: 'Mandiraja Wetan' },
  },
];

export function HomePage() {
  const { language } = useLanguage();
  const { products, umkms } = usePortalData();

  const publishedProducts = products.filter((p) => p.isPublishedGlobal);
  const activeVillages = new Set(umkms.map((u) => u.village)).size;

  const pillarMedia = [
    {
      image: '/src/assets/images/hero_mandiraja_export_1797478898321.jpg',
      pill: { id: 'Katalog B2B · ID / EN', en: 'Bilingual B2B Catalog' },
      ctaTo: '/catalog',
      ctaLabel: { id: 'Lihat Katalog', en: 'Browse Catalog' },
    },
    {
      image: '/src/assets/images/product_spice_ginger_1797478900684.jpg',
      pill: { id: 'Skor Kesiapan 0–100%', en: 'Readiness Score 0–100%' },
      ctaTo: '/umkm/checklist',
      ctaLabel: { id: 'Buka Checklist', en: 'Open Checklist' },
    },
    {
      image: '/src/assets/images/product_bamboo_hamper_1797478900132.jpg',
      pill: { id: '6 Desa Sentra Mandiraja', en: '6 Mandiraja Villages' },
      ctaTo: '/catalog',
      ctaLabel: { id: 'Jelajahi Sentra Desa', en: 'Explore Village Clusters' },
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-batik">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1280px] px-4 pt-5 pb-8 sm:px-6 sm:pt-10 sm:pb-16">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="mb-3 inline-flex flex-wrap items-center gap-3 rounded-[18px] border border-[#d8dcd3] bg-white/95 px-3 py-2 shadow-[0_6px_20px_rgba(23,41,34,0.04)] sm:mb-4">
                <SukmaLogo variant="compact" />
                <div className="border-l border-[#d8dcd3] pl-3">
                  <p className="text-[11px] font-bold tracking-wide text-[#235c45] sm:text-[12px]">
                    {tr(UI_TEXT.tagline, language)}
                  </p>
                  <p className="text-[10.5px] font-medium text-[#56615b] sm:text-[11px]">
                    {tr(UI_TEXT.hero.regionLine, language)}
                  </p>
                </div>
              </div>

              <h1 className="font-display text-[24px] font-semibold leading-[1.16] tracking-[-0.5px] text-[#18241f] text-balance sm:text-[46px] sm:tracking-[-1.2px] lg:text-[58px] lg:leading-[1.1]">
                {language === 'id'
                  ? 'Komoditas desa Mandiraja, dikurasi untuk pasar global.'
                  : 'Mandiraja village craft & harvest, curated for global trade.'}
              </h1>

              <p className="mt-3 max-w-xl text-[13.5px] leading-[1.48] text-[#38433d] sm:mt-5 sm:text-[16px]">
                {tr(UI_TEXT.hero.subtitle, language)}
              </p>

              <div className="mt-5 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  to="/catalog"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[14px] bg-[#235c45] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#194734] sm:h-11 sm:rounded-[16px] sm:px-5 sm:text-[14px] whitespace-nowrap pin-focus-ring"
                >
                  <span>{tr(UI_TEXT.hero.ctaCatalog, language)}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/umkm/checklist"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[14px] border border-[#d8dcd3] bg-white px-4 text-[13px] font-bold text-[#18241f] transition-colors hover:bg-[#e4e7de] sm:h-11 sm:rounded-[16px] sm:px-5 sm:text-[14px] whitespace-nowrap pin-focus-ring"
                >
                  <span>{tr(UI_TEXT.hero.ctaUmkm, language)}</span>
                </Link>
              </div>
            </div>

            {/* Mobile-clean Hero Showcase: Full-width main card on mobile + clean 2-up below; staggered 2-col on sm+ */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-6">
              <Link
                to="/catalog"
                className="group relative col-span-2 overflow-hidden rounded-[24px] bg-[#f3f4ef] shadow-[0_12px_32px_rgba(23,41,34,0.08)] sm:col-span-1 sm:mt-6 sm:rounded-[32px]"
              >
                <ResilientImage
                  src="/src/assets/images/hero_mandiraja_export_1797478898321.jpg"
                  alt={
                    language === 'id'
                      ? 'Koleksi komoditas ekspor Mandiraja'
                      : 'Mandiraja export commodity showcase'
                  }
                  aspectClass="aspect-[16/10] sm:aspect-[4/5]"
                  className="transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold leading-none text-[#18241f] sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-2 sm:text-[12px]">
                  {language === 'id' ? 'Kurasi Ekspor B2B' : 'B2B Export Curated'}
                </span>
              </Link>

              <div className="col-span-2 grid grid-cols-2 gap-3 sm:col-span-1 sm:flex sm:flex-col">
                <Link
                  to="/catalog/set-keranjang-anyam-bambu-somawangi"
                  className="group relative overflow-hidden rounded-[16px] bg-[#f3f4ef] shadow-[0_8px_24px_rgba(23,41,34,0.06)]"
                >
                  <ResilientImage
                    src="/src/assets/images/product_bamboo_hamper_1797478900132.jpg"
                    alt="Anyaman Bambu Somawangi"
                    aspectClass="aspect-[4/3]"
                    className="transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold leading-none text-[#18241f] sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[12px]">
                    Somawangi
                  </span>
                </Link>
                <Link
                  to="/catalog/gula-semut-kelapa-organik-mandiraja"
                  className="group relative overflow-hidden rounded-[16px] bg-[#f3f4ef] shadow-[0_8px_24px_rgba(23,41,34,0.06)]"
                >
                  <ResilientImage
                    src="/src/assets/images/product_coconut_sugar_1797478900179.jpg"
                    alt="Gula Semut Mandiraja Kulon"
                    aspectClass="aspect-[4/3]"
                    className="transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold leading-none text-[#235c45] sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[12px]">
                    NIB · Halal · P-IRT
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* 4-Column Crisp Divider Metrics Grid (2x2 on mobile, 4x1 on desktop) */}
          <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[#d8dcd3] bg-[#d8dcd3] sm:mt-10 sm:grid-cols-4 sm:rounded-[16px]">
            <div className="bg-white/95 p-3.5 sm:p-5">
              <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                {tr(UI_TEXT.stats.curatedUmkms, language)}
              </p>
              <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.5px] text-[#235c45] tabular-nums sm:text-[28px] sm:tracking-[-0.8px]">
                {umkms.length}
              </p>
            </div>
            <div className="bg-white/95 p-3.5 sm:p-5">
              <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                {tr(UI_TEXT.stats.exportReadyProducts, language)}
              </p>
              <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.5px] text-[#18241f] tabular-nums sm:text-[28px] sm:tracking-[-0.8px]">
                {publishedProducts.length}
              </p>
            </div>
            <div className="bg-white/95 p-3.5 sm:p-5">
              <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                {tr(UI_TEXT.stats.connectedVillages, language)}
              </p>
              <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.5px] text-[#18241f] tabular-nums sm:text-[28px] sm:tracking-[-0.8px]">
                {activeVillages}
              </p>
            </div>
            <div className="bg-white/95 p-3.5 sm:p-5">
              <p className="text-[11px] font-medium text-[#56615b] sm:text-[12px]">
                {tr(UI_TEXT.stats.monthlySupply, language)}
              </p>
              <p className="mt-1 font-display text-[20px] font-bold tracking-[-0.5px] text-[#235c45] tabular-nums sm:text-[28px] sm:tracking-[-0.8px]">
                14.8+ Ton
              </p>
            </div>
          </div>
        </section>

        {/* Category Tiles Section */}
        <section className="border-y border-[#e4e7de] bg-white/90 py-8 backdrop-blur-[1px] sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
              <div>
                <h2 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
                  {language === 'id'
                    ? 'Jelajahi komoditas unggulan sentra desa'
                    : 'Explore curated village commodity clusters'}
                </h2>
                <p className="mt-1 text-[13px] leading-[1.45] text-[#38433d] sm:mt-1.5 sm:text-[16px]">
                  {language === 'id'
                    ? 'Empat sektor produksi utama dari pengrajin dan petani Kecamatan Mandiraja.'
                    : 'Four core export-ready sectors from Mandiraja artisans and farmer collectives.'}
                </p>
              </div>
              <Link
                to="/catalog"
                className="inline-flex h-9 items-center gap-1.5 rounded-[14px] bg-[#f3f4ef] px-3.5 text-[12px] font-bold text-[#18241f] hover:bg-[#e4e7de] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[14px] whitespace-nowrap"
              >
                <span>{tr(UI_TEXT.featured.viewAll, language)}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-4 lg:grid-cols-4">
              {CATEGORY_SHOWCASE.map((cat) => (
                <Link
                  key={cat.key}
                  to={`/catalog?cat=${cat.key}`}
                  className="group rounded-[14px] border border-[#e4e7de] bg-[#f3f4ef] p-2.5 transition-colors hover:border-[#8f9368] hover:bg-[#e4e7de]/75 sm:rounded-[16px] sm:p-4"
                >
                  <div className="relative overflow-hidden rounded-[10px] bg-white sm:rounded-[16px]">
                    <ResilientImage
                      src={cat.image}
                      alt={tr(CATEGORY_LABELS[cat.key], language)}
                      aspectClass="aspect-square"
                      className="transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-bold leading-none text-[#235c45] sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[12px]">
                      {tr(cat.pill, language)}
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] font-semibold leading-[1.3] text-[#18241f] group-hover:text-[#235c45] sm:mt-3 sm:text-[16px]">
                    {tr(CATEGORY_LABELS[cat.key], language)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Alternating Feature Cards (3 Pillars) */}
        <section className="py-8 sm:py-16">
          <div className="mx-auto max-w-[1280px] space-y-5 px-4 sm:space-y-8 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
                {tr(UI_TEXT.pillars.heading, language)}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.45] text-[#38433d] sm:mt-2 sm:text-[16px]">
                {tr(UI_TEXT.pillars.subheading, language)}
              </p>
            </div>

            {UI_TEXT.pillars.items.map((pillar, idx) => {
              const media = pillarMedia[idx];
              const isSoft = idx % 2 === 1;
              const isReversed = idx % 2 === 1;

              return (
                <div
                  key={pillar.index}
                  className={`grid grid-cols-1 items-center gap-5 rounded-[20px] border border-[#e4e7de] p-4 shadow-[0_8px_24px_rgba(23,41,34,0.04)] sm:gap-8 sm:rounded-[20px] sm:p-8 lg:grid-cols-12 ${
                    isSoft ? 'bg-[#f3f4ef]/95' : 'bg-white/95'
                  }`}
                >
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-2 lg:pl-6' : 'lg:pr-6'
                    }`}
                  >
                    <p className="text-[11px] font-bold text-[#235c45] tabular-nums sm:text-[12px]">
                      {pillar.index}
                    </p>
                    <h3 className="mt-1 font-display text-[18px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:mt-2 sm:text-[28px] sm:tracking-[-1.2px]">
                      {tr(pillar.title, language)}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.45] text-[#38433d] sm:mt-3 sm:text-[16px]">
                      {tr(pillar.desc, language)}
                    </p>
                    <Link
                      to={media.ctaTo}
                      className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-[14px] bg-[#172922] px-4 text-[12px] font-bold text-white transition-colors hover:bg-[#235c45] sm:mt-6 sm:h-10 sm:rounded-[16px] sm:px-5 sm:text-[14px]"
                    >
                      <span>{tr(media.ctaLabel, language)}</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </div>

                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="relative overflow-hidden rounded-[18px] bg-[#f3f4ef] sm:rounded-[32px]">
                      <ResilientImage
                        src={media.image}
                        alt={tr(pillar.title, language)}
                        aspectClass="aspect-[4/3]"
                      />
                      <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold leading-none text-[#18241f] sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-2 sm:text-[12px]">
                        {tr(media.pill, language)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Featured Masonry Preview (Pinterest 2-up on Mobile!) */}
        <section className="border-t border-[#e4e7de] bg-white/90 py-8 backdrop-blur-[1px] sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
              <div>
                <h2 className="font-display text-[19px] font-bold leading-[1.2] tracking-[-0.4px] text-[#18241f] sm:text-[28px] sm:tracking-[-1.2px]">
                  {tr(UI_TEXT.featured.heading, language)}
                </h2>
                <p className="mt-1 max-w-2xl text-[13px] leading-[1.45] text-[#38433d] sm:mt-1.5 sm:text-[16px]">
                  {tr(UI_TEXT.featured.subheading, language)}
                </p>
              </div>
              <Link
                to="/catalog"
                className="inline-flex h-9 items-center gap-1.5 rounded-[14px] bg-[#f3f4ef] px-3.5 text-[12px] font-bold text-[#18241f] hover:bg-[#e4e7de] sm:h-10 sm:rounded-[16px] sm:px-4 sm:text-[14px] whitespace-nowrap"
              >
                <span>{tr(UI_TEXT.featured.viewAll, language)}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>

            <div className="mt-5 columns-2 gap-3 sm:mt-8 sm:columns-2 sm:gap-4 lg:columns-3">
              {publishedProducts.slice(0, 5).map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Dark Batik Forest Surface CTA Strip */}
        <section className="bg-batik-dark px-4 py-8 text-white sm:px-6 sm:py-12">
          <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-5 md:flex-row md:items-center md:gap-6">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#b5be91] sm:text-[12px]">
                SUKMA · {tr(UI_TEXT.tagline, language)}
              </p>
              <h2 className="mt-1 font-display text-[18px] font-bold leading-[1.25] tracking-[-0.4px] text-white sm:text-[28px] sm:tracking-[-1.2px]">
                {language === 'id'
                  ? 'Siap menghubungkan produk UMKM Mandiraja dengan buyer profesional?'
                  : 'Ready to source curated Mandiraja commodities or apply for export facilitation?'}
              </h2>
              <p className="mt-1.5 text-[13px] text-[#cfd7d1] sm:mt-2 sm:text-[15px]">
                {language === 'id'
                  ? 'Ajukan permintaan sampel B2B atau lakukan asesmen kesiapan ekspor langsung di portal.'
                  : 'Submit a B2B sample inquiry or run an export readiness self-check in minutes.'}
              </p>
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 shrink-0">
              <Link
                to="/umkm/apply"
                className="inline-flex h-10 items-center justify-center rounded-[14px] bg-[#235c45] px-4 text-[13px] font-bold text-white transition-colors hover:bg-[#194734] sm:h-11 sm:rounded-[16px] sm:px-5 sm:text-[14px] whitespace-nowrap"
              >
                {language === 'id' ? 'Ajukan Fasilitasi UMKM' : 'Apply MSME Facilitation'}
              </Link>
              <Link
                to="/catalog"
                className="inline-flex h-10 items-center justify-center rounded-[14px] bg-white px-4 text-[13px] font-bold text-[#18241f] transition-colors hover:bg-[#e4e7de] sm:h-11 sm:rounded-[16px] sm:px-5 sm:text-[14px] whitespace-nowrap"
              >
                Request Sample / RFQ
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
