import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORY_LABELS, tr } from '../data/translations';
import type { Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  variant?: 'masonry' | 'feature';
  index?: number;
}

const MASONRY_ASPECTS = [
  'aspect-[4/5]',
  'aspect-[4/4.3] sm:aspect-square',
  'aspect-[3/4]',
  'aspect-[4/4.6]',
  'aspect-[4/5]',
];

export function ProductCard({ product, variant = 'masonry', index = 0 }: ProductCardProps) {
  const { language } = useLanguage();
  const aspectClass =
    variant === 'feature'
      ? 'aspect-[4/5]'
      : MASONRY_ASPECTS[index % MASONRY_ASPECTS.length];

  return (
    <Link
      to={`/catalog/${product.slug}`}
      className="group mb-3.5 block break-inside-avoid focus-visible:outline-none sm:mb-4"
    >
      {/* Pin Card: 16px radius, #f3f4ef background, single clean corner pill */}
      <div className="relative overflow-hidden rounded-[14px] bg-[#f3f4ef] sm:rounded-[16px]">
        <ResilientImage
          src={product.imageUrl}
          alt={tr(product.name, language)}
          aspectClass={aspectClass}
          className="transition-transform duration-200 group-hover:scale-[1.02]"
        />

        <span className="absolute bottom-2 left-2 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold leading-none text-[#18241f] sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[12px]">
          Desa {product.village}
        </span>
      </div>

      {/* Quiet Pin Caption outside image frame — zero overlapping pills */}
      <div className="px-0.5 pt-2 pb-0.5 sm:px-1 sm:pt-2.5 sm:pb-1">
        <div className="flex flex-wrap items-center gap-1 text-[10.5px] font-medium text-[#56615b] sm:gap-1.5 sm:text-[12px]">
          <span className="truncate max-w-full">{tr(CATEGORY_LABELS[product.category], language)}</span>
          {product.legalities.length > 0 && (
            <>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden font-semibold text-[#235c45] sm:inline">
                {product.legalities.join(' · ')}
              </span>
            </>
          )}
        </div>
        <h3 className="mt-0.5 font-display text-[13px] font-semibold leading-[1.3] text-[#18241f] group-hover:text-[#235c45] group-hover:underline sm:mt-1 sm:text-[15px] sm:leading-[1.35]">
          {tr(product.name, language)}
        </h3>
        <p className="mt-0.5 text-[11px] font-medium text-[#56615b] tabular-nums sm:mt-1 sm:text-[13px]">
          MOQ: {tr(product.specs.moq, language)}
        </p>
      </div>
    </Link>
  );
}
