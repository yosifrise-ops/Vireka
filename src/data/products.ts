export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  description: string;
  specifications: Record<string, string>;
  images: string[];
  stock: number;
  tags: string[];
  isNew?: boolean;
  ageGroup?: 'kids' | 'teenage' | 'women';
  jewelryType?: 'imitation' | 'real';
}

export interface Category {
  id: string;
  name: string;
  image: string;
  count: number;
}

export const categories: Category[] = [
  { id: 'necklaces', name: 'گردنبند و زنجیر', image: '/images/categories/necklaces.webp', count: 12 },
  { id: 'earrings', name: 'گوشواره و پیرسینگ', image: '/images/categories/earrings.webp', count: 10 },
  { id: 'rings', name: 'انگشتر نقره', image: '/images/categories/rings.webp', count: 8 },
  { id: 'bracelets', name: 'دستبند و پابند', image: '/images/categories/bracelets.webp', count: 10 },
  { id: 'sets', name: 'نیم‌ست و سرویس', image: '/images/categories/sets.webp', count: 6 },
  { id: 'kids', name: 'حرز و ساعت نقره', image: '/images/categories/kids.webp', count: 4 },
  { id: 'silver-bars', name: 'شمش و ساچمه نقره', image: '/images/categories/silver-bars-shot.webp', count: 0 },
];

// نمونه‌محصولات قالب اولیه؛ فهرست و قیمت‌های واقعی ملکا باید از کاتالوگ فروشگاه جایگزین شوند.

