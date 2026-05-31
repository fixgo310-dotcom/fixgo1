// Algerian Wilayas (الولايات الجزائرية) with shipping info
export interface Wilaya {
  code: number;
  name: string;
  nameAr: string;
  shipping: number;       // سعر التوصيل بالدينار
  freeAbove: number;      // التوصيل المجاني فوق هذا المبلغ
  deliveryDays: string;   // مدة التوصيل المتوقعة
}

export const WILAYAS: Wilaya[] = [
  { code: 1,  name: "Adrar",              nameAr: "أدرار",               shipping: 600,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 2,  name: "Chlef",              nameAr: "الشلف",               shipping: 500,  freeAbove: 6000,   deliveryDays: "2-3 أيام" },
  { code: 3,  name: "Laghouat",           nameAr: "الأغواط",             shipping: 600,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 4,  name: "Oum El Bouaghi",     nameAr: "أم البواقي",          shipping: 600,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 5,  name: "Batna",              nameAr: "باتنة",                shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 6,  name: "Bejaia",             nameAr: "بجاية",                shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 7,  name: "Biskra",             nameAr: "بسكرة",                shipping: 600,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 8,  name: "Bechar",             nameAr: "بشار",                 shipping: 800,  freeAbove: 10000,  deliveryDays: "4-6 أيام" },
  { code: 9,  name: "Blida",              nameAr: "البليدة",              shipping: 450,  freeAbove: 5000,   deliveryDays: "1-2 أيام" },
  { code: 10, name: "Bouira",             nameAr: "البويرة",              shipping: 550,  freeAbove: 7000,   deliveryDays: "2-3 أيام" },
  { code: 11, name: "Tamanrasset",        nameAr: "تمنراست",              shipping: 900,  freeAbove: 10000,  deliveryDays: "5-7 أيام" },
  { code: 12, name: "Tebessa",            nameAr: "تبسة",                 shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 13, name: "Tlemcen",            nameAr: "تلمسان",               shipping: 650,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 14, name: "Tiaret",             nameAr: "تيارت",                shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 15, name: "Tizi Ouzou",         nameAr: "تيزي وزو",             shipping: 550,  freeAbove: 6000,   deliveryDays: "2-3 أيام" },
  { code: 16, name: "Algiers",            nameAr: "الجزائر العاصمة",      shipping: 400,  freeAbove: 5000,   deliveryDays: "1-2 أيام" },
  { code: 17, name: "Djelfa",             nameAr: "الجلفة",               shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 18, name: "Jijel",              nameAr: "جيجل",                 shipping: 650,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 19, name: "Sétif",              nameAr: "سطيف",                 shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 20, name: "Saïda",              nameAr: "سعيدة",                shipping: 650,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 21, name: "Skikda",             nameAr: "سكيكدة",               shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 22, name: "Sidi Bel Abbès",     nameAr: "سيدي بلعباس",          shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 23, name: "Annaba",             nameAr: "عنابة",                 shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 24, name: "Guelma",             nameAr: "قالمة",                 shipping: 650,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 25, name: "Constantine",        nameAr: "قسنطينة",               shipping: 650,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 26, name: "Médéa",              nameAr: "المدية",                shipping: 500,  freeAbove: 6000,   deliveryDays: "2-3 أيام" },
  { code: 27, name: "Mostaganem",         nameAr: "مستغانم",               shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 28, name: "M'Sila",             nameAr: "المسيلة",               shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 29, name: "Mascara",            nameAr: "معسكر",                 shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 30, name: "Ouargla",            nameAr: "ورقلة",                 shipping: 800,  freeAbove: 10000,  deliveryDays: "4-6 أيام" },
  { code: 31, name: "Oran",               nameAr: "وهران",                 shipping: 550,  freeAbove: 6000,   deliveryDays: "2-3 أيام" },
  { code: 32, name: "El Bayadh",          nameAr: "البيض",                 shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 33, name: "Illizi",             nameAr: "اليزي",                 shipping: 1200, freeAbove: 12000,  deliveryDays: "6-8 أيام" },
  { code: 34, name: "Bordj Bou Arréridj", nameAr: "برج بوعريريج",         shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 35, name: "Boumerdès",          nameAr: "بومرداس",               shipping: 450,  freeAbove: 5000,   deliveryDays: "1-2 أيام" },
  { code: 36, name: "El Tarf",            nameAr: "الطارف",                shipping: 750,  freeAbove: 8000,   deliveryDays: "4-5 أيام" },
  { code: 37, name: "Tindouf",            nameAr: "تندوف",                 shipping: 1200, freeAbove: 12000,  deliveryDays: "6-8 أيام" },
  { code: 38, name: "Tissemsilt",         nameAr: "تيسمسيلت",              shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 39, name: "El Oued",            nameAr: "الوادي",                shipping: 800,  freeAbove: 10000,  deliveryDays: "4-6 أيام" },
  { code: 40, name: "Khenchela",          nameAr: "خنشلة",                 shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 41, name: "Souk Ahras",         nameAr: "سوق أهراس",             shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 42, name: "Tipaza",             nameAr: "تيبازة",                shipping: 500,  freeAbove: 6000,   deliveryDays: "2-3 أيام" },
  { code: 43, name: "Mila",               nameAr: "ميلة",                   shipping: 650,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
  { code: 44, name: "Aïn Defla",          nameAr: "عين الدفلى",            shipping: 550,  freeAbove: 6000,   deliveryDays: "2-3 أيام" },
  { code: 45, name: "Naâma",              nameAr: "النعامة",               shipping: 900,  freeAbove: 10000,  deliveryDays: "5-7 أيام" },
  { code: 46, name: "Aïn Témouchent",     nameAr: "عين تموشنت",            shipping: 700,  freeAbove: 8000,   deliveryDays: "3-5 أيام" },
  { code: 47, name: "Ghardaïa",           nameAr: "غرداية",                shipping: 800,  freeAbove: 10000,  deliveryDays: "4-6 أيام" },
  { code: 48, name: "Relizane",           nameAr: "غليزان",                shipping: 600,  freeAbove: 7000,   deliveryDays: "3-4 أيام" },
];

export const CATEGORIES = [
  { id: "smartphones",   name: "هواتف ذكية",        icon: "📱" },
  { id: "accessories",   name: "إكسسوارات",         icon: "🎧" },
  { id: "computers",     name: "حواسيب ولابتوب",    icon: "💻" },
  { id: "ai",            name: "منتجات ذكاء اصطناعي", icon: "🤖" },
  { id: "smart-home",    name: "منزل ذكي",          icon: "🏠" },
  { id: "audio",         name: "سماعات وصوت",       icon: "🔊" },
  { id: "gaming",        name: "ألعاب وإكسسوارات",  icon: "🎮" },
  { id: "wearables",     name: "ساعات ذكية",        icon: "⌚" },
];

export const PAYMENT_METHODS = [
  { id: "cod",       name: "الدفع عند الاستلام",       icon: "💵", available: true,  note: "الدفع عند استلام البضاعة" },
  { id: "bank",      name: "تحويل بنكي (CNAP/BNA/BEA)", icon: "🏦", available: true,  note: "التحويل إلى حساب الشركة" },
  { id: "ccp",       name: "الحسابات البريدية CCP",     icon: "📮", available: true,  note: "حوالة بريدية عبر البريد" },
  { id: "baridimob", name: "BaridiMob",                 icon: "📲", available: false, note: "قريباً" },
  { id: "cib",       name: "CIB — البطاقة البنكية",     icon: "💳", available: false, note: "قريباً" },
  { id: "edahabia",  name: "Edahabia",                  icon: "🪙", available: false, note: "قريباً" },
  { id: "paypal",    name: "PayPal — للعملاء الدوليين", icon: "🌍", available: true,  note: "لعملاء الخارج" },
];

// Format price with Algerian Dinar
export function formatDZD(amount: number): string {
  return `${amount.toLocaleString("ar-DZ")} دج`;
}

// Sample products for demo
export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface Product {
  id: number;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  oldPrice?: number;
  category: string;
  keywords: string[];
  stock: boolean;
  images: ProductImage[];
  rating: number;
  reviews: number;
  isDigital?: boolean;
  digitalFile?: {
    name: string;
    size: string;
    maxDownloads: number;
  };
  featured?: boolean;
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "سماعة ألعاب RGB برو (7.1)",
    shortDescription: "سماعة ألعاب احترافية بتقنية الصوت المحيطي 7.1 وإضاءة RGB ديناميكية.",
    fullDescription: `سماعة ألعاب RGB برو هي الخيار الأمثل للاعبين والمحترفين. تتميز بصوت محيطي حقيقي 7.1، وسماعات تحيط بالأذن كاملة مع عزل صوتي ممتاز، وميكروفون ذو إلغاء ضوضاء قابل للإزالة. الإضاءة RGB تتناسب مع أنظمة الألوان في ألعابك. تدعم جميع منصات الألعاب: بلايستيشن، إكس بوكس، وبي سي.`,
    price: 7800,
    oldPrice: 9500,
    category: "gaming",
    keywords: ["سماعة", "ألعاب", "RGB", "7.1", "احترافية"],
    stock: true,
    rating: 4.7,
    reviews: 218,
    featured: true,
    images: [
      { id: "p1i1", url: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1200&auto=format&fit=crop", alt: "سماعة ألعاب RGB" },
      { id: "p1i2", url: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop", alt: "سماعة من الجانب" },
      { id: "p1i3", url: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop", alt: "الميكروفون" },
      { id: "p1i4", url: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?q=80&w=1200&auto=format&fit=crop", alt: "الإضاءة" },
    ],
  },
  {
    id: 2,
    name: "مفاتح USB واي فاي 802.11n",
    shortDescription: "محول واي فاي صغير الحجم متوافق مع جميع الأجهزة (300 ميجابت/ثانية).",
    fullDescription: `محول واي فاي صغير جدًا بمواصفات 802.11n بسرعة تصل إلى 300 ميجابت/ثانية. مثالي لتحويل أجهزة الكمبيوتر المكتبية والأجهزة القديمة لاستقبال الواي فاي بسهولة. يدعم أنظمة تشغيل ويندوز، لينكس، وماك. يوفر وصولاً لاسلكياً مستقراً لمتصفح الإنترنت، الألعاب، والبثّ.`,
    price: 1250,
    oldPrice: 1800,
    category: "accessories",
    keywords: ["واي فاي", "USB", "802.11n", "محول", "لابتوب"],
    stock: true,
    rating: 4.3,
    reviews: 89,
    featured: true,
    images: [
      { id: "p2i1", url: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=1200&auto=format&fit=crop", alt: "محول واي فاي USB" },
      { id: "p2i2", url: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?q=80&w=1200&auto=format&fit=crop", alt: "عرض الجانبي" },
      { id: "p2i3", url: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?q=80&w=1200&auto=format&fit=crop", alt: "مع الكمبيوتر" },
    ],
  },
  {
    id: 3,
    name: "فأرة الألعاب RGB ب7 أزرار",
    shortDescription: "فأرة ألعاب دقيقة جداً مع مستشعر بصري 12400 DPI وإضاءة RGB.",
    fullDescription: `فأرة الألعاب RGB بتصميم مريح لليد اليمنى. تتميز بمستشعر بصري عالي الدقة يصل إلى 12400 DPI، و7 أزرار قابلة للبرمجة، وزن خفيف 85 جرام، ومفاتيح ميكانيكية تدوم حتى 50 مليون نقرة. الإضاءة RGB مطابقة لأنظمة الألعاب الشهيرة.`,
    price: 3450,
    oldPrice: 4200,
    category: "gaming",
    keywords: ["فأرة", "ماوس", "ألعاب", "RGB", "DPI"],
    stock: true,
    rating: 4.6,
    reviews: 312,
    featured: true,
    images: [
      { id: "p3i1", url: "https://images.unsplash.com/photo-1527864550417-726f3f186b8b?q=80&w=1200&auto=format&fit=crop", alt: "فأرة الألعاب" },
      { id: "p3i2", url: "https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?q=80&w=1200&auto=format&fit=crop", alt: "الإضاءة" },
      { id: "p3i3", url: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?q=80&w=1200&auto=format&fit=crop", alt: "الأزرار" },
      { id: "p3i4", url: "https://images.unsplash.com/photo-1564722891000-382b03e67fc8?q=80&w=1200&auto=format&fit=crop", alt: "في الاستخدام" },
    ],
  },
  {
    id: 4,
    name: "ساعة ذكية رياضية AMOLED",
    shortDescription: "ساعة ذكية بشاشة AMOLED، قلب، أكسجين، نوم، +50 رياضة، مقاومة للماء.",
    fullDescription: `ساعة ذكية رياضية احترافية بشاشة AMOLED بحجم 1.4 بوصة ووضوح 360×360 بكسل. تدعم أكثر من 50 وضع رياضي، وتقيس معدل ضربات القلب، الأكسجين في الدم، النوم، والإجهاد. البطارية تدوم حتى 14 يوماً. مقاومة للماء IP68. متوافقة مع هواتف أندرويد وآيفون.`,
    price: 12500,
    oldPrice: 15000,
    category: "wearables",
    keywords: ["ساعة", "ذكية", "رياضة", "AMOLED", "صحة"],
    stock: true,
    rating: 4.5,
    reviews: 174,
    featured: true,
    images: [
      { id: "p4i1", url: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=1200&auto=format&fit=crop", alt: "ساعة ذكية" },
      { id: "p4i2", url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop", alt: "على اليد" },
      { id: "p4i3", url: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?q=80&w=1200&auto=format&fit=crop", alt: "شاشة AMOLED" },
    ],
  },
  {
    id: 5,
    name: "سماعات لاسلكية مقبطة للأذنين ANC",
    shortDescription: "سماعات لاسلكية بتقنية إلغاء الضوضاء النشط ANC وبطارية 36 ساعة.",
    fullDescription: `سماعات لاسلكية عالية الجودة بتقنية إلغاء الضوضاء النشط ANC من الجيل الثاني. تعزز الموسيقى وتقلل من ضجيج المحيط بنسبة تصل إلى 95%. الصوت غني وقوي بونص ثقيل ونقاء عالٍ. البطارية تدوم حتى 36 ساعة مع تشغيل مستمر، مع شحن سريع USB-C. قابلة للطي بحجم صغير ومجهزة بحقيبة سفر أنيقة.`,
    price: 8900,
    oldPrice: 11500,
    category: "audio",
    keywords: ["سماعات", "لاسلكي", "ANC", "بلوتوث", "صوت"],
    stock: true,
    rating: 4.8,
    reviews: 421,
    featured: true,
    images: [
      { id: "p5i1", url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop", alt: "سماعات لاسلكية" },
      { id: "p5i2", url: "https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1200&auto=format&fit=crop", alt: "سماعة من الجانب" },
      { id: "p5i3", url: "https://images.unsplash.com/photo-1599669454699-248aa96b88d7?q=80&w=1200&auto=format&fit=crop", alt: "في الأذن" },
      { id: "p5i4", url: "https://images.unsplash.com/photo-1558756520-22cfe5d382ca?q=80&w=1200&auto=format&fit=crop", alt: "مع حقيبة" },
    ],
  },
  {
    id: 6,
    name: "لوحة مفاتيح ميكانيكية RGB ميكانيكية",
    shortDescription: "لوحة مفاتيح ميكانيكية بمفاتيح تكتيل أحمر وتصميم مائي RGB كامل.",
    fullDescription: `لوحة مفاتيح ميكانيكية 104 مفتاح مع مفاتيح ميكانيكية من الطراز الأحمر (Red Linear) لضربة هادئة وسلسة. الإضاءة RGB كاملة لكل مفتاح على حدة، مع 18 نمطاً للإضاءة قابلة للتخصيص من خلال البرنامج. الهيكل من الألومنيوم المقوى. كبل USB منفصل. متوافقة مع ويندوز، ماك، لينكس.`,
    price: 5600,
    oldPrice: 7200,
    category: "gaming",
    keywords: ["لوحة مفاتيح", "ميكانيكية", "RGB", "ألعاب", "كيبورد"],
    stock: true,
    rating: 4.6,
    reviews: 152,
    featured: false,
    images: [
      { id: "p6i1", url: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1200&auto=format&fit=crop", alt: "لوحة مفاتيح RGB" },
      { id: "p6i2", url: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?q=80&w=1200&auto=format&fit=crop", alt: "المفاتيح" },
      { id: "p6i3", url: "https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?q=80&w=1200&auto=format&fit=crop", alt: "الإضاءة" },
    ],
  },
  {
    id: 7,
    name: "حزمة المنتجات الذكية — دليل AI المطورين",
    shortDescription: "ملف رقمي شامل: كورس + قوالب برمجة الذكاء الاصطناعي باللغة العربية.",
    fullDescription: `حزمة رقمية شاملة للمطورين والمهتمين بالذكاء الاصطناعي باللغة العربية. تشمل: دليل 350 صفحة PDF، فيديوهات عملية، قوالب جاهزة لبناء تطبيقات AI، وأكثر من 50 مشروعاً مصغراً. يتم إرسال رابط التحميل فوراً بعد إتمام الطلب.`,
    price: 3500,
    category: "ai",
    keywords: ["ذكاء اصطناعي", "كورس", "رقمي", "برمجة", "عربي"],
    stock: true,
    rating: 4.9,
    reviews: 67,
    isDigital: true,
    digitalFile: { name: "FIXGO-AI-Pack.zip", size: "1.2 جيجابايت", maxDownloads: 3 },
    featured: false,
    images: [
      { id: "p7i1", url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop", alt: "حزمة ذكاء اصطناعي" },
      { id: "p7i2", url: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop", alt: "قوالب البرمجة" },
    ],
  },
  {
    id: 8,
    name: "لمبة ذكية WiFi RGB 16 مليون لون",
    shortDescription: "لمبة ذكية قابلة للتحكم من الهاتف، صوت، وجوجل أوسان وأمازون أليكسا.",
    fullDescription: `لمبة ذكية بتقنية WiFi تدعم 16 مليون لون بالإضافة إلى الأبيض الدافئ والبارد. تتحكم بها عبر تطبيق الهاتف، أو عبر الصوت مع مساعدات جوجل وأمازون أليكسا. قابلة لضبط السطوع والألوان، وجدولة التشغيل والانطفاء. الطاقة 9 واط تعادل 75 واط من المصابيح التقليدية.`,
    price: 1450,
    category: "smart-home",
    keywords: ["لمبة", "ذكية", "WiFi", "RGB", "منزل"],
    stock: true,
    rating: 4.2,
    reviews: 98,
    featured: false,
    images: [
      { id: "p8i1", url: "https://images.unsplash.com/photo-1558889278-bd3aa252f681?q=80&w=1200&auto=format&fit=crop", alt: "لمبة ذكية RGB" },
      { id: "p8i2", url: "https://images.unsplash.com/photo-1595079676339-1534801ad6ce?q=80&w=1200&auto=format&fit=crop", alt: "الألوان" },
      { id: "p8i3", url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop", alt: "في الاستخدام" },
    ],
  },
];

// Default coupons
export interface Coupon {
  code: string;
  percentage: number;
  valid: boolean;
}

export const INITIAL_COUPONS: Coupon[] = [
  { code: "FIXGO10", percentage: 10, valid: true },
  { code: "RAMADAN20", percentage: 20, valid: true },
];

// Order types
export type OrderStatus = "قيد المعالجة" | "تم الشحن" | "تم التسليم";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Customer {
  fullName: string;
  phone: string;
  email: string;
  wilayaCode: number;
  baladiya: string;
  address: string;
}

export interface Order {
  id: string;
  customer: Customer;
  items: CartItem[];
  payment: string;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}
