import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 ring-1 ${
            isLightText ? 'ring-[#c9b382]/45' : 'ring-[var(--brand-border)]'
          } ${compact ? 'w-9 h-9' : 'w-11 h-11'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={`لوگو ${BRAND.persianName}`}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-full shrink-0 font-serif font-bold ${
            compact ? 'w-9 h-9 text-xs' : 'w-11 h-11 text-sm'
          } bg-[#485628] text-[#c9b382]`}
          aria-hidden="true"
        >
          AR
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[13px]' : 'text-base'
          } ${isLightText ? 'text-[#f6f5f0]' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[#c9b382]' : 'text-[var(--brand-secondary)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