export const products: Product[] = [
  // محصولات بدلیجات؛ قیمت‌ها در رابط کاربری با واحد تومان نمایش داده می‌شوند.
  
  // Necklaces
  {
    id: '1',
    name: 'نیم‌ست گردنبند مرواریدی کندان',
    category: 'necklaces',
    subcategory: 'traditional',
    price: 4500,
    description: 'نیم‌ست گردنبند طرح کندان با سنگ‌های سبز و مروارید مصنوعی؛ انتخابی الهام‌گرفته از سبک سنتی و مناسب مراسم.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'نگین‌ها': 'سنگ کندان مصنوعی',
      'مروارید': 'مروارید مصنوعی',
      'وزن': '۸۵ گرم'
    },
    images: ['/images/imitation-1.jpg'],
    stock: 25,
    tags: ['imitation', 'kundan', 'bridal', 'affordable'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '2',
    name: 'چوکر آنتیک طرح طاووس',
    category: 'necklaces',
    subcategory: 'traditional',
    price: 3200,
    description: 'چوکر با پرداخت طلایی آنتیک، نقش طاووس، نگین‌های سرخ و آویزهای مرواریدی؛ مناسب استایل‌های سنتی.',
    specifications: {
      'جنس': 'آبکاری طلایی آنتیک',
      'نگین‌ها': 'نگین سرخ مصنوعی',
      'مروارید': 'مروارید مصنوعی',
      'وزن': '۹۵ گرم'
    },
    images: ['/images/imitation-2.jpg'],
    stock: 18,
    tags: ['imitation', 'antique', 'peacock', 'traditional'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '3',
    name: 'چوکر نگین‌دار با طرح الماس',
    category: 'necklaces',
    subcategory: 'contemporary',
    price: 2800,
    description: 'چوکر ظریف با نگین‌های زیرکونیا و پایه نقره‌ای‌رنگ؛ طراحی گل‌دار و مدرن با درخشش چشم‌نواز.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری نقره',
      'نگین‌ها': 'زیرکونیا مکعبی',
      'وزن': '۴۵ گرم'
    },
    images: ['/images/imitation-3.jpg'],
    stock: 30,
    tags: ['imitation', 'cz', 'contemporary', 'affordable'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '4',
    name: 'گردنبند آویز مینیمال نقره ۹۲۵',
    category: 'necklaces',
    subcategory: 'dailywear',
    price: 2350000,
    description: 'گردنبند ظریف نقره استرلینگ ۹۲۵ با آویز مینیمال؛ قیمت نمونه برآوردی با فرض وزن حدود ۴ گرم و اجرت ساخت.',
    specifications: {
      'جنس': 'نقره استرلینگ ۹۲۵',
      'وزن تقریبی': '۴ گرم',
      'آبکاری': 'رودیوم'
    },
    images: ['/images/necklace-sober-1.jpg'],
    stock: 40,
    isNew: true,
    tags: ['imitation', 'dailywear', 'simple', 'affordable', 'silver925'],
    jewelryType: 'real',
    ageGroup: 'women'
  },
  {
    id: '5',
    name: 'گردنبند آویز مرواریدی',
    category: 'necklaces',
    subcategory: 'elegant',
    price: 1800,
    description: 'گردنبند ظریف با رنگ نقره‌ای و آویز تک‌مروارید؛ ساده، شیک و مناسب استفاده روزمره.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری نقره',
      'مروارید': 'مروارید مصنوعی',
      'طول زنجیر': '۱۶ اینچ',
      'وزن': '۱۲ گرم'
    },
    images: ['/images/necklace-sober-2.jpg'],
    stock: 35,
    tags: ['imitation', 'pearl', 'elegant', 'simple'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '6',
    name: 'گردنبند اکسیدشده با طرح سنتی',
    category: 'necklaces',
    subcategory: 'traditional',
    price: 2200,
    description: 'گردنبند با ظاهر نقره اکسیدشده، مهره‌های فیروزه‌ای و مرجانی و الهام‌گرفته از نقوش سنتی.',
    specifications: {
      'جنس': 'آلیاژ اکسیدشده',
      'نگین‌ها': 'فیروزه و مرجان',
      'وزن': '۱۱۰ گرم'
    },
    images: ['/images/imitation-6.jpg'],
    stock: 22,
    tags: ['imitation', 'oxidized', 'tribal', 'bohemian'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },

  // Earrings
  {
    id: '7',
    name: 'گوشواره جومکا آبی',
    category: 'earrings',
    subcategory: 'traditional',
    price: 1200,
    description: 'گوشواره جومکا با نگین‌های آبی کندان، ملیله‌کاری آبکاری‌شده و آویز مرواریدی؛ مناسب مراسم و جشن‌ها.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'نگین‌ها': 'کندان آبی',
      'مروارید': 'مروارید مصنوعی',
      'وزن': '۲۵ گرم'
    },
    images: ['/images/imitation-4.jpg'],
    stock: 40,
    tags: ['imitation', 'jhumka', 'traditional', 'earrings'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '8',
    name: 'گوشواره میخی هاله‌ای نگین‌دار',
    category: 'earrings',
    subcategory: 'contemporary',
    price: 950,
    description: 'گوشواره میخی با نگین زیرکونیا و قاب هاله‌ای؛ انتخابی درخشان برای استفاده روزمره.',
    specifications: {
      'جنس': 'آبکاری طلای سفید',
      'نگین‌ها': 'زیرکونیا مکعبی',
      'وزن': '۸ گرم'
    },
    images: ['/images/imitation-8.jpg'],
    stock: 50,
    tags: ['imitation', 'cz', 'studs', 'everyday'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '9',
    name: 'گوشواره میخی نگین‌دار نقره ۹۲۵',
    category: 'earrings',
    subcategory: 'trendy',
    price: 1750000,
    description: 'یک جفت گوشواره میخی نقره ۹۲۵ با نگین تزئینی؛ قیمت نمونه برآوردی با فرض وزن مجموع حدود ۳ گرم.',
    specifications: {
      'جنس': 'نقره استرلینگ ۹۲۵',
      'نگین': 'نگین تزئینی',
      'وزن تقریبی': '۳ گرم'
    },
    images: ['/images/teen-set-1.jpg'],
    stock: 30,
    isNew: true,
    tags: ['imitation', 'trendy', 'teenage', 'earrings', 'silver925'],
    jewelryType: 'real',
    ageGroup: 'teenage'
  },

  // Rings
  {
    id: '10',
    name: 'انگشتر ساده با نگین سرخ',
    category: 'rings',
    subcategory: 'dailywear',
    price: 850,
    description: 'انگشتر ظریف با رنگ طلایی و یک نگین سرخ؛ طراحی مینیمال برای استفاده روزانه.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'نگین': 'نگین سرخ مصنوعی',
      'سایز': 'قابل تنظیم',
      'وزن': '۵ گرم'
    },
    images: ['/images/ring-2.jpg'],
    stock: 45,
    tags: ['imitation', 'ring', 'dailywear', 'simple'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '11',
    name: 'انگشتر مجلسی با نگین آبی',
    category: 'rings',
    subcategory: 'statement',
    price: 1800,
    description: 'انگشتر مجلسی با نگین آبی درشت و کریستال‌های ظریف در اطراف؛ مناسب استایل‌های شاخص.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری نقره',
      'نگین': 'یاقوت کبود مصنوعی',
      'سایز': 'قابل تنظیم',
      'وزن': '۱۵ گرم'
    },
    images: ['/images/ring-3.jpg'],
    stock: 25,
    tags: ['imitation', 'ring', 'statement', 'cocktail'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '12',
    name: 'انگشتر قلبی کریستالی',
    category: 'rings',
    subcategory: 'cute',
    price: 650,
    description: 'انگشتر ظریف با رنگ رزگلد، طرح قلب و کریستال‌های کوچک؛ طراحی لطیف و فانتزی.',
    specifications: {
      'جنس': 'آبکاری رزگلد',
      'نگین‌ها': 'کریستال',
      'سایز': 'قابل تنظیم',
      'وزن': '۴ گرم'
    },
    images: ['/images/ring-4.jpg'],
    stock: 50,
    tags: ['imitation', 'ring', 'heart', 'teenage'],
    jewelryType: 'imitation',
    ageGroup: 'teenage'
  },

  // Bracelets & Bangles
  {
    id: '13',
    name: 'ست النگو طلایی گل‌دار',
    category: 'bracelets',
    subcategory: 'traditional',
    price: 2800,
    description: 'مجموعه چهار عددی النگوی آبکاری‌شده با حکاکی گل‌دار و جزئیات نگین سرخ.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'نگین‌ها': 'سنگ‌های مصنوعی',
      'تعداد در ست': '۴ عدد',
      'وزن': '۸۰ گرم'
    },
    images: ['/images/bangle-set-1.jpg'],
    stock: 30,
    tags: ['imitation', 'bangles', 'traditional', 'set'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '14',
    name: 'النگوهای شیشه‌ای رنگارنگ',
    category: 'bracelets',
    subcategory: 'traditional',
    price: 450,
    description: 'مجموعه شش عددی النگوی شیشه‌ای در طیف صورتی، سبز و طلایی با الهام از سبک سنتی.',
    specifications: {
      'جنس': 'شیشه',
      'تعداد در ست': '۶ عدد',
      'وزن': '۵۰ گرم'
    },
    images: ['/images/bangle-set-2.jpg'],
    stock: 60,
    tags: ['imitation', 'bangles', 'glass', 'colorful'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '15',
    name: 'دستبند ظریف نقره ۹۲۵',
    category: 'bracelets',
    subcategory: 'elegant',
    price: 4250000,
    description: 'دستبند نقره ۹۲۵ با طراحی روزمره؛ قیمت نمونه برآوردی با فرض وزن حدود ۷٫۵ گرم و اجرت ساخت.',
    specifications: {
      'جنس': 'نقره استرلینگ ۹۲۵',
      'آبکاری': 'رودیوم',
      'تعداد در ست': '۴ عدد',
      'وزن تقریبی': '۷٫۵ گرم'
    },
    images: ['/images/bangle-set-3.jpg'],
    stock: 25,
    isNew: true,
    tags: ['imitation', 'bangles', 'pearl', 'elegant', 'silver925'],
    jewelryType: 'real',
    ageGroup: 'women'
  },
  {
    id: '16',
    name: 'دستبند کریستالی رزگلد',
    category: 'bracelets',
    subcategory: 'contemporary',
    price: 1800,
    description: 'دستبند ظریف با آبکاری رزگلد، نگین‌های صورتی و مرواریدهای کوچک؛ طراحی مدرن و لطیف.',
    specifications: {
      'جنس': 'آبکاری رزگلد',
      'نگین‌ها': 'کریستال‌های صورتی',
      'مروارید': 'مروارید مصنوعی',
      'وزن': '۲۰ گرم'
    },
    images: ['/images/imitation-5.jpg'],
    stock: 35,
    tags: ['imitation', 'bracelet', 'rose gold', 'contemporary'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '17',
    name: 'النگوی کادا طلایی',
    category: 'bracelets',
    subcategory: 'traditional',
    price: 3500,
    description: 'النگوی کادا با رنگ طلایی، نقش گل و جزئیات مرواریدی.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'مروارید': 'مروارید مصنوعی',
      'وزن': '۴۵ گرم'
    },
    images: ['/images/bangle-kada-1.jpg'],
    stock: 20,
    tags: ['imitation', 'kada', 'bangle', 'traditional'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },

  // Bridal Sets
  {
    id: '18',
    name: 'ست کامل عروس با نگین سرخ',
    category: 'sets',
    subcategory: 'bridal',
    price: 15000,
    description: 'ست کامل عروس شامل گردنبند، گوشواره، پیشانی‌بند و النگو با رنگ طلایی و نگین‌های سرخ کندان.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'نگین‌ها': 'کندان سرخ',
      'محتویات': 'گردنبند، گوشواره، پیشانی‌بند و النگو',
      'وزن': '۲۵۰ گرم'
    },
    images: ['/images/bridal-complete-1.jpg'],
    stock: 15,
    tags: ['imitation', 'bridal', 'complete set', 'wedding'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },
  {
    id: '19',
    name: 'پیشانی‌بند عروس نگین‌دار',
    category: 'sets',
    subcategory: 'bridal',
    price: 1500,
    description: 'پیشانی‌بند آبکاری‌شده با نگین‌های سرخ کندان و آویز مرواریدی؛ مناسب تکمیل استایل عروس.',
    specifications: {
      'جنس': 'آلیاژ با آبکاری طلا',
      'نگین‌ها': 'کندان سرخ',
      'مروارید': 'مروارید مصنوعی',
      'وزن': '۳۰ گرم'
    },
    images: ['/images/imitation-7.jpg'],
    stock: 28,
    tags: ['imitation', 'maang tikka', 'bridal', 'forehead'],
    jewelryType: 'imitation',
    ageGroup: 'women'
  },

  // Kids Collection
  {
    id: '20',
    name: 'ست گل‌دار زیورآلات کودک',
    category: 'kids',
    subcategory: 'cute',
    price: 550,
    description: 'ست رنگارنگ کودک شامل گوشواره‌های گل‌دار و گردنبند آویزدار هماهنگ در رنگ‌های صورتی و زرد.',
    specifications: {
      'جنس': 'آلیاژ مناسب زیورآلات کودک',
      'محتویات': 'گردنبند و گوشواره',
      'وزن': '۱۵ گرم'
    },
    images: ['/images/kids-set-1.jpg'],
    stock: 40,
    tags: ['kids', 'cute', 'flower', 'colorful'],
    jewelryType: 'imitation',
    ageGroup: 'kids'
  },

  // ========== REAL JEWELRY (تومان60,000 - تومان1,50,000) ==========
  
  {
    id: '21',
    name: 'ست چوکر زمردی سلطنتی',
    category: 'necklaces',
    subcategory: 'bridal',
    price: 85000,
    description: 'ست چوکر زمردی با جزئیات نگین‌کاری و طلای ۲۲ عیار؛ توضیحات نمونه قالب اولیه و نیازمند تطبیق با کالای واقعی فروشگاه.',
    specifications: {
      'فلز': 'طلای ۲۲ عیار',
      'سنگ قیمتی': 'زمرد کلمبیایی',
      'وزن الماس': '۸٫۵ قیراط',
      'وزن': '۸۵ گرم',
      'گواهی اصالت': 'دارای گواهی IGI'
    },
    images: ['/images/jewelry-1.jpg'],
    stock: 3,
    tags: ['real', 'gold', 'emerald', 'diamond', 'bridal'],
    jewelryType: 'real',
    ageGroup: 'women'
  },
  {
    id: '22',
    name: 'گردنبند زنجیری نقره ۹۲۵',
    category: 'necklaces',
    subcategory: 'traditional',
    price: 5900000,
    description: 'گردنبند زنجیری نقره ۹۲۵؛ قیمت نمونه برآوردی با فرض وزن حدود ۱۰ گرم، بدون ادعای موجودی واقعی.',
    specifications: {
      'جنس': 'نقره استرلینگ ۹۲۵',
      'وزن تقریبی': '۱۰ گرم',
      'آبکاری': 'رودیوم',
      'عیار': '۹۲۵',
      'گواهی اصالت': 'دارای گواهی GIA'
    },
    images: ['/images/jewelry-2.jpg'],
    stock: 2,
    isNew: true,
    tags: ['real', 'gold', 'peacock', 'emerald', 'traditional', 'silver925'],
    jewelryType: 'real',
    ageGroup: 'women'
  },
  {
    id: '23',
    name: 'انگشتر تک‌نگین الماس',
    category: 'rings',
    subcategory: 'engagement',
    price: 65000,
    description: 'انگشتر تک‌نگین با تراش برلیان و پایه شش‌چنگ؛ طراحی کلاسیک مناسب حلقه نامزدی.',
    specifications: {
      'فلز': 'طلای ۱۸ عیار',
      'وزن الماس': '۱٫۵ قیراط',
      'درجه کیفی الماس': 'درجه VS1، رنگ F',
      'سایز انگشتر': 'قابل سفارش در سایز دلخواه',
      'گواهی اصالت': 'دارای گواهی GIA'
    },
    images: ['/images/ring-1.jpg'],
    stock: 5,
    tags: ['real', 'gold', 'diamond', 'engagement', 'solitaire'],
    jewelryType: 'real',
    ageGroup: 'women'
  },
  {
    id: '24',
    name: 'دستبند تنیس نگین‌دار',
    category: 'bracelets',
    subcategory: 'elegant',
    price: 95000,
    description: 'دستبند تنیس با نگین‌های هماهنگ و پایه طلای سفید ۱۸ عیار؛ طراحی ظریف و کلاسیک.',
    specifications: {
      'فلز': 'طلای سفید ۱۸ عیار',
      'وزن الماس': '۵ قیراط',
      'درجه کیفی الماس': 'درجه VS، رنگ F تا G',
      'طول': '۷ اینچ',
      'گواهی اصالت': 'دارای گواهی IGI'
    },
    images: ['/images/bracelet-2.jpg'],
    stock: 4,
    tags: ['real', 'white gold', 'diamond', 'tennis', 'elegant'],
    jewelryType: 'real',
    ageGroup: 'women'
  }
  ,
  {
    id: '25', name: 'انگشتر مینیمال نقره ۹۲۵', category: 'rings', subcategory: 'minimal',
    price: 2850000, description: 'انگشتر ظریف نقره استرلینگ ۹۲۵ با فرم مینیمال؛ قیمت نمونه و برآوردی بر اساس وزن تقریبی و اجرت ساخت.',
    specifications: { 'جنس': 'نقره استرلینگ ۹۲۵', 'وزن تقریبی': '۵ گرم', 'آبکاری': 'رودیوم' },
    images: ['/images/ring-2.jpg'], stock: 12, isNew: true, tags: ['silver925','minimal','ring'], jewelryType: 'real', ageGroup: 'women'
  },
  {
    id: '26', name: 'گوشواره حلقه‌ای نقره ۹۲۵', category: 'earrings', subcategory: 'minimal',
    price: 2150000, description: 'گوشواره حلقه‌ای سبک از نقره استرلینگ ۹۲۵؛ قیمت نمونه و برآوردی با فرض وزن تقریبی ۳٫۵ گرم.',
    specifications: { 'جنس': 'نقره استرلینگ ۹۲۵', 'وزن تقریبی': '۳٫۵ گرم', 'آبکاری': 'رودیوم' },
    images: ['/images/teen-set-1.jpg'], stock: 14, isNew: true, tags: ['silver925','minimal','hoop'], jewelryType: 'real', ageGroup: 'women'
  },
  {
    id: '27', name: 'دستبند زنجیری نقره ۹۲۵', category: 'bracelets', subcategory: 'minimal',
    price: 3250000, description: 'دستبند زنجیری ظریف از نقره استرلینگ ۹۲۵؛ قیمت نمونه و برآوردی با فرض وزن تقریبی ۵٫۵ گرم.',
    specifications: { 'جنس': 'نقره استرلینگ ۹۲۵', 'وزن تقریبی': '۵٫۵ گرم', 'آبکاری': 'رودیوم' },
    images: ['/images/bangle-set-3.jpg'], stock: 10, isNew: true, tags: ['silver925','minimal','chain'], jewelryType: 'real', ageGroup: 'women'
  },
  {
    id: '28', name: 'پابند ظریف نقره ۹۲۵', category: 'bracelets', subcategory: 'minimal',
    price: 2450000, description: 'پابند ظریف نقره استرلینگ ۹۲۵ با زنجیر سبک؛ قیمت نمونه و برآوردی با فرض وزن تقریبی ۴ گرم.',
    specifications: { 'جنس': 'نقره استرلینگ ۹۲۵', 'وزن تقریبی': '۴ گرم', 'آبکاری': 'رودیوم' },
    images: ['/images/necklace-sober-2.jpg'], stock: 11, isNew: true, tags: ['silver925','minimal','anklet'], jewelryType: 'real', ageGroup: 'women'
  }

];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getNewArrivals = (): Product[] => {
  return products.filter(p => p.isNew);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
};

export const formatPrice = (price: number): string => {
  return `${new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(price)} تومان`;
};
