interface SukmaLogoProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export function SukmaLogo({ variant = 'compact', className = '' }: SukmaLogoProps) {
  if (variant === 'full') {
    return (
      <div
        className={`relative h-[66px] w-[156px] overflow-hidden rounded-[12px] bg-white sm:h-[78px] sm:w-[186px] ${className}`}
      >
        <img
          src="/assets/aistudio/sukma_79bee6f7.png"
          alt="Logo SUKMA — Sentra Usaha & Karya Mandiraja"
          className="h-full w-full scale-[1.18] object-cover object-center select-none"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative h-8 w-[84px] shrink-0 overflow-hidden rounded-[8px] bg-white sm:h-9 sm:w-[98px] ${className}`}
    >
      <img
        src="/assets/aistudio/sukma_79bee6f7.png"
        alt="SUKMA"
        className="h-full w-full scale-[1.28] object-cover object-[51%_43%] select-none"
      />
    </div>
  );
}
