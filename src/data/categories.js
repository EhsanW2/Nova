import { assetUrl } from '../utils/assetUrl';

export const categories = [
  {
    slug: 'skincare',
    name: 'مراقبت از پوست',
    englishName: 'Skincare',
    shortDescription: 'سرم‌ها، مرطوب‌کننده‌ها، شوینده‌ها و ضدآفتاب‌های روزانه برای انواع پوست.',
    description:
      'مجموعه‌ای گزیده از محصولات تخصصی مراقبت از پوست برای پاکسازی ملایم، آبرسانی عمیق و محافظت روزانه در برابر پرتوهای خورشید.',
    image: assetUrl('images/categories/skincare.jpg'),
    accent: '#EFE7DF',
    productTypes: ['سرم', 'کرم مرطوب‌کننده', 'ضدآفتاب', 'شوینده', 'میسلار واتر'],
    skinTypes: ['خشک', 'چرب', 'مختلط', 'حساس', 'نرمال'],
  },
  {
    slug: 'makeup',
    name: 'آرایشی',
    englishName: 'Makeup',
    shortDescription: 'کرم‌پودر، ریمل، رژ لب، کانسیلر و محصولات تکمیل‌کننده آرایش روزانه.',
    description:
      'انتخاب‌های دقیق برای آرایشی سبک، ماندگار و هماهنگ با چهره؛ از پایه پوست طبیعی تا رنگ‌های عمیق و ادیتوریال لب.',
    image: assetUrl('images/categories/makeup.jpg'),
    accent: '#F2E5E7',
    productTypes: ['کرم‌پودر', 'ریمل', 'کانسیلر', 'رژ لب', 'بالم و برق لب'],
    skinTypes: ['چرب', 'مختلط', 'نرمال', 'خشک'],
  },
  {
    slug: 'haircare',
    name: 'مراقبت از مو',
    englishName: 'Haircare',
    shortDescription: 'شامپو، سرم و روغن مو، ماسک ترمیم‌کننده و محصولات حفظ درخشندگی.',
    description:
      'فرمولاسیون‌های هدفمند برای شستشوی متعادل، تغذیه ساقه مو و کاهش آسیب‌های حرارتی و محیطی.',
    image: assetUrl('images/categories/haircare.jpg'),
    accent: '#EFE6DC',
    productTypes: ['شامپو', 'سرم مو', 'روغن مو', 'ماسک مو', 'کرم مو'],
    skinTypes: ['آسیب‌دیده', 'خشک و وز', 'چرب', 'رنگ‌شده', 'معمولی'],
  },
  {
    slug: 'personal-care',
    name: 'بهداشت شخصی',
    englishName: 'Personal Care',
    shortDescription: 'لوسیون بدن، دئودورانت، ژل شستشو و ملزومات طراوت روزانه.',
    description:
      'محصولات پایه بهداشت فردی برای حفظ نرمی پوست بدن، حس تازگی پایدار و آسایش در طول روز.',
    image: assetUrl('images/categories/personal-care.jpg'),
    accent: '#EAECE8',
    productTypes: ['لوسیون بدن', 'کرم مرطوب‌کننده بدن', 'دئودورانت', 'بادی واش', 'بالم لب'],
    skinTypes: ['خشک', 'حساس', 'نرمال', 'همه انواع پوست'],
  },
  {
    slug: 'fragrance',
    name: 'عطر و بادی میست',
    englishName: 'Fragrance',
    shortDescription: 'بادی‌میست‌های روزانه، ادوپرفیوم‌های لطیف و رایحه‌های ماندگار.',
    description:
      'رایحه‌های گلی، گرم، تازه و چوبی مناسب استفاده روزانه و موقعیت‌های ویژه با طراحی شیشه‌های مینیمال.',
    image: assetUrl('images/categories/fragrance.jpg'),
    accent: '#F1EAE2',
    productTypes: ['بادی میست', 'ادوپرفیوم', 'ادوتویلت', 'دئوبادی'],
    skinTypes: ['گلی و ملایم', 'گرم و شیرین', 'خنک و تازه', 'چوبی و کلاسیک'],
  },
];

export const categoriesMap = Object.fromEntries(categories.map((c) => [c.slug, c]));
