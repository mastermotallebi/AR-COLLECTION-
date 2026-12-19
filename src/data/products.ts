import type { CategoryId } from './categories';

import trenchImg from '../assets/images/product_ar_trench_1797691417910.jpg';
import blazerImg from '../assets/images/product_ar_blazer_1797691417695.jpg';
import shirtImg from '../assets/images/product_ar_shirt_1797691417609.jpg';
import trousersImg from '../assets/images/product_ar_trousers_1797691419899.jpg';
import hoodieImg from '../assets/images/product_ar_hoodie_1797691417606.jpg';
import knitSvg from '../assets/images/garment_knit_sweater.svg';
import twillJacketSvg from '../assets/images/garment_twill_jacket.svg';
import toteBagSvg from '../assets/images/garment_leather_tote.svg';
import vestSvg from '../assets/images/garment_tailored_vest.svg';
import teeSvg from '../assets/images/garment_boxy_tee.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ar-olive-trench',
    title: 'ترنچ‌کت اورسایز دو‌ردیف اِی‌آر کالکشن رنگ زیتونی',
    englishModel: 'AR Signature Trench',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'outerwear',
    categoryLabel: 'کت و رویه',
    image: trenchImg,
    gallery: [trenchImg, vestSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'آیتم شاخص',
    bestSellerRank: 1,
    shortDescription:
      'ترنچ‌کت ساختارمند از پارچه گاباردین کتان با کمربند قابل تنظیم، یقه برگردان و برش آزاد مینیمال.',
    fullDescription:
      'این مدل نمونه به‌عنوان یکی از قطعات کلیدی استایل لایه‌لایه در مجموعه اِی‌آر کالکشن ۱۱ طراحی شده است. ایستایی دقیق سرشانه، رنگ زیتونی اصیل و دکمه‌های کلاسیک، ترکیبی مدرن و ماندگار برای روزهای خنک پاییز و بهار می‌سازد.',
    variants: [
      {
        id: 'trench-olive-m',
        label: 'زیتونی عمیق · سایز M',
        colorName: 'زیتونی عمیق',
        colorHex: '#485628',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M (مناسب ۳۸ تا ۴۲)',
        price: 4850000,
        originalPrice: 5400000,
        stock: 6,
        image: trenchImg,
      },
      {
        id: 'trench-olive-l',
        label: 'زیتونی عمیق · سایز L',
        colorName: 'زیتونی عمیق',
        colorHex: '#485628',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L (مناسب ۴۲ تا ۴۶)',
        price: 4850000,
        originalPrice: 5400000,
        stock: 4,
        image: trenchImg,
      },
      {
        id: 'trench-espresso-m',
        label: 'قهوه‌ای خاکستری · سایز M',
        colorName: 'قهوه‌ای خاکستری',
        colorHex: '#5a5046',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M (مناسب ۳۸ تا ۴۲)',
        price: 4950000,
        stock: 0,
        image: trenchImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین کتان متراکم با آستر سبک تنفسی' },
      { label: 'فرم و برش', value: 'اورسایز ساختارمند · دو‌ردیف دکمه همراه کمربند' },
      { label: 'قد کار', value: 'حدود ۱۱۵ سانتی‌متر (زیر زانو)' },
      { label: 'فصل مناسب', value: 'پاییز، اواخر زمستان و بهار' },
      { label: 'نحوه نگهداری', value: 'خشک‌شویی ملایم یا شست‌وشوی سرد پشت‌ورو' },
      { label: 'ثبت سفارش', value: 'از طریق دایرکت اینستاگرام · ارسال سراسری' },
    ],
    faqs: [
      {
        question: 'راهنمای انتخاب سایز برای فرم اورسایز چیست؟',
        answer: 'برای استایل آزادتر مشابه عکس، سایز معمول خود را انتخاب کنید؛ اگر ایستایی جذب‌تر می‌پسندید، یک سایز کوچک‌تر مناسب‌تر است (اطلاعات نمونه).',
      },
      {
        question: 'نحوه ثبت سفارش و ارسال چگونه است؟',
        answer: 'در نسخه اصلی فروشگاه، ثبت سفارش نهایی و هماهنگی سایز دقیق از طریق دایرکت اینستاگرام انجام شده و بسته به سراسر کشور ارسال می‌شود.',
      },
    ],
  },
  {
    id: 'ar-double-blazer',
    title: 'کت بلیزر دو‌ردیف پشمی مدرن رنگ خاکی ذغالی',
    englishModel: 'AR Tailored Blazer',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'outerwear',
    categoryLabel: 'کت و رویه',
    image: blazerImg,
    gallery: [blazerImg, trousersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'بلیزر دو‌ردیف با برش ریلکس، دکمه‌های شاخی کلاسیک و دوخت تمیز مناسب استایل رسمی و کژوال.',
    fullDescription:
      'کت بلیزر خاکی ذغالی به‌سادگی روی پیراهن لینن، تیشرت سفید یا بافت یقه گرد ست می‌شود. این مدل نمونه برای نمایش انتخاب رنگ و سایز پوشاک در فروشگاه اِی‌آر کالکشن ۱۱ قرار گرفته است.',
    variants: [
      {
        id: 'blazer-taupe-s',
        label: 'خاکی ذغالی · سایز S',
        colorName: 'خاکی ذغالی',
        colorHex: '#6c6258',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'S (سرشانه ۴۴)',
        price: 3980000,
        originalPrice: 4450000,
        stock: 5,
        image: blazerImg,
      },
      {
        id: 'blazer-taupe-m',
        label: 'خاکی ذغالی · سایز M',
        colorName: 'خاکی ذغالی',
        colorHex: '#6c6258',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M (سرشانه ۴۶)',
        price: 3980000,
        originalPrice: 4450000,
        stock: 7,
        image: blazerImg,
      },
      {
        id: 'blazer-olive-l',
        label: 'زیتونی تیره · سایز L',
        colorName: 'زیتونی تیره',
        colorHex: '#353e22',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L (سرشانه ۴۸)',
        price: 4120000,
        stock: 3,
        image: blazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فوتر ظریف ترکیبی (پشم و الیاف مقاوم)' },
      { label: 'فرم و برش', value: 'ریلکس فیت · یقه آرشال پهن' },
      { label: 'جزئیات', value: 'دکمه‌های طرح شاخ، دو جیب کاربردی و آستر کامل' },
      { label: 'نحوه نگهداری', value: 'خشک‌شویی تخصصی برای حفظ ایستایی سرشانه' },
    ],
    faqs: [
      {
        question: 'آیا امکان ست‌کردن این کت با شلوار پلیسه وجود دارد؟',
        answer: 'بله، این بلیزر به‌طور ویژه با شلوار بگ پلیسه رنگ شنی یا خاکی هماهنگی رنگی بالایی دارد.',
      },
    ],
  },
  {
    id: 'ar-linen-shirt',
    title: 'پیراهن باکسی لینن-پنبه اورسایز رنگ استخوانی',
    englishModel: 'AR Airy Linen Shirt',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'tops',
    categoryLabel: 'پیراهن و تاپ',
    image: shirtImg,
    gallery: [shirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پیراهن سبک با بافت طبیعی لینن و پنبه، جیب سینه مینیمال و دکمه‌های صدفی مات.',
    fullDescription:
      'یکی از پایه‌ترین و پرکاربردترین آیتم‌های کمد کپسولی. بافت تنفسی پارچه در کنار سرشانه افتاده، امکان استفاده تکی یا به‌صورت رویه روی تیشرت را فراهم می‌کند.',
    variants: [
      {
        id: 'shirt-ivory-s',
        label: 'استخوانی · سایز S',
        colorName: 'استخوانی',
        colorHex: '#ede7d9',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'S / M (آزاد)',
        price: 1690000,
        originalPrice: 1950000,
        stock: 12,
        image: shirtImg,
      },
      {
        id: 'shirt-ivory-l',
        label: 'استخوانی · سایز L',
        colorName: 'استخوانی',
        colorHex: '#ede7d9',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L / XL (اورسایز)',
        price: 1690000,
        stock: 9,
        image: shirtImg,
      },
      {
        id: 'shirt-sage-m',
        label: 'سبز مریم‌گلی · سایز M',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#8d967d',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M / L (آزاد)',
        price: 1750000,
        stock: 6,
        image: shirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ترکیب لینن طبیعی و پنبه شسته‌شده' },
      { label: 'فرم و برش', value: 'باکسی اورسایز · آستین با سرآستین پهن' },
      { label: 'فصل مناسب', value: 'بهار، تابستان و استایل لایه‌ای پاییز' },
      { label: 'شست‌وشو', value: 'آب سرد ۳۰ درجه · اتوکشی با بخار ملایم' },
    ],
    faqs: [
      {
        question: 'آیا پارچه بدن‌نما است؟',
        answer: 'خیر، گرماژ سنگین‌تر لینن-پنبه در این مدل نمونه پوشش کافی در رنگ استخوانی ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'ar-pleated-trousers',
    title: 'شلوار بگ دو‌پلیسه فاق بلند رنگ شنی',
    englishModel: 'AR Wide Pleat Trouser',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'trousers',
    categoryLabel: 'شلوار',
    image: trousersImg,
    gallery: [trousersImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار پارچه‌ای دمپا آزاد با دو پیلی عمیق جلو، اتوخط منظم و ریزش پارچه خوش‌فرم.',
    fullDescription:
      'شلوار بگ پلیسه با تعادل بین راحتی روزمره و ساختار کلاسیک خیاطی، خط قد را کشیده‌تر نشان می‌دهد و همراهی مطمئن برای پیراهن لینن، هودی یا کت بلیزر است.',
    variants: [
      {
        id: 'trouser-sand-38',
        label: 'شنی گرم · سایز ۳۸',
        colorName: 'شنی گرم',
        colorHex: '#b9a382',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: '38 (کمر ۷۴)',
        price: 2150000,
        originalPrice: 2490000,
        stock: 8,
        image: trousersImg,
      },
      {
        id: 'trouser-sand-40',
        label: 'شنی گرم · سایز ۴۰',
        colorName: 'شنی گرم',
        colorHex: '#b9a382',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: '40 (کمر ۷۸)',
        price: 2150000,
        originalPrice: 2490000,
        stock: 10,
        image: trousersImg,
      },
      {
        id: 'trouser-charcoal-42',
        label: 'ذغالی مات · سایز ۴۲',
        colorName: 'ذغالی مات',
        colorHex: '#333630',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: '42 (کمر ۸۲)',
        price: 2200000,
        stock: 5,
        image: trousersImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'توییل ریزش‌دار با چروک‌پذیری کم' },
      { label: 'فرم و برش', value: 'فاق بلند · دو‌پلیسه جلو · دمپا گشاد' },
      { label: 'جزئیات', value: 'بند کمربنددار، دو جیب مورب کنار و قزن مخفی' },
      { label: 'فصل مناسب', value: 'چهارفصل' },
    ],
    faqs: [
      {
        question: 'آیا دمپای شلوار قابلیت کوتاهی دارد؟',
        answer: 'بله، طراحی خط دمپا به‌گونه‌ای است که توسط خیاط به‌سادگی متناسب با قد شما تنظیم می‌شود.',
      },
    ],
  },
  {
    id: 'ar-boxy-hoodie',
    title: 'هودی باکسی سنگین پنبه‌ای رنگ زیتونی دودی',
    englishModel: 'AR Heavyweight Hoodie',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'knitwear',
    categoryLabel: 'هودی و بافت',
    image: hoodieImg,
    gallery: [hoodieImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'هودی دورس سه‌نخ بدون چاپ با کلاه دولایه ایستاده، سرشانه افتاده و دوخت دوبل.',
    fullDescription:
      'یک انتخاب مدرن و ساده برای استریت‌استایل مینیمال؛ تمرکز کامل روی کیفیت بافت پنبه، فرم هندسی آستین و ماندگاری کشباف سرآستین است.',
    variants: [
      {
        id: 'hoodie-slate-m',
        label: 'زیتونی دودی · سایز M',
        colorName: 'زیتونی دودی',
        colorHex: '#575c50',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M (باکسی آزاد)',
        price: 2390000,
        originalPrice: 2780000,
        stock: 11,
        image: hoodieImg,
      },
      {
        id: 'hoodie-slate-l',
        label: 'زیتونی دودی · سایز L',
        colorName: 'زیتونی دودی',
        colorHex: '#575c50',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L (باکسی آزاد)',
        price: 2390000,
        stock: 7,
        image: hoodieImg,
      },
      {
        id: 'hoodie-moss-xl',
        label: 'سبز خزه‌ای · سایز XL',
        colorName: 'سبز خزه‌ای',
        colorHex: '#3c4824',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'XL (اورسایز)',
        price: 2450000,
        stock: 4,
        image: hoodieImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه سنگین ۴۲۰ گرم' },
      { label: 'فرم و برش', value: 'یونیسکس · باکسی · سرشانه افتاده' },
      { label: 'جزئیات', value: 'کلاه دولایه بدون آبرفت، جیب کانگورویی و بند هم‌رنگ' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشوی ملایم پشت‌ورو با آب ۳۰ درجه' },
    ],
    faqs: [
      {
        question: 'آیا این هودی مناسب استفاده خانم‌ها و آقایان است؟',
        answer: 'بله، الگوی باکسی یقه و سرشانه به‌صورت یونیسکس طراحی شده و روی فرم‌های مختلف به‌خوبی می‌نشیند.',
      },
    ],
  },
  {
    id: 'ar-merino-knit',
    title: 'پلیور بافت ظریف یقه گرد رنگ بژ گندمی',
    englishModel: 'AR Merino Crewneck',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'knitwear',
    categoryLabel: 'هودی و بافت',
    image: knitSvg,
    gallery: [knitSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'بافت نرم با یقه، مچ و کمر کشباف ریز، مناسب لایه‌بندی زیر ترنچ‌کت و بلیزر.',
    fullDescription:
      'طراحی ساده و بدون زرق‌وبرق این پلیور باعث می‌شود هم روی پیراهن یقه دار و هم زیر کت‌های پاییزی به‌عنوان لایه میانی گرم و خوش‌فرم استفاده شود.',
    variants: [
      {
        id: 'knit-oat-m',
        label: 'بژ گندمی · سایز M',
        colorName: 'بژ گندمی',
        colorHex: '#b8a98c',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M (معمول)',
        price: 1920000,
        originalPrice: 2200000,
        stock: 9,
        image: knitSvg,
      },
      {
        id: 'knit-olive-l',
        label: 'زیتونی ملایم · سایز L',
        colorName: 'زیتونی ملایم',
        colorHex: '#636d45',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L (آزاد)',
        price: 1980000,
        stock: 5,
        image: knitSvg,
      },
    ],
    specs: [
      { label: 'بافت (نمونه)', value: 'اکریلیک و الیاف لطیف شبه‌مرینو ضدپرزدهی' },
      { label: 'فرم و برش', value: 'آزاد متعادل · یقه گرد کلاسیک' },
      { label: 'نحوه نگهداری', value: 'خشک‌کردن افقی روی حوله برای حفظ فرم بافت' },
    ],
    faqs: [],
  },
  {
    id: 'ar-twill-jacket',
    title: 'ژاکت اورشرت کتان سنگین رنگ ذغالی زیتونی',
    englishModel: 'AR Raw Twill Jacket',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'outerwear',
    categoryLabel: 'کت و رویه',
    image: twillJacketSvg,
    gallery: [twillJacketSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'اورشرت ساختارمند با دو جیب سینه دردار و دکمه‌های متضاد رنگ شامپاینی.',
    fullDescription:
      'ترکیب کاربردی بین پیراهن و ژاکت که با خط‌دوخت‌های تمیز و رنگ عمیق زیتونی‌ذغالی، هویتی متمایز به استایل روزمره می‌بخشد.',
    variants: [
      {
        id: 'twill-charcoal-m',
        label: 'ذغالی زیتونی · سایز M',
        colorName: 'ذغالی زیتونی',
        colorHex: '#3b4237',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M / L',
        price: 2790000,
        originalPrice: 3150000,
        stock: 8,
        image: twillJacketSvg,
      },
      {
        id: 'twill-sand-l',
        label: 'کرم سنگی · سایز L',
        colorName: 'کرم سنگی',
        colorHex: '#cfc6b5',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L / XL',
        price: 2790000,
        stock: 6,
        image: twillJacketSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان توییل ضخیم شسته‌شده' },
      { label: 'فرم و برش', value: 'راسته و ساختارمند · یقه کلاسیک' },
      { label: 'جزئیات', value: 'دو جیب پاکتی روی سینه و دکمه‌های فلزی مات' },
    ],
    faqs: [],
  },
  {
    id: 'ar-structured-tote',
    title: 'کیف توت مینیمال ساختارمند چرم مصنوعی مات',
    englishModel: 'AR Structured Tote',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری',
    image: toteBagSvg,
    gallery: [toteBagSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کیف دوشی جادار با یراق‌آلات برنجی مات و دوخت ظریف مناسب استفاده روزانه و دانشگاه.',
    fullDescription:
      'طراحی ساده با خطوط هندسی تمیز، بدون لوگوهای شلوغ؛ گزینه‌ای متناسب برای حمل لپ‌تاپ، دفترچه و وسایل روزمره در کنار استایل‌های مینیمال.',
    variants: [
      {
        id: 'tote-espresso-std',
        label: 'قهوه‌ای اسپرسو مات',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3a3127',
        optionGroupLabel: 'ابعاد',
        optionValue: '38 × 32 × 12 سانتی‌متر',
        price: 1580000,
        stock: 10,
        image: toteBagSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'چرم مصنوعی مات مقاوم در برابر خط‌وخش' },
      { label: 'ابعاد حدودی', value: 'عرض ۳۸ · ارتفاع ۳۲ · عمق ۱۲ سانتی‌متر' },
      { label: 'یراق‌آلات', value: 'رنگ برنجی مات هماهنگ با پالت برند' },
    ],
    faqs: [],
  },
  {
    id: 'ar-tailored-gilet',
    title: 'جلیقه مینیمال یقه هفت رنگ زیتونی برند',
    englishModel: 'AR Tailored Gilet',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'outerwear',
    categoryLabel: 'کت و رویه',
    image: vestSvg,
    gallery: [vestSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'جلیقه خوش‌برش با یقه هفت باز، سه دکمه طلایی مات و جیب‌های فیلتو ظریف.',
    fullDescription:
      'آیتمی خاص برای خلق ترکیب‌های جسورانه و مینیمال؛ چه روی پیراهن سفید لینن و چه به‌تنهایی در کنار شلوار بگ پلیسه.',
    variants: [
      {
        id: 'vest-olive-std',
        label: 'زیتونی امضای برند · فری‌سایز ۳۶ تا ۴۲',
        colorName: 'زیتونی امضا',
        colorHex: '#485628',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'Free (36–42)',
        price: 1850000,
        originalPrice: 2150000,
        stock: 7,
        image: vestSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ مازراتی یا فاستونی سبک آستردار' },
      { label: 'فرم و برش', value: 'اندامی آزاد · یقه هفت · چاک کوتاه پشت' },
      { label: 'جزئیات', value: 'سه دکمه رنگ طلایی مات و دو جیب نما' },
    ],
    faqs: [],
  },
  {
    id: 'ar-boxy-tee',
    title: 'تیشرت سنگین باکسی پنبه خالص رنگ کرم روشن',
    englishModel: 'AR Heavy Boxy Tee',
    brandName: 'AR COLLECTION¹¹',
    categoryId: 'tops',
    categoryLabel: 'پیراهن و تاپ',
    image: teeSvg,
    gallery: [teeSvg],
    hasVariants: true,
    shortDescription:
      'تیشرت روزمره با یقه کشباف ضخیم، سرشانه افتاده و گلدوزی ظریف چهارپر برند.',
    fullDescription:
      'تیشرت باکسی سنگین با ایستایی مرتب، یکی از کلیدی‌ترین پایه‌ها برای ساخت استایل شخصی مینیمال و لایه‌بندی زیر کت و ژاکت است.',
    variants: [
      {
        id: 'tee-cream-m',
        label: 'کرم روشن · سایز M',
        colorName: 'کرم روشن',
        colorHex: '#e6e1d5',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'M (باکسی)',
        price: 890000,
        stock: 15,
        image: teeSvg,
      },
      {
        id: 'tee-olive-l',
        label: 'زیتونی تیره · سایز L',
        colorName: 'زیتونی تیره',
        colorHex: '#485628',
        optionGroupLabel: 'سایز (نمونه)',
        optionValue: 'L (اورسایز)',
        price: 890000,
        stock: 11,
        image: teeSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'پنبه سوپر سنگین ۲۴۰ گرم' },
      { label: 'یقه', value: 'کشباف پهن ضدشل‌شدن پس از شست‌وشو' },
      { label: 'جزئیات', value: 'نشان گلدوزی‌شده ظریف چهارپر روی سینه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
