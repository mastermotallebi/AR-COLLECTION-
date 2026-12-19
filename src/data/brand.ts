export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentGold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  sloganEn: string;
  orderMethod: string;
  shippingScope: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'ar_collection_11',
  persianName: 'اِی‌آر کالکشن ۱۱',
  latinName: 'AR COLLECTION¹¹',
  domainTitle: 'پوشاک خاص، مدرن و مینیمال',
  slogan: 'استایل تو، امضای تو',
  sloganEn: 'Your style, your signature',
  orderMethod: 'ثبت سفارش از طریق دایرکت اینستاگرام',
  shippingScope: 'ارسال به سراسر کشور',
  description:
    'اِی‌آر کالکشن ۱۱ فروشگاه آنلاین پوشاک با تمرکز بر لباس‌های خاص، مدرن و مینیمال است؛ مجموعه‌ای طراحی‌شده برای نوجوانان، جوانان و علاقه‌مندان به مد که می‌خواهند هویت و سلیقه شخصی خود را با استایل متمایز بیان کنند.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، سایزها و موجودی نمایش داده‌شده نمونه هستند. ثبت سفارش نهایی از طریق دایرکت اینستاگرام انجام می‌شود.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/867783280_17870219385658580_251055679446370717_n_6c633fa8.jpg`,
  palette: {
    primary: '#485628',
    primaryHover: '#38441e',
    primarySoft: 'rgba(72, 86, 40, 0.11)',
    secondary: '#8e7645',
    accentGold: '#c9b382',
    background: '#f6f5f0',
    surface: '#ffffff',
    surfaceAlt: '#eeece3',
    text: '#1d2116',
    muted: '#5f6454',
    border: '#dedbd0',
    dark: '#262e18',
    darkElevated: '#323c20',
  },
  searchKeywords: [
    'ترنچ‌کت زیتونی',
    'کت بلیزر',
    'پیراهن لینن',
    'شلوار بگ پلیسه',
    'هودی باکسی',
    'جلیقه مینیمال',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
