import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PublicFooter } from '../components/PublicFooter';
import { PublicHeader } from '../components/PublicHeader';
import { useLanguage } from '../context/LanguageContext';
import { usePortalData } from '../context/PortalDataContext';
import { CATEGORY_LABELS, UI_TEXT, VILLAGES, tr } from '../data/translations';
import type { LegalityBadge, MandirajaVillage, ProductCategoryKey } from '../types';

const LEGALITY_OPTIONS: LegalityBadge[] = ['NIB', 'Halal', 'P-IRT', 'SVLK'];
const CATEGORY_KEYS: ProductCategoryKey[] = ['bamboo', 'food', 'sugar_spice', 'wood'];

export function CatalogPage() {
  const { language } = useLanguage();
  const { products } = usePortalData();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedVillage, setSelectedVillage] = useState<'all' | MandirajaVillage>(() => {
    const v = searchParams.get('village') as MandirajaVillage | null;
    return v && VILLAGES.includes(v) ? v : 'all';
  });
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategoryKey>(() => {
    const c = searchParams.get('cat') as ProductCategoryKey | null;
    return c && CATEGORY_KEYS.includes(c) ? c : 'all';
  });
  const [selectedLegality, setSelectedLegality] = useState<'all' | LegalityBadge>('all');

  useEffect(() => {
    const q = searchParams.get('q');
    const c = searchParams.get('cat') as ProductCategoryKey | null;
    const v = searchParams.get('village') as MandirajaVillage | null;
    if (q !== null) setSearchQuery(q);
    if (c && CATEGORY_KEYS.includes(c)) setSelectedCategory(c);
    if (v && VILLAGES.includes(v)) setSelectedVillage(v);
  }, [searchParams]);

  const publishedProducts = useMemo(
    () => products.filter((p) => p.isPublishedGlobal),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return publishedProducts.filter((product) => {
      if (selectedVillage !== 'all' && product.village !== selectedVillage) return false;
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      if (selectedLegality !== 'all' && !product.legalities.includes(selectedLegality)) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name.id,
          product.name.en,
          product.shortDesc.id,
          product.shortDesc.en,
          product.umkmName,
          product.village,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [publishedProducts, searchQuery, selectedVillage, selectedCategory, selectedLegality]);

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedVillage !== 'all' ||
    selectedCategory !== 'all' ||
    selectedLegality !== 'all';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedVillage('all');
    setSelectedCategory('all');
    setSelectedLegality('all');
    setSearchParams({});
  };

  return (
    <div className="flex min-h-screen flex-col bg-batik">
      <PublicHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-[1280px] px-4 pt-5 pb-12 sm:px-6 sm:pt-8 sm:pb-16">
          <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-end sm:gap-2">
            <div>
              <h1 className="font-display text-[20px] font-bold leading-[1.2] tracking-[-0.5px] text-[#18241f] sm:text-[34px] sm:tracking-[-1.2px]">
                {tr(UI_TEXT.catalog.title, language)}
              </h1>
              <p className="mt-1 max-w-2xl text-[13px] leading-[1.45] text-[#38433d] sm:text-[15px]">
                {tr(UI_TEXT.catalog.subtitle, language)}
              </p>
            </div>
            <p className="text-[12px] font-bold text-[#235c45] tabular-nums whitespace-nowrap sm:text-[14px]">
              {filteredProducts.length} {tr(UI_TEXT.catalog.showingCount, language)}
            </p>
          </div>

          {/* Mobile-tidy Filter Strip: Single horizontal scrollable rails for chips */}
          <div className="mt-4 space-y-2.5 rounded-[18px] border border-[#d8dcd3] bg-white/95 p-3.5 shadow-[0_6px_20px_rgba(23,41,34,0.03)] sm:mt-6 sm:space-y-3 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[180px] sm:max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#56615b] sm:left-4" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={tr(UI_TEXT.catalog.searchPlaceholder, language)}
                  className="h-10 w-full rounded-full bg-[#f3f4ef] pr-4 pl-10 text-[13px] text-[#18241f] placeholder:text-[#7a847c] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#235c45] sm:h-11 sm:pl-11 sm:text-[14px]"
                />
              </div>

              <select
                aria-label={tr(UI_TEXT.catalog.filterVillage, language)}
                value={selectedVillage}
                onChange={(e) =>
                  setSelectedVillage(e.target.value as 'all' | MandirajaVillage)
                }
                className="h-10 rounded-full bg-[#f3f4ef] px-3.5 text-[12px] font-bold text-[#18241f] focus:outline-none focus:ring-2 focus:ring-[#235c45] sm:h-11 sm:px-4 sm:text-[13px]"
              >
                <option value="all">{tr(UI_TEXT.catalog.allVillages, language)}</option>
                {VILLAGES.map((village) => (
                  <option key={village} value={village}>
                    Desa {village}
                  </option>
                ))}
              </select>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#e4e7de] px-3.5 text-[12px] font-bold text-[#18241f] hover:bg-[#ced4c6] sm:h-10 sm:px-4 sm:text-[13px] whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{tr(UI_TEXT.catalog.resetFilters, language)}</span>
                </button>
              )}
            </div>

            {/* Category Chip Rail */}
            <div className="no-scrollbar -mx-3.5 flex items-center gap-1.5 overflow-x-auto px-3.5 sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-4 sm:py-2 sm:text-[14px] ${
                  selectedCategory === 'all'
                    ? 'bg-[#235c45] text-white'
                    : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                }`}
              >
                {tr(UI_TEXT.catalog.allCategories, language)}
              </button>
              {CATEGORY_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedCategory(key)}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-4 sm:py-2 sm:text-[14px] ${
                    selectedCategory === key
                      ? 'bg-[#235c45] text-white'
                      : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                  }`}
                >
                  {tr(CATEGORY_LABELS[key], language)}
                </button>
              ))}
            </div>

            {/* Legality Chip Rail */}
            <div className="no-scrollbar -mx-3.5 flex items-center gap-1.5 overflow-x-auto px-3.5 sm:mx-0 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0">
              <span className="text-[11px] font-bold text-[#56615b] shrink-0 sm:text-[12px]">
                {tr(UI_TEXT.catalog.filterLegality, language)}:
              </span>

              <button
                type="button"
                onClick={() => setSelectedLegality('all')}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-3.5 sm:py-1.5 sm:text-[12px] ${
                  selectedLegality === 'all'
                    ? 'bg-[#172922] text-white'
                    : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                }`}
              >
                {tr(UI_TEXT.catalog.allLegalities, language)}
              </button>
              {LEGALITY_OPTIONS.map((badge) => (
                <button
                  key={badge}
                  type="button"
                  onClick={() => setSelectedLegality(badge)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 sm:px-3.5 sm:py-1.5 sm:text-[12px] ${
                    selectedLegality === badge
                      ? 'bg-[#172922] text-white'
                      : 'bg-[#f3f4ef] text-[#18241f] hover:bg-[#e4e7de]'
                  }`}
                >
                  {badge}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid / Masonry (Pinterest 2-column on mobile!) */}
          {filteredProducts.length > 0 ? (
            <div className="mt-5 columns-2 gap-3 sm:mt-6 sm:columns-2 sm:gap-4 lg:columns-3 xl:columns-4">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[20px] border border-[#d8dcd3] bg-white/95 px-4 py-10 text-center sm:rounded-[32px] sm:py-16">
              <p className="font-display text-[17px] font-semibold text-[#18241f] sm:text-[22px]">
                {tr(UI_TEXT.catalog.emptyTitle, language)}
              </p>
              <p className="mx-auto mt-1.5 max-w-md text-[13px] text-[#38433d] sm:mt-2 sm:text-[15px]">
                {tr(UI_TEXT.catalog.emptyDesc, language)}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-[14px] bg-[#235c45] px-5 text-[13px] font-bold text-white hover:bg-[#194734] sm:rounded-[16px] sm:text-[14px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{tr(UI_TEXT.catalog.resetFilters, language)}</span>
              </button>
            </div>
          )}
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
