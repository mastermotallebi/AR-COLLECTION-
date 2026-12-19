import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_ar_editorial_1797691418406.jpg';
import trenchImg from '../assets/images/product_ar_trench_1797691417910.jpg';
import blazerImg from '../assets/images/product_ar_blazer_1797691417695.jpg';
import shirtImg from '../assets/images/product_ar_shirt_1797691417609.jpg';
import trousersImg from '../assets/images/product_ar_trousers_1797691419899.jpg';
import hoodieImg from '../assets/images/product_ar_hoodie_1797691417606.jpg';
import toteBagSvg from '../assets/images/garment_leather_tote.svg';
import vestSvg from '../assets/images/garment_tailored_vest.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StylePillar {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن منتخب اِی‌آر ۱۱',
    title: 'استایل تو، امضای تو',
    subtitle:
      'پوشاک مدرن، مینیمال و متمایز با پالت رنگی طبیعی و برش‌های آزاد؛ ثبت سفارش از طریق دایرکت اینستاگرام و ارسال سراسری',
    ctaLabel: 'مشاهده ترنچ‌کت شاخص',
    targetProductId: 'ar-olive-trench',
    image: heroEditorialImg,
    gradientBg: 'from-[#1e2512] via-[#262e18] to-[#343f20]',
  },
  {
    id: 'slide-tailoring',
    eyebrow: 'لایه‌بندی مدرن و تمیز',
    title: 'کت بلیزر و شلوار بگ پلیسه',
    subtitle:
      'ترکیب خاکی ذغالی، زیتونی و شنی برای خلق استایلی شیک، راحت و کاملاً منطبق با هویت شخصی شما',
    ctaLabel: 'مشاهده کت و رویه',
    targetCategory: 'outerwear',
    image: blazerImg,
    gradientBg: 'from-[#222819] via-[#323827] to-[#1e2315]',
  },
  {
    id: 'slide-capsule',
    eyebrow: 'پایه‌های کمد کپسولی',
    title: 'لینن، پنبه سنگین و بافت ظریف',
    subtitle:
      'تیشرت‌های باکسی، هودی سه‌نخ و پیراهن‌های تنفسی بدون طرح‌های شلوغ برای استفاده چهارفصل',
    ctaLabel: 'کشف همه آیتم‌ها',
    targetCategory: 'tops',
    image: shirtImg,
    gradientBg: 'from-[#242b17] via-[#3c4627] to-[#242b17]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'لایه‌بندی شاخص',
    title: 'کت، ترنچ و جلیقه',
    subtitle: 'برش‌های ساختارمند و ماندگار',
    categoryId: 'outerwear',
    image: trenchImg,
    surfaceGradient: 'from-[#232b16] via-[#364221] to-[#485628]',
  },
  {
    id: 'quad-tops',
    tag: 'سبک و تنفسی',
    title: 'پیراهن لینن و تیشرت',
    subtitle: 'پایه هر استایل مینیمال',
    categoryId: 'tops',
    image: shirtImg,
    surfaceGradient: 'from-[#2c2a22] via-[#413d30] to-[#5a533f]',
  },
  {
    id: 'quad-trousers',
    tag: 'آزاد و خوش‌فرم',
    title: 'شلوارهای بگ پلیسه',
    subtitle: 'فاق بلند با ریزش طبیعی',
    categoryId: 'trousers',
    image: trousersImg,
    surfaceGradient: 'from-[#21261a] via-[#343c26] to-[#4d4a36]',
  },
  {
    id: 'quad-accessories',
    tag: 'جزئیات کامل‌کننده',
    title: 'کیف و اکسسوری مینیمال',
    subtitle: 'هماهنگ با پالت طبیعی',
    categoryId: 'accessories',
    image: toteBagSvg,
    surfaceGradient: 'from-[#26211b] via-[#3b3328] to-[#524634]',
  },
];

export const STYLE_PILLARS_ROW_1: StylePillar[] = [
  { id: 'sp-1', name: 'Minimal Cut', subtitle: 'برش‌های تمیز و بی‌زمان' },
  { id: 'sp-2', name: 'Earth Palette', subtitle: 'پالت زیتونی، شنی و استخوانی' },
  { id: 'sp-3', name: 'Capsule Edit', subtitle: 'ست‌های هماهنگ و کاربردی' },
  { id: 'sp-4', name: 'Natural Linen', subtitle: 'بافت سبک و تنفسی' },
  { id: 'sp-5', name: 'Relaxed Fit', subtitle: 'راحتی همراه با ایستایی دقیق' },
  { id: 'sp-6', name: 'Signature Style', subtitle: 'استایل تو، امضای تو' },
];

export const STYLE_PILLARS_ROW_2: StylePillar[] = [
  { id: 'sp-7', name: 'Modern Layering', subtitle: 'ترکیب هوشمندانه رویه‌ها' },
  { id: 'sp-8', name: 'Boxy Silhouette', subtitle: 'فرم‌های مدرن خیابانی' },
  { id: 'sp-9', name: 'Tailored Pleat', subtitle: 'دقت خیاطی در شلوار بگ' },
  { id: 'sp-10', name: 'Heavy Cotton', subtitle: 'پنبه سنگین با دوام بالا' },
  { id: 'sp-11', name: 'Monochrome Mood', subtitle: 'سادگی عمیق در رنگ‌ها' },
  { id: 'sp-12', name: 'AR Eleven', subtitle: 'ارسال سریع به سراسر کشور' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-layers',
    title: 'رویه‌ها و جلیقه‌های ساختارمند',
    subtitle: 'از ترنچ‌کت زیتونی تا جلیقه مینیمال یقه هفت',
    categoryId: 'outerwear',
    image: vestSvg,
  },
  {
    id: 'spot-knit',
    title: 'هودی‌های سنگین و بافت ظریف',
    subtitle: 'گرمای متعادل با فرم آزاد و رنگ‌های مات',
    categoryId: 'knitwear',
    image: hoodieImg,
  },
];
