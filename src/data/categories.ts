export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'tops'
  | 'trousers'
  | 'knitwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه آیتم‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب مجموعه اِی‌آر کالکشن ۱۱',
  },
  {
    id: 'outerwear',
    title: 'کت و رویه',
    shortTitle: 'کت و رویه',
    description: 'ترنچ‌کت، بلیزر دو‌ردیف، ژاکت کتان و جلیقه‌های ساختارمند',
  },
  {
    id: 'tops',
    title: 'پیراهن و تاپ',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های لینن اورسایز و تیشرت‌های سنگین با برش باکسی',
  },
  {
    id: 'trousers',
    title: 'شلوار',
    shortTitle: 'شلوار',
    description: 'شلوارهای بگ پلیسه، فاق بلند و برش‌های آزاد روزمره',
  },
  {
    id: 'knitwear',
    title: 'هودی و بافت',
    shortTitle: 'بافت',
    description: 'هودی‌های پنبه‌ای سنگین و پلیورهای بافت ظریف مینیمال',
  },
  {
    id: 'accessories',
    title: 'اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های ساختارمند و جزئیات تکمیل‌کننده استایل شخصی',
  },
];
