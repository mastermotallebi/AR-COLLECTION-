import type { CategoryId } from './categories';

import trenchImg from '../assets/images/product_ar_trench_1797691417910.jpg';
import blazerImg from '../assets/images/product_ar_blazer_1797691417695.jpg';
import shirtImg from '../assets/images/product_ar_shirt_1797691417609.jpg';
import trousersImg from '../assets/images/product_ar_trousers_1797691419899.jpg';
import hoodieImg from '../assets/images/product_ar_hoodie_1797691417606.jpg';
import knitSvg from '../assets/images/garment_knit_sweater.svg';
import toteBagSvg from '../assets/images/garment_leather_tote.svg';
import vestSvg from '../assets/images/garment_tailored_vest.svg';

export type StoryIconKey =
  | 'trench'
  | 'blazer'
  | 'shirt'
  | 'trousers'
  | 'hoodie'
  | 'knit'
  | 'vest'
  | 'bag';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-trench',
    title: 'ترنچ زیتونی',
    icon: 'trench',
    coverImage: trenchImg,
    badge: 'شاخص',
    slides: [
      {
        id: 'st-1-1',
        headline: 'ترنچ‌کت دو‌ردیف با رنگ امضای برند',
        caption: 'فرم اورسایز ساختارمند با گاباردین کتان؛ همراهی ایده‌آل برای استایل پاییزی و بهاری.',
        accentLabel: 'آیتم شاخص',
        targetProductId: 'ar-olive-trench',
        gradientClass: 'from-[#1f2613] via-[#343f20] to-[#1a2010]',
      },
      {
        id: 'st-1-2',
        headline: 'سفارش آسان از دایرکت اینستاگرام',
        caption: 'پیش از ثبت نهایی، می‌توانید سایز و رنگ مورد نظر خود را در صفحه کالا بررسی کنید.',
        accentLabel: 'ارسال سراسری',
        targetProductId: 'ar-olive-trench',
        gradientClass: 'from-[#283118] via-[#485628] to-[#1f2613]',
      },
    ],
  },
  {
    id: 'story-blazer',
    title: 'بلیزر دو‌ردیف',
    icon: 'blazer',
    coverImage: blazerImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'برش آزاد و دکمه‌های شاخی کلاسیک',
        caption: 'بلیزر خاکی ذغالی که با شلوار بگ پلیسه یا جین راسته به‌سادگی ست می‌شود.',
        accentLabel: 'کت و رویه',
        targetProductId: 'ar-double-blazer',
        gradientClass: 'from-[#26231d] via-[#403a30] to-[#1c1a15]',
      },
    ],
  },
  {
    id: 'story-shirt',
    title: 'پیراهن لینن',
    icon: 'shirt',
    coverImage: shirtImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'سبکی و تنفس در رنگ استخوانی',
        caption: 'بافت طبیعی لینن و پنبه برای لایه‌بندی مینیمال در تمام فصل‌ها.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'ar-linen-shirt',
        gradientClass: 'from-[#2b2a22] via-[#4b4737] to-[#212018]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار بگ',
    icon: 'trousers',
    coverImage: trousersImg,
    slides: [
      {
        id: 'st-4-1',
        headline: 'شلوار دو‌پلیسه فاق بلند شنی',
        caption: 'ریزش پارچه خوش‌فرم با تعادل بین راحتی روزمره و ظرافت کلاسیک.',
        accentLabel: 'شلوار',
        targetProductId: 'ar-pleated-trousers',
        gradientClass: 'from-[#2a251b] via-[#514633] to-[#211c14]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی سنگین',
    icon: 'hoodie',
    coverImage: hoodieImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-5-1',
        headline: 'دورس سه‌نخ بدون چاپ با فرم باکسی',
        caption: 'رنگ زیتونی دودی، کلاه ایستاده و دوخت تمیز برای استایل خیابانی مینیمال.',
        accentLabel: 'بافت و هودی',
        targetProductId: 'ar-boxy-hoodie',
        gradientClass: 'from-[#20241b] via-[#3d4436] to-[#1a1d16]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت ظریف',
    icon: 'knit',
    coverImage: knitSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'پلیور بژ گندمی مناسب لایه‌بندی',
        caption: 'گزینه‌ای نرم و سبک برای پوشیدن زیر ترنچ‌کت و بلیزر.',
        accentLabel: 'هودی و بافت',
        targetProductId: 'ar-merino-knit',
        gradientClass: 'from-[#2d291f] via-[#564d3b] to-[#211e16]',
      },
    ],
  },
  {
    id: 'story-vest',
    title: 'جلیقه مینیمال',
    icon: 'vest',
    coverImage: vestSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'جلیقه یقه هفت با رنگ زیتونی برند',
        caption: 'تکمیل‌کننده هوشمندانه برای استایل‌های ساده و چشم‌نواز.',
        accentLabel: 'کت و رویه',
        targetProductId: 'ar-tailored-gilet',
        gradientClass: 'from-[#1f2612] via-[#485628] to-[#1b220f]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف توت',
    icon: 'bag',
    coverImage: toteBagSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف توت ساختارمند قهوه‌ای اسپرسو',
        caption: 'طراحی هندسی جادار با یراق‌آلات برنجی مات برای استفاده روزانه.',
        accentLabel: 'اکسسوری',
        targetProductId: 'ar-structured-tote',
        gradientClass: 'from-[#261f18] via-[#44382c] to-[#1c1712]',
      },
    ],
  },
];
