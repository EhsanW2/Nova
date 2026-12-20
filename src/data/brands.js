export const brands = [
  {
    slug: 'cinere',
    name: 'سینره',
    englishName: 'Cinere',
    country: 'ایران',
    isIranian: true,
    founded: '۱۳۷۷',
    tagline: 'مراقبت گیاهی و تخصصی پوست و مو',
    description:
      'سینره از برندهای شناخته‌شده ایرانی در حوزه محصولات مراقبت از پوست، مو و بهداشت روزانه است که با تمرکز بر ترکیبات گیاهی و فرمولاسیون‌های آزمایشگاهی تولید می‌شود.',
  },
  {
    slug: 'lafarrerr',
    name: 'لافارر',
    englishName: 'Lafarrerr',
    country: 'ایران',
    isIranian: true,
    founded: '۱۳۸۶',
    tagline: 'درماتولوژی مدرن با الهام از طبیعت',
    description:
      'لافارر به‌ویژه به‌واسطه ضدآفتاب‌های بی‌رنگ و رنگی تخصصی و محصولات کنترل‌کننده چربی و لک پوست در بازار ایران شناخته می‌شود.',
  },
  {
    slug: 'my',
    name: 'مای',
    englishName: 'My',
    country: 'ایران',
    isIranian: true,
    founded: '۱۳۸۱',
    tagline: 'زیبایی در دسترس برای هر روز',
    description:
      'برند مای طیف گسترده‌ای از محصولات آرایشی، مراقبت بدن، بادی‌میست و عطرهای روزانه را با قیمت متعادل و بسته‌بندی مدرن ارائه می‌دهد.',
  },
  {
    slug: 'prime',
    name: 'پرایم',
    englishName: 'Prime',
    country: 'ایران',
    isIranian: true,
    founded: '۱۳۹۴',
    tagline: 'مراقبت دقیق برای نیازهای ویژه پوست',
    description:
      'پرایم بر تولید محصولات درموکازمتیک از جمله ضدآفتاب، شوینده و مرطوب‌کننده متناسب با آب‌وهوا و انواع پوست در ایران تمرکز دارد.',
  },
  {
    slug: 'ardene',
    name: 'آردن',
    englishName: 'Ardene',
    country: 'ایران',
    isIranian: true,
    founded: '۱۳۷۰',
    tagline: 'پیشگام محصولات تخصصی مراقبت پوست',
    description:
      'آردن از قدیمی‌ترین برندهای مراقبت تخصصی در ایران است که لاین‌های متنوعی برای پوست، مو و بهداشت فردی عرضه می‌کند.',
  },
  {
    slug: 'cerave',
    name: 'سراوی',
    englishName: 'CeraVe',
    country: 'ایالات متحده',
    isIranian: false,
    founded: '2005',
    tagline: 'تقویت سد دفاعی پوست با سرامیدها',
    description:
      'سراوی با همکاری متخصصان پوست و با محوریت سه سرامید ضروری و فناوری رهایش تدریجی، محصولاتی ملایم و بدون عطر برای روتین روزانه تولید می‌کند.',
  },
  {
    slug: 'loreal-paris',
    name: 'لورآل پاریس',
    englishName: "L'Oréal Paris",
    country: 'فرانسه',
    isIranian: false,
    founded: '1909',
    tagline: 'نوآوری علمی در آرایش، پوست و مو',
    description:
      'لورآل پاریس یکی از شناخته‌شده‌ترین نام‌های جهانی در تولید سرم‌های مراقبتی، محصولات حرفه‌ای مو و لوازم آرایشی باکیفیت است.',
  },
  {
    slug: 'maybelline',
    name: 'میبلین',
    englishName: 'Maybelline New York',
    country: 'ایالات متحده',
    isIranian: false,
    founded: '1915',
    tagline: 'آرایش مدرن، سریع و ماندگار',
    description:
      'میبلین نیویورک با محصولات پرطرفداری مانند ریمل‌های حجم‌دهنده، کانسیلر و کرم‌پودرهای روزانه در میان علاقه‌مندان به آرایش محبوب است.',
  },
  {
    slug: 'garnier',
    name: 'گارنیر',
    englishName: 'Garnier',
    country: 'فرانسه',
    isIranian: false,
    founded: '1904',
    tagline: 'مراقبت الهام‌گرفته از عصاره‌های طبیعی',
    description:
      'گارنیر به‌خاطر میسلار واترهای ملایم، سرم‌های ویتامین C و محصولات تغذیه‌کننده مو با دسترسی آسان شناخته می‌شود.',
  },
  {
    slug: 'nivea',
    name: 'نیوآ',
    englishName: 'Nivea',
    country: 'آلمان',
    isIranian: false,
    founded: '1911',
    tagline: 'نرمی و مراقبت کلاسیک پوست و بدن',
    description:
      'نیوآ بیش از یک قرن است که محصولات پایه بهداشت و مرطوب‌کننده بدن، دئودورانت و مراقبت لب را با فرمول‌های کلاسیک عرضه می‌کند.',
  },
];

export const brandsMap = Object.fromEntries(brands.map((b) => [b.slug, b]));
