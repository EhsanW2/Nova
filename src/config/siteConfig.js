/**
 * Central Brand & Store Configuration for NOVA BEAUTY (Demo Prototype)
 * Change name, logo, colors, announcement, policies, and campaign defaults here.
 */
export const siteConfig = {
  brand: {
    name: 'نوا بیوتی',
    englishName: 'NOVA BEAUTY',
    tagline: 'آیین روزانه زیبایی و مراقبت',
    description:
      'فروشگاه اینترنتی محصولات آرایشی، مراقبت پوست، مو، بهداشت شخصی و عطر با رویکرد ادیتوریال و انتخاب‌های دقیق از برندهای معتبر.',
    domain: 'https://example.com',
    isDemo: true,
    demoNotice:
      'این وب‌سایت یک نسخه نمایشی و توسعه محلی است. قیمت‌ها، موجودی‌ها، سفارش‌ها و کدهای تأیید صرفاً آزمایشی هستند.',
  },

  announcement: {
    enabled: true,
    text: 'به جمع زیبایی‌دوستان نوا بیوتی بپیوندید و با کد WELCOME20، ۲۰٪ تخفیف اولین خرید خود را دریافت کنید.',
    ctaLabel: 'مشاهده پیشنهاد',
    ctaLink: '/shop?sort=bestselling',
  },

  contact: {
    email: 'hello@novabeauty.example',
    phone: '۰۲۱-۰۰۰۰۰۰۰۰',
    hours: 'شنبه تا پنج‌شنبه، ۹ صبح تا ۸ شب (نمایشی)',
    address: 'تهران، خیابان نمونه، پلاک ۱۲ (آدرس آزمایشی)',
    social: [
      { id: 'instagram', label: 'اینستاگرام', handle: '@novabeauty.demo', href: '#instagram' },
      { id: 'telegram', label: 'تلگرام', handle: '@novabeauty_demo', href: '#telegram' },
      { id: 'pinterest', label: 'پینترست', handle: 'novabeauty', href: '#pinterest' },
    ],
  },

  benefits: [
    {
      id: 'transparency',
      icon: 'Sparkles',
      title: 'شفافیت اطلاعات محصول',
      description: 'مشخصات فنی، ترکیبات کلیدی و راهنمای انتخاب برای هر محصول در دسترس است.',
    },
    {
      id: 'support',
      icon: 'MessageCircleHeart',
      title: 'همراهی و مشاوره زیبایی',
      description: 'پشتیبانی آزمایشی برای پاسخ به پرسش‌های روتین پوست و مو در محیط دمو.',
    },
    {
      id: 'delivery',
      icon: 'PackageCheck',
      title: 'اطلاعات ارسال شفاف',
      description: 'زمان‌بندی و روش‌های ارسال پیشنهادی در مرحله تسویه‌حساب نمایشی قابل انتخاب است.',
    },
    {
      id: 'authenticity',
      icon: 'ShieldCheck',
      title: 'سیاست اصالت (نمونه)',
      description: 'سیاست‌نامه نهایی اصالت و گارانتی کالا پس از راه‌اندازی رسمی جایگزین خواهد شد.',
    },
  ],

  defaultCampaign: {
    id: 'welcome-20',
    enabled: true,
    code: 'WELCOME20',
    discountPercent: 20,
    minOrderAmount: 300000,
    maxDiscountAmount: 400000,
    validityDays: 7,
    firstOrderOnly: true,
    oneTimeUse: true,
    triggerDelayMs: 10000,
    triggerScrollPercent: 30,
    headline: 'اولین خریدت، با یک هدیه ویژه!',
    subheadline: 'عضو خانواده نوا بیوتی شو و ۲۰٪ تخفیف خرید اولت رو دریافت کن.',
    privacyNote: 'شماره موبایل شما صرفاً در حافظه محلی مرورگر (دمو) ذخیره می‌شود و پیامکی ارسال نمی‌گردد.',
  },

  shippingMethods: [
    {
      id: 'express-tehran',
      title: 'ارسال سریع شهری (نمایشی)',
      eta: '۱ تا ۲ روز کاری',
      cost: 49000,
      freeAbove: 1200000,
    },
    {
      id: 'post-pishtaz',
      title: 'پست پیشتاز سراسری (نمایشی)',
      eta: '۳ تا ۵ روز کاری',
      cost: 59000,
      freeAbove: 1500000,
    },
    {
      id: 'pickup',
      title: 'دریافت حضوری از استودیو (نمایشی)',
      eta: 'آماده تحویل همان روز',
      cost: 0,
      freeAbove: 0,
    },
  ],

  demoOtpCode: '123456',
};
