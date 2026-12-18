// =========================================================================
// إعدادات روابط التحميل والمنتجات - بروسوفت العربية للبرمجيات
// ضع رابط التحميل المباشر (GitHub Releases أو Google Drive) في خانة downloadUrl
// =========================================================================

window.PROSOFT_CONFIG = {
  brandAr: "بروسوفت العربية للبرمجيات",
  brandEn: "ProSoft Arabia For Software",
  whatsappDisplay: "0507341528",
  whatsappInternational: "966507341528", // الرقم بصيغة دولية لفتح واتساب ويب
  whatsappDefaultMessage: "السلام عليكم، أرغب في الاستفسار عن برامج بروسوفت العربية للبرمجيات والتجربة المجانية."
};

window.PROSOFT_PRODUCTS = [
  {
    id: "velkora-erp",
    name: "VELKORA ERP",
    subtitle: "برنامج محاسبي متكامل لإدارة المبيعات",
    category: "erp",
    categoryLabel: "المحاسبة والمبيعات",
    badge: "الأكثر طلباً",
    trialLabel: "تجربة مجانية",
    version: "v1.0",
    size: "54.2 MB",
    platform: "Windows 10 / 11",
    accentFrom: "#2563EB",
    accentTo: "#4F46E5",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>`,
    shortDesc: "نظام محاسبي وإداري متكامل لإدارة المبيعات والمشتريات والمخزون والفواتير الإلكترونية والتقارير المالية بدقة عالية.",
    fullDesc: "يوفّر نظام VELKORA ERP بيئة محاسبية احترافية تناسب المؤسسات والشركات التجارية؛ يشمل إدارة الفواتير الضريبية، نقاط البيع، حركات المخزون، حسابات العملاء والموردين، والأرباح والخسائر بواجهة عربية سهلة وسريعة.",
    highlights: ["فواتير ضريبية", "إدارة المخزون", "تقارير مالية"],
    screenshots: [
      "images/velkora-1.png",
      "images/velkora-2.png",
      "images/velkora-3.png",
      "images/velkora-4.png"
    ],
    features: [
      "إصدار فواتير المبيعات والمشتريات والمرتجعات بدعم كامل للضريبة والباركود",
      "متابعة المخزون والجرد الفوري وتنبيهات الحد الأدنى للأصناف",
      "إدارة حسابات العملاء والموردين والسندات والذمم المالية",
      "تقارير شاملة للأرباح والخسائر والمبيعات اليومية والشهرية",
      "صلاحيات مستخدمين متقدمة ونسخ احتياطي تلقائي لقاعدة البيانات",
      "يدعم الطباعة الحرارية وطباعة A4 بسهولة تامة"
    ],
    versions: [
      {
        label: "النسخة التجريبية المجانية — ملف التثبيت (Windows 64-bit)",
        version: "v1.0",
        size: "54.2 MB",
        sha256: "0fc3e4504aca2ab8b8cad41967c4aa69eb5f0ad62e65d48e9322956a388dd5bc",
        downloadUrl: "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/V1.0/VELKORA_ERP_Setup_v1.0.exe"
      }
    ]
  },
  {
    id: "smart-res-coffee",
    name: "Smart Res & Coffee",
    subtitle: "نظام إدارة المطاعم والكافيهات",
    category: "restaurant",
    categoryLabel: "المطاعم والكافيهات",
    badge: "نقاط بيع سريعة",
    trialLabel: "تجربة مجانية",
    version: "v1.0.8",
    size: "86.9 MB",
    platform: "Windows 10 / 11",
    accentFrom: "#EA580C",
    accentTo: "#F59E0B",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>`,
    shortDesc: "نظام كاشير وإدارة ذكي للمطاعم والكافيهات يدعم الطاولات، شاشات المطبخ، طلبات السفري والتوصيل وتقارير الورديات.",
    fullDesc: "صُمم Smart Res & Coffee لتسريع العمل داخل المطاعم والمقاهي؛ يتيح تسجيل الطلبات باللمس خلال ثوانٍ، تقسيم الفواتير، إرسال الطلبات تلقائياً لطابعات المطبخ والباريستا، ومتابعة تكاليف الأصناف وإغلاق الورديات بدقة.",
    highlights: ["شاشة لمس سريعة", "إدارة الطاولات", "طابعات المطبخ"],
    screenshots: [
      "images/smart-res-1.png",
      "images/smart-res-2.png",
      "images/smart-res-3.png"
    ],
    features: [
      "واجهة كاشير باللمس فائقة السرعة للمحلي والسفري والتوصيل",
      "إدارة مخطط الطاولات وحجزها ونقل الطلبات وتقسيم الفاتورة",
      "توجيه تلقائي للطلبات إلى طابعة المطبخ وطابعة الكافيه",
      "إدارة الإضافات والملاحظات والوجبات والعروض الترويجية",
      "تقارير الورديات (Shift Close) ومراقبة المبيعات والأصناف الأكثر طلباً",
      "يعمل بكفاءة عالية بدون الحاجة للإنترنت"
    ],
    versions: [
      {
        label: "النسخة التجريبية المجانية — ملف التثبيت (Windows 64-bit)",
        version: "v1.0.8",
        size: "86.9 MB",
        sha256: "0c8b32dbbce8b4f8b7af944f73f4f9be9fa8c8200fc47dcc86ee9929be562c0f",
        downloadUrl: "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/V1.0/Smart.Res.Coffee.POS.Setup.1.0.8.exe"
      }
    ]
  },
  {
    id: "nasg-tailoring",
    name: "NASG PRO",
    subtitle: "نظام إدارة محلات الخياطة الرجالية",
    category: "tailoring",
    categoryLabel: "الخياطة والمغاسل",
    badge: "متخصص",
    trialLabel: "تجربة مجانية",
    version: "v1.0",
    size: "107 MB",
    platform: "Windows 10 / 11",
    accentFrom: "#059669",
    accentTo: "#10B981",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/></svg>`,
    shortDesc: "نظام احترافي لإدارة محلات الخياطة الرجالية لحفظ مقاسات العملاء، تتبع التفصيل والأقمشة، ومواعيد التسليم بدقة.",
    fullDesc: "يُغنيك نظام NASG PRO عن الدفاتر الورقية في محلات الخياطة الرجالية؛ حيث يحفظ ملفاً كاملاً لمقاسات كل عميل، نوع القماش والتفصيل، العربون والمتبقي، وتاريخ التسليم مع طباعة كرت التفصيل للخياط وفاتورة أنيقة للعميل.",
    highlights: ["حفظ المقاسات", "مواعيد التسليم", "كرت للخياط"],
    screenshots: [
      "images/nasg-1.png",
      "images/nasg-2.png",
      "images/nasg-3.png"
    ],
    features: [
      "أرشفة كاملة لمقاسات العملاء والرجوع إليها فوراً برقم الجوال",
      "تسجيل تفاصيل الثوب (الياقة، الكبك، الجيب، نوع القماش واللون)",
      "طباعة فاتورة العميل وكرت العمل الخاص بالخياط بالباركود",
      "متابعة حالة الطلبات (قيد التفصيل، جاهز للتسليم، تم التسليم)",
      "إدارة العربون والمدفوعات المتبقية ومخزون الأقمشة",
      "تقارير يومية لإنتاج الخياطين والمبيعات والأرباح"
    ],
    versions: [
      {
        label: "النسخة التجريبية المجانية — ملف التثبيت (Windows 64-bit)",
        version: "v1.0",
        size: "107 MB",
        sha256: "6aef167c2dc0bb990bd0e2590868d84ecadb216ed25f68637358fb0ebec263f2",
        downloadUrl: "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/V1.0/Nasg.Pro.Setup.exe"
      }
    ]
  },
  {
    id: "nasag-pos-laundry",
    name: "Nasag Pos",
    subtitle: "نظام إدارة المغاسل الذكي",
    category: "tailoring",
    categoryLabel: "الخياطة والمغاسل",
    badge: "إدارة شاملة",
    trialLabel: "تجربة مجانية",
    version: "v1.0",
    size: "46.2 MB",
    platform: "Windows 10 / 11",
    accentFrom: "#0284C7",
    accentTo: "#06B6D4",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="20" x="3" y="2" rx="2"/><circle cx="12" cy="13" r="5"/><path d="M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5"/><path d="M7 6h.01"/><path d="M11 6h.01"/></svg>`,
    shortDesc: "نظام نقاط بيع متكامل لإدارة مغاسل الملابس؛ استلام وتسليم بالباركود، تسعير الغسيل والكي، وحسابات العملاء.",
    fullDesc: "صُمم Nasag Pos لتنظيم العمل اليومي في المغاسل بسهولة؛ يتيح تسجيل القطع وأنواع الخدمة (غسيل، كي، غسيل مستعجل، بخار)، طباعة ملصقات التتبع، ومتابعة الفواتير المدفوعة والآجلة وتقارير الإيرادات اليومية.",
    highlights: ["تتبع بالباركود", "غسيل وكي ومستعجل", "حسابات العملاء"],
    screenshots: [
      "images/nasag-1.png",
      "images/nasag-2.png",
      "images/nasag-3.png"
    ],
    features: [
      "استلام وتسليم الملابس بسرعة مع تحديد نوع الخدمة لكل قطعة",
      "دعم الغسيل العادي والمستعجل والكي والبطانيات والسجاد",
      "طباعة فواتير حرارية وملصقات ترقيم لمنع اختلاط الملابس",
      "متابعة الطلبات الجاهزة والمتأخرة والبحث السريع برقم الجوال",
      "إدارة الاشتراكات الشهرية وحسابات العملاء الآجلة",
      "تقارير يومية وشهرية للمبيعات والمصروفات وصافي الدخل"
    ],
    versions: [
      {
        label: "النسخة التجريبية المجانية — ملف التثبيت (Windows 64-bit)",
        version: "v1.0",
        size: "46.2 MB",
        sha256: "2d274b3cc5813a6f4464c4b9be48923222228c16f140c002b8f6280efa597051",
        downloadUrl: "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/V1.0/NASAG_POS_Setup.exe"
      }
    ]
  },
  {
    id: "spareflow",
    name: "SpareFlow",
    subtitle: "نظام إدارة محلات قطع غيار السيارات",
    category: "auto",
    categoryLabel: "قطع الغيار",
    badge: "بحث فائق السرعة",
    trialLabel: "تجربة مجانية",
    version: "v1.0.0",
    size: "58.2 MB",
    platform: "Windows 10 / 11",
    accentFrom: "#7C3AED",
    accentTo: "#6366F1",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    shortDesc: "نظام متكامل لمحلات قطع غيار السيارات؛ بحث فوري برقم القطعة والبدائل والموديل، مع إدارة المخزون والموردين.",
    fullDesc: "يمنحك SpareFlow سيطرة كاملة على مخزون قطع غيار السيارات؛ يدعم البحث السريع برقم القطعة الأصلي (OEM) والبدائل التجارية، تحديد موقع الرف، متابعة حسابات الورش والموردين، وإصدار فواتير المبيعات والمرتجعات بدقة.",
    highlights: ["رقم القطعة OEM", "القطع البديلة", "مواقع الرفوف"],
    screenshots: [
      "images/spareflow-1.png",
      "images/spareflow-2.png",
      "images/spareflow-3.png"
    ],
    features: [
      "بحث فوري برقم القطعة (Part Number) أو اسم السيارة والموديل والسنة",
      "ربط القطع الأصلية بالبدائل التجارية المتوافقة تلقائياً",
      "تحديد موقع القطعة داخل المستودع (رقم الرف والممر) لتسريع الصرف",
      "إدارة المبيعات النقدية والآجلة لورش الصيانة والشركات",
      "فواتير المشتريات ومتابعة أرصدة الموردين وتنبيهات النواقص",
      "تقارير دقيقة لحركة الأصناف الراكدة والأكثر مبيعاً والأرباح"
    ],
    versions: [
      {
        label: "النسخة التجريبية المجانية — ملف التثبيت (Windows 64-bit)",
        version: "v1.0.0",
        size: "58.2 MB",
        sha256: "cf0a7d64a0f0a9c2699f474efa52d101123e2032086300f311daf6cb0a2d8047",
        downloadUrl: "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/V1.0/SpareFlow-Setup-1.0.0.exe"
      }
    ]
  },
  {
    id: "anypc",
    name: "AnyPC",
    subtitle: "برنامج التحكم عن بُعد ونقل الملفات لنظام Windows",
    category: "remote",
    categoryLabel: "التحكم عن بُعد",
    badge: "جديد • مجاني",
    trialLabel: "تجربة مجانية",
    version: "v1.0",
    size: "60.4 MB",
    platform: "Windows 10 / 11",
    accentFrom: "#EF443B",
    accentTo: "#DC2626",
    iconSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="9 5 15 12 9 19 3 12 9 5"/><polygon points="16 7 21 12 16 17 11 12 16 7" fill="currentColor"/></svg>`,
    shortDesc: "أداة تحكم عن بُعد سريعة وآمنة؛ اتصل بأي جهاز Windows برقم من 9 خانات مع مدير ملفات ثنائي اللوحة.",
    fullDesc: "تطبيق AnyPC من تطوير بروسوفت العربية للبرمجيات للدعم الفني والوصول عن بُعد؛ يعمل مباشرة كملف واحد بدون تثبيت، يعرض رقماً فورياً من 9 أرقام، ويدعم التحكم الكامل بالشاشة والماوس والكيبورد، ومشاركة الحافظة، ونقل الملفات بالاتجاهين عبر اتصال مشفّر.",
    highlights: ["رقم فوري 9 خانات", "مدير ملفات بالاتجاهين", "اتصال مشفّر TLS"],
    screenshots: [],
    features: [
      "يعمل فوراً بدون تثبيت ويعرض معرّفاً دائماً من 9 أرقام للاتصال السريع",
      "بث مباشر للشاشة مع إمكانية اختيار الجودة (سريع / متوازن / عالي)",
      "تحكم كامل بالماوس ولوحة المفاتيح واختصارات النظام",
      "مدير ملفات ثنائي اللوحة (File Manager) لرفع وتنزيل الملفات بالاتجاهين",
      "نافذة قبول/رفض مع التحكم بالصلاحيات ودعم كلمة مرور الوصول التلقائي",
      "اتصال سحابي مشفّر بالكامل (WSS / TLS) يعمل من أي شبكة في العالم"
    ],
    versions: [
      {
        label: "نسخة Windows المحمولة (AnyPC.exe — 64-bit)",
        version: "v1.0",
        size: "60.4 MB",
        sha256: "ce8839a98c42bd20c2c5a34be28ae4780df0a0084efa7a0577f23a86bbda25ad",
        downloadUrl: "https://github.com/gamer0140/ProSoft-Arabia-v1.0/releases/download/V1.0/AnyPC.exe"
      }
    ]
  }
];

// Deep-freeze configuration & product catalog to prevent runtime tampering
(function lockCatalog() {
  function deepFreeze(obj) {
    if (!obj || typeof obj !== "object") return obj;
    Object.freeze(obj);
    Object.getOwnPropertyNames(obj).forEach((prop) => {
      deepFreeze(obj[prop]);
    });
    return obj;
  }

  const frozenCfg = deepFreeze(window.PROSOFT_CONFIG);
  const frozenProducts = deepFreeze(window.PROSOFT_PRODUCTS);

  Object.defineProperty(window, "PROSOFT_CONFIG", {
    value: frozenCfg,
    writable: false,
    configurable: false
  });
  Object.defineProperty(window, "PROSOFT_PRODUCTS", {
    value: frozenProducts,
    writable: false,
    configurable: false
  });
})();
