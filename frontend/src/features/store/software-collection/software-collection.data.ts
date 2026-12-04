import type {
  SoftwareCollectionProduct,
  SoftwareLaunchPricing,
  SoftwarePricingOption,
} from './software-collection.types';

function createStandardPricingOptions(
  productName: string,
  launchPricing: SoftwareLaunchPricing,
): SoftwarePricingOption[] {
  const origFormatted = launchPricing.originalAmount.toLocaleString('en-US');
  const launchFormatted = launchPricing.launchAmount.toLocaleString('en-US');

  return [
    {
      model: 'MONTHLY_SAAS',
      deliveryType: 'SAAS',
      title: {
        ar: 'اشتراك SaaS شهري',
        en: 'Monthly SaaS Access',
      },
      subtitle: {
        ar: 'تشغيل سحابي مستضاف بمرونة شهرية بدون التزام سنوي',
        en: 'Hosted cloud access with flexible monthly billing terms',
      },
      priceDisplay: {
        ar: 'قريباً — متاح عبر عرض سعر مخصص',
        en: 'Coming soon — Custom Quote',
      },
      ctaLabel: {
        ar: 'اطلب تسعير الاشتراك الشهري',
        en: 'Request Monthly Pricing',
      },
      highlights: [
        {
          ar: `وصول مستضاف لنظام ${productName} حسب نطاق التعاقد المتفق عليه`,
          en: `Hosted access to ${productName} based on agreed deployment scope`,
        },
        {
          ar: 'إعداد مبدئي للبيئة وتخصيص الإعدادات الأساسية عند الاتفاق',
          en: 'Initial environment onboarding and baseline setup upon agreement',
        },
        {
          ar: 'شروط الاستضافة والتحديثات والتجديد تُحدد بوضوح في عرض السعر الرسمي',
          en: 'Hosting, update scope, and renewal terms confirmed in the official quote',
        },
      ],
      transparencyNote: {
        ar: 'الاشتراكات الشهرية والسنوية الآلية غير مفعّلة حاليًا؛ يتم التسعير والاتفاق عبر طلب عرض سعر رسمي أو واتساب.',
        en: 'Automated monthly/annual subscriptions are not active yet; pricing and onboarding are confirmed via official quote or WhatsApp.',
      },
    },
    {
      model: 'ANNUAL_SAAS',
      deliveryType: 'SAAS',
      badge: {
        ar: 'حسب الطلب',
        en: 'On Request',
      },
      title: {
        ar: 'اشتراك SaaS سنوي',
        en: 'Annual SaaS Access',
      },
      subtitle: {
        ar: 'خطة تشغيل سنوية مستقرة للشركات والمراكز ذات النشاط المستمر',
        en: 'Annual hosted plan tailored for continuous business operations',
      },
      priceDisplay: {
        ar: 'قريباً — متاح عبر عرض سعر مخصص',
        en: 'Coming soon — Custom Quote',
      },
      ctaLabel: {
        ar: 'اطلب تسعير الاشتراك السنوي',
        en: 'Request Annual Pricing',
      },
      highlights: [
        {
          ar: `تشغيل مستضاف لنظام ${productName} بعقد سنوي واضح`,
          en: `Hosted deployment of ${productName} under a clear annual agreement`,
        },
        {
          ar: 'تحديد عدد المستخدمين والفروع وسعة البيانات ضمن عرض السعر المخصص',
          en: 'User seats, branch limits, and data capacity scoped in your custom quote',
        },
        {
          ar: 'تأكيد نطاق التحديثات والدعم الفني كتابيًا قبل بدء التشغيل',
          en: 'Update cadence and technical support terms confirmed in writing before kickoff',
        },
      ],
      transparencyNote: {
        ar: 'لا يوجد تحصيل تلقائي للاشتراكات حاليًا؛ يتواصل معك فريق FiveCode لتأكيد المواصفات والسعر النهائي.',
        en: 'No automated recurring billing is charged online yet; the FiveCode team confirms specifications and final pricing directly.',
      },
    },
    {
      model: 'LIFETIME_SOURCE_CODE',
      deliveryType: 'SOURCE_CODE',
      featured: true,
      badge: {
        ar: `سعر الإطلاق • وفر ${launchPricing.discountPercent}%`,
        en: `Launch Price • Save ${launchPricing.discountPercent}%`,
      },
      title: {
        ar: 'رخصة الكود المصدري مدى الحياة',
        en: 'Lifetime Source Code License',
      },
      subtitle: {
        ar: 'امتلاك رخصة استخدام واستضافة ذاتية كاملة على خوادمك الخاصة',
        en: 'One-time licensed acquisition for full self-hosting on your own infrastructure',
      },
      priceDisplay: {
        ar: `${launchFormatted} ج.م (بدلاً من ${origFormatted} ج.م)`,
        en: `${launchFormatted} EGP (was ${origFormatted} EGP)`,
      },
      ctaLabel: {
        ar: 'اطلب رخصة الكود المصدري الآن',
        en: 'Request Source Code License',
      },
      highlights: [
        {
          ar: `سعر إطلاق حصري لمرة واحدة (${launchFormatted} ج.م) بدلاً من ${origFormatted} ج.م`,
          en: `One-time launch price (${launchFormatted} EGP) instead of ${origFormatted} EGP`,
        },
        {
          ar: 'إمكانية الاستضافة الذاتية (Self-Hosting) والتحكم الكامل في بياناتك وبنيتك التحتية',
          en: 'Designed for self-hosting with full control over your own servers and data',
        },
        {
          ar: 'تأكيد نطاق التركيب والتخصيص والتسليم كتابياً عبر عرض السعر وواتساب',
          en: 'Installation, customization, and delivery scope confirmed via official quote & WhatsApp',
        },
      ],
      transparencyNote: {
        ar: 'يعمل هذا النظام حالياً بنظام عرض السعر (CUSTOM_QUOTE) لتأكيد متطلبات التشغيل والتسليم قبل الدفع.',
        en: 'Currently offered via CUSTOM_QUOTE to confirm deployment & delivery scope before payment.',
      },
    },
  ];
}

export const SOFTWARE_COLLECTION_PRODUCTS: SoftwareCollectionProduct[] = [
  {
    id: 'fivecode-pharmapro',
    slug: 'pharmapro',
    name: 'PharmaPro',
    arabicName: 'فارما برو — نظام إدارة الصيدليات',
    category: {
      ar: 'نظام إدارة الصيدليات',
      en: 'Pharmacy Management System',
    },
    categorySlug: 'pharmacy-management',
    availabilityStatus: 'CONCEPTUAL_PREVIEW_QUOTE_ONLY',
    availabilityBadge: {
      ar: 'معاينة تصميمية • متاح لطلب عرض سعر',
      en: 'Conceptual Preview • Available for Quote',
    },
    tagline: {
      ar: 'دقة صيدلانية في إدارة المخزون وتواريخ الصلاحية ونقاط البيع',
      en: 'Clinical precision for medicine inventory, expiry tracking, and fast POS',
    },
    shortDescription: {
      ar: 'حل برمجي حديث لإدارة عمليات الصيدليات، تتبع مخزون الأدوية وتواريخ الانتهاء، نقاط البيع السريعة، والموردين بتقارير واضحة.',
      en: 'A modern pharmacy management solution for operations, medicine stock, expiry alerts, point of sale, and supplier workflows.',
    },
    fullDescription: {
      ar: 'صُمم PharmaPro كمنظومة متكاملة لمساعدة الصيدليات المستقلة وسلاسل الصيدليات على ضبط حركة الدواء بدقة عالية. يجمع التصور المعماري للنظام بين واجهة نقاط بيع سريعة تدعم العمل اليومي المكثف، وتتبع دقيق لتشغيلات الأدوية وتواريخ الصلاحية، وإدارة المشتريات والموردين، مع لوحة مؤشرات تساعد الإدارة على تقليل الهدر وضمان توفر الأصناف الأساسية.',
      en: 'PharmaPro is architected to help independent pharmacies and pharmacy chains maintain tight control over medication movement. The solution concept unites a high-speed Point of Sale counter with batch-level expiry monitoring, supplier purchasing workflows, and clear operational analytics to reduce waste and prevent stockouts.',
    },
    heroHeadline: {
      ar: 'تحكم كامل في صيدليتك من المخزون حتى نقطة البيع',
      en: 'Complete Operational Control from Medicine Shelf to POS Counter',
    },
    heroSubheadline: {
      ar: 'إدارة ذكية للأدوية، تنبيهات مبكرة لتواريخ الصلاحية، متابعة الموردين، وتقارير مبيعات فورية في واجهة صيدلانية منظمة.',
      en: 'Structured medicine inventory, proactive expiry alerts, supplier purchasing, and real-time sales visibility in a clean clinical interface.',
    },
    previewDisclaimer: {
      ar: 'ملاحظة شفافة: الواجهات والصور المعروضة تمثل معاينة تصميمية وتصورية للنظام (Conceptual UI Preview) ولا توجد نسخة تجريبية حية (Live Demo) مفعلة حاليًا.',
      en: 'Transparency notice: The visuals shown are conceptual UI previews of the planned software architecture. A live interactive demo is not currently available.',
    },
    theme: {
      layoutVariant: 'clinical-grid',
      primaryHex: '#0284C7',
      secondaryHex: '#0D9488',
      accentHex: '#38BDF8',
      heroGlowClass: 'from-sky-500/20 via-teal-500/10 to-transparent',
      badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
      accentTextClass: 'text-sky-400',
      accentBorderClass: 'border-sky-500/35',
      accentBgSoftClass: 'bg-sky-500/10',
      ctaButtonClass: 'bg-sky-500 hover:bg-sky-400 text-slate-950 font-black',
      cardHoverBorderClass: 'hover:border-sky-400/60',
    },
    assets: {
      hero: '/images/fivestore/pharmapro/hero.webp',
      thumbnail: '/images/fivestore/pharmapro/thumbnail.webp',
      dashboardMockup: '/images/fivestore/pharmapro/dashboard-mockup.webp',
      featuresShowcase: '/images/fivestore/pharmapro/features-showcase.webp',
      alt: {
        hero: {
          ar: 'معاينة تصميمية رئيسية لنظام PharmaPro لإدارة الصيدليات',
          en: 'PharmaPro pharmacy management system hero conceptual preview',
        },
        thumbnail: {
          ar: 'غلاف منتج PharmaPro لإدارة الصيدليات والمخزون الدوائي',
          en: 'PharmaPro pharmacy management system card thumbnail',
        },
        dashboardMockup: {
          ar: 'تصور تصميمي للوحة تحكم PharmaPro لمراقبة المخزون وتواريخ الصلاحية والمبيعات',
          en: 'Conceptual dashboard UI preview for PharmaPro inventory, expiry alerts, and POS sales',
        },
        featuresShowcase: {
          ar: 'عرض مرئي لأهم وحدات PharmaPro: المخزون، الصلاحية، نقاط البيع، والموردين',
          en: 'Visual features showcase for PharmaPro inventory, expiry tracking, POS, and suppliers',
        },
      },
    },
    highlights: [
      { ar: 'تتبع تواريخ الصلاحية والتشغيلات', en: 'Batch & Expiry Date Tracking' },
      { ar: 'نقطة بيع سريعة (POS)', en: 'Fast Pharmacy POS' },
      { ar: 'تنبيهات النواقص والموردين', en: 'Low-Stock & Supplier Control' },
    ],
    benefits: [
      {
        title: { ar: 'تقليل خسائر انتهاء الصلاحية', en: 'Reduce Expiry Write-Offs' },
        description: {
          ar: 'تنبيهات استباقية للأصناف القريبة من الانتهاء لتمكين الفريق من تدوير المخزون قبل فقدان قيمته.',
          en: 'Early alerts on approaching expiry batches help teams rotate inventory before stock becomes unsellable.',
        },
      },
      {
        title: { ar: 'سرعة في خدمة المريض عند الكاشير', en: 'Faster Counter Checkout' },
        description: {
          ar: 'تدفق بيع منظم يقلل خطوات البحث وإصدار الفاتورة خلال ساعات الذروة داخل الصيدلية.',
          en: 'Streamlined POS lookup and billing reduce counter wait times during peak pharmacy hours.',
        },
      },
      {
        title: { ar: 'قرارات شراء مبنية على بيانات حقيقية', en: 'Data-Backed Restocking' },
        description: {
          ar: 'متابعة معدلات السحب والموردين تمنحك رؤية دقيقة لطلبات الشراء وتمنع تجميد السيولة.',
          en: 'Clear visibility into fast-moving items and supplier orders prevents overstocking and shortages.',
        },
      },
      {
        title: { ar: 'مرونة التوسع حسب حجم النشاط', en: 'Built to Scale with Your Pharmacy' },
        description: {
          ar: 'مناسب للصيدلية المستقلة وقابل للتخصيص وفق احتياجات الفروع المتعددة عند الاتفاق.',
          en: 'Suitable for single-location pharmacies and adaptable to multi-branch operational workflows.',
        },
      },
    ],
    features: [
      {
        id: 'medicine-inventory',
        icon: 'pill',
        title: { ar: 'إدارة مخزون الأدوية', en: 'Medicine Inventory Management' },
        description: {
          ar: 'تنظيم شامل للأصناف والكميات والبدائل وحركة الوارد والمنصرف بدقة لحظية.',
          en: 'Structured tracking of medications, stock levels, categories, and incoming/outgoing quantities.',
        },
      },
      {
        id: 'expiry-tracking',
        icon: 'calendar-clock',
        title: { ar: 'تتبع تواريخ الصلاحية', en: 'Expiry Date Tracking' },
        description: {
          ar: 'مراقبة مواعيد الانتهاء حسب كل تشغيلة مع تنبيهات مبكرة قبل نفاد المدة.',
          en: 'Batch-level expiration monitoring with early warning indicators for near-expiry stock.',
        },
      },
      {
        id: 'pharmacy-pos',
        icon: 'scan-barcode',
        title: { ar: 'نقطة البيع السريعة (POS)', en: 'Point of Sale (POS)' },
        description: {
          ar: 'واجهة بيع مخصصة للصيدليات لإتمام الفواتير والبحث السريع عن الأصناف.',
          en: 'Dedicated counter billing interface designed for rapid item search and receipt creation.',
        },
      },
      {
        id: 'supplier-management',
        icon: 'truck',
        title: { ar: 'إدارة الموردين وشركات التوزيع', en: 'Supplier Management' },
        description: {
          ar: 'سجل موحد للموردين وفواتير التوريد ومتابعة المستحقات ومواعيد التسليم.',
          en: 'Centralized supplier directory, supply history, and distributor follow-up workflows.',
        },
      },
      {
        id: 'low-stock-alerts',
        icon: 'bell-ring',
        title: { ar: 'تنبيهات انخفاض المخزون', en: 'Low-Stock Alerts' },
        description: {
          ar: 'إشعارات تلقائية عند وصول أي صنف إلى حد إعادة الطلب لضمان عدم انقطاع الدواء.',
          en: 'Proactive reorder-threshold alerts so essential medications never run out unexpectedly.',
        },
      },
      {
        id: 'sales-reports',
        icon: 'bar-chart',
        title: { ar: 'تقارير المبيعات والأرباح', en: 'Sales Reports' },
        description: {
          ar: 'ملخصات يومية وشهرية للمبيعات والأصناف الأكثر حركة وهوامش التشغيل.',
          en: 'Daily and periodic breakdowns of revenue, top-selling items, and counter performance.',
        },
      },
      {
        id: 'purchase-management',
        icon: 'shopping-bag',
        title: { ar: 'إدارة المشتريات والطلبيات', en: 'Purchase Management' },
        description: {
          ar: 'إنشاء أوامر الشراء ومطابقة الكميات المستلمة مع فواتير الموردين بسهولة.',
          en: 'Create purchase orders and reconcile received batches against supplier invoices.',
        },
      },
      {
        id: 'performance-overview',
        icon: 'activity',
        title: { ar: 'نظرة شاملة على أداء الصيدلية', en: 'Pharmacy Performance Overview' },
        description: {
          ar: 'لوحة مؤشرات تنفيذية تجمع صحة المخزون وحركة المبيعات والتنبيهات الحرجة في شاشة واحدة.',
          en: 'Executive KPI overview unifying stock health, counter revenue, and operational alerts.',
        },
      },
    ],
    targetAudience: [
      { ar: 'الصيدليات المستقلة الباحثة عن تنظيم احترافي للمخزون والمبيعات', en: 'Independent pharmacies seeking structured inventory and POS workflows' },
      { ar: 'سلاسل الصيدليات ومجموعات الإدارة الصيدلانية', en: 'Pharmacy chains and multi-branch healthcare operators' },
      { ar: 'مديرو ومشغلو الصيدليات الراغبون في تقليل الهدر ومتابعة الموردين', en: 'Pharmacy managers focused on minimizing expiry loss and optimizing procurement' },
    ],
    requirements: [
      { ar: 'لخيار SaaS: متصفح ويب حديث واتصال إنترنت مستقر (تُؤكد التفاصيل ضمن عرض السعر)', en: 'For SaaS access: modern web browser and reliable internet connection (confirmed in quote)' },
      { ar: 'لخيار الكود المصدري: بيئة استضافة ذاتية (خادم ويب + قاعدة بيانات) يتم تحديد متطلباتها الدقيقة عند التعاقد', en: 'For Source Code license: self-hosted web server and database environment specified upon contracting' },
      { ar: 'توافق أجهزة الباركود والطابعات الحرارية يُحدد ويُختبر حسب الأجهزة المستخدمة في الصيدلية', en: 'Barcode scanner and thermal printer compatibility scoped according to your pharmacy hardware' },
    ],
    launchPricing: {
      currency: 'EGP',
      originalAmount: 15000,
      launchAmount: 12000,
      discountPercent: 20,
    },
    pricingOptions: createStandardPricingOptions('PharmaPro', {
      currency: 'EGP',
      originalAmount: 15000,
      launchAmount: 12000,
      discountPercent: 20,
    }),
    faq: [
      {
        question: { ar: 'هل يتوفر رابط تجربة حية (Live Demo) لنظام PharmaPro الآن؟', en: 'Is a live interactive demo of PharmaPro available right now?' },
        answer: {
          ar: 'حاليًا المعروض هو التصميم التصوري والهيكلة التسويقية للنظام فقط، ولا توجد نسخة تجريبية حية مفعلة. يمكنك طلب عرض سعر ومناقشة خطة التنفيذ والتخصيص مباشرة معنا.',
          en: 'Currently we present the conceptual design and product specification only, without an active live demo. You can request a quote to discuss implementation timelines and customization.',
        },
      },
      {
        question: { ar: 'ما الفرق بين الاشتراك السحابي (SaaS) ورخصة الكود المصدري مدى الحياة؟', en: 'What is the difference between SaaS access and the Lifetime Source Code license?' },
        answer: {
          ar: 'الاشتراك السحابي يمنحك وصولاً مستضافًا بنظام شهري أو سنوي وفق شروط التعاقد، بينما تتيح رخصة الكود المصدري شراءً لمرة واحدة لاستضافة النظام ذاتيًا على خوادمك وفق شروط الترخيص المتفق عليها.',
          en: 'SaaS provides hosted access on a monthly or annual basis per agreement, while the Lifetime Source Code license is a one-time acquisition intended for self-hosting on your own infrastructure.',
        },
      },
      {
        question: { ar: 'كيف يتم تحديد السعر النهائي لنظام PharmaPro؟', en: 'How is final pricing determined for PharmaPro?' },
        answer: {
          ar: 'يتم تحديد السعر بناءً على نموذج التعاقد المطلوب (شهري، سنوي، أو كود مصدري) وعدد الفروع وأي تخصيصات مطلوبة، وذلك عبر عرض سعر رسمي يُرسل لك بعد مراجعة طلبك.',
          en: 'Pricing depends on your chosen model (Monthly SaaS, Annual SaaS, or Lifetime Source Code), branch count, and customization scope, confirmed in an official quote.',
        },
      },
      {
        question: { ar: 'هل يدعم النظام اللغة العربية والاتجاه من اليمين إلى اليسار؟', en: 'Will the system support Arabic RTL interfaces?' },
        answer: {
          ar: 'نعم، تم تصميم الهوية وتجربة الاستخدام لتدعم الواجهة العربية (RTL) والإنجليزية (LTR) بشكل منظم وواضح.',
          en: 'Yes, the product architecture and UI design are planned to support both Arabic RTL and English LTR workflows cleanly.',
        },
      },
    ],
    seo: {
      title: {
        ar: 'PharmaPro — نظام إدارة الصيدليات والمخزون ونقاط البيع',
        en: 'PharmaPro — Pharmacy Management System',
      },
      description: {
        ar: 'اكتشف PharmaPro لإدارة الصيدليات: تتبع مخزون الأدوية وتواريخ الصلاحية، نقاط البيع POS، الموردين، وتقارير المبيعات بخيارات SaaS أو رخصة الكود المصدري.',
        en: 'Explore PharmaPro pharmacy management software: medicine inventory, expiry tracking, POS, supplier management, and sales reports with SaaS or source-code options.',
      },
      keywords: [
        'PharmaPro',
        'نظام إدارة الصيدليات',
        'برنامج صيدليات',
        'Pharmacy Management System',
        'FiveCode Store',
      ],
    },
  },
  {
    id: 'fivecode-clinicflow',
    slug: 'clinicflow',
    name: 'ClinicFlow',
    arabicName: 'كلينيك فلو — نظام إدارة العيادات',
    category: {
      ar: 'نظام إدارة العيادات',
      en: 'Clinic Management System',
    },
    categorySlug: 'clinic-management',
    availabilityStatus: 'CONCEPTUAL_PREVIEW_QUOTE_ONLY',
    availabilityBadge: {
      ar: 'معاينة تصميمية • متاح لطلب عرض سعر',
      en: 'Conceptual Preview • Available for Quote',
    },
    tagline: {
      ar: 'تجربة هادئة ومنظمة لإدارة المرضى وجدولة المواعيد وسير العمل الطبي',
      en: 'Calm, structured administration for patients, appointments, doctors, and clinic billing',
    },
    shortDescription: {
      ar: 'منصة إدارة عيادات ومراكز طبية لتنظيم ملفات المرضى، جدولة المواعيد، إدارة الأطباء، الفواتير، ومتابعة الزيارات بسلاسة.',
      en: 'A clinic administration and patient management solution covering scheduling, doctor workflows, medical records overview, and billing.',
    },
    fullDescription: {
      ar: 'يقدم ClinicFlow تصورًا عصريًا وهادئًا لإدارة العيادات الخاصة والمراكز الطبية المتخصصة. يركز التصميم على تقليل الفوضى الإدارية في مكتب الاستقبال عبر جدول مواعيد واضح، وملفات منظمة للمرضى وسجل الزيارات، وتنسيق مرن بين الأطباء والإدارة المالية، بما يمنح العيادة مظهرًا احترافيًا وكفاءة تشغيلية أعلى.',
      en: 'ClinicFlow delivers a serene, high-trust approach to managing private clinics and specialty medical centers. Its design eliminates front-desk friction through a clear appointment calendar, structured patient visit histories, doctor scheduling, and transparent clinic billing analytics.',
    },
    heroHeadline: {
      ar: 'نظّم عيادتك وارتقِ بتجربة المريض من أول حجز حتى المتابعة',
      en: 'Streamline Your Clinic and Elevate Patient Experience at Every Visit',
    },
    heroSubheadline: {
      ar: 'جدولة مواعيد دقيقة، ملفات مرضى مرتبة، تنسيق جداول الأطباء، ومتابعة فواتير العيادة في واجهة طبية هادئة وموثوقة.',
      en: 'Effortless appointment scheduling, organized patient files, doctor availability coordination, and clinic billing in one calm medical workspace.',
    },
    previewDisclaimer: {
      ar: 'ملاحظة شفافة: الواجهات والصور المعروضة تمثل معاينة تصميمية وتصورية للنظام (Conceptual UI Preview) ولا توجد نسخة تجريبية حية (Live Demo) مفعلة حاليًا.',
      en: 'Transparency notice: The visuals shown are conceptual UI previews of the planned software architecture. A live interactive demo is not currently available.',
    },
    theme: {
      layoutVariant: 'editorial-care',
      primaryHex: '#2563EB',
      secondaryHex: '#06B6D4',
      accentHex: '#22D3EE',
      heroGlowClass: 'from-blue-600/20 via-cyan-500/10 to-transparent',
      badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
      accentTextClass: 'text-cyan-400',
      accentBorderClass: 'border-cyan-500/35',
      accentBgSoftClass: 'bg-cyan-500/10',
      ctaButtonClass: 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-black',
      cardHoverBorderClass: 'hover:border-cyan-400/60',
    },
    assets: {
      hero: '/images/fivestore/clinicflow/hero.webp',
      thumbnail: '/images/fivestore/clinicflow/thumbnail.webp',
      dashboardMockup: '/images/fivestore/clinicflow/dashboard-mockup.webp',
      featuresShowcase: '/images/fivestore/clinicflow/features-showcase.webp',
      alt: {
        hero: {
          ar: 'معاينة تصميمية رئيسية لنظام ClinicFlow لإدارة العيادات والمواعيد',
          en: 'ClinicFlow clinic management system hero conceptual preview',
        },
        thumbnail: {
          ar: 'غلاف منتج ClinicFlow لإدارة العيادات والمرضى',
          en: 'ClinicFlow clinic management system card thumbnail',
        },
        dashboardMockup: {
          ar: 'تصور تصميمي للوحة تحكم ClinicFlow لجدولة المواعيد وملفات المرضى والفواتير',
          en: 'Conceptual dashboard UI preview for ClinicFlow appointment calendar and patient queue',
        },
        featuresShowcase: {
          ar: 'عرض مرئي لمميزات ClinicFlow: المرضى، المواعيد، سجل الزيارات، وتحليلات العيادة',
          en: 'Visual features showcase for ClinicFlow patient profiles, scheduling, visit history, and analytics',
        },
      },
    },
    highlights: [
      { ar: 'جدولة المواعيد وقائمة الانتظار', en: 'Smart Appointment Scheduling' },
      { ar: 'ملفات المرضى وسجل الزيارات', en: 'Patient Records & Visit History' },
      { ar: 'فواتير وتحليلات العيادة', en: 'Clinic Billing & Analytics' },
    ],
    benefits: [
      {
        title: { ar: 'تنظيم الاستقبال وتقليل التداخل', en: 'Eliminate Scheduling Conflicts' },
        description: {
          ar: 'تقويم واضح لحجوزات الأطباء يقلل أخطاء الحجز المزدوج وينظم أوقات انتظار المرضى.',
          en: 'Visual doctor timelines prevent double-booking and keep patient waiting rooms running smoothly.',
        },
      },
      {
        title: { ar: 'وصول سريع لتاريخ الزيارات', en: 'Instant Access to Visit Context' },
        description: {
          ar: 'عرض مرتب لبيانات المريض وسجل زياراته السابقة يساعد الطبيب على تقديم متابعة أدق.',
          en: 'Clean chronological visit histories give doctors immediate context during every consultation.',
        },
      },
      {
        title: { ar: 'وضوح مالي لإيرادات العيادة', en: 'Transparent Clinic Billing' },
        description: {
          ar: 'متابعة رسوم الكشوفات والخدمات الطبية وتقارير الأداء المالي دون تعقيد محاسبي.',
          en: 'Track consultation fees, medical services, and daily revenue summaries without spreadsheet chaos.',
        },
      },
      {
        title: { ar: 'واجهة طبية مريحة وسهلة التعلم', en: 'Calm, Intuitive Front-Desk UX' },
        description: {
          ar: 'تصميم هادئ يسهل تدريب موظفي الاستقبال والطاقم الإداري على استخدامه بسرعة.',
          en: 'Clean visual hierarchy makes onboarding receptionists and clinic staff fast and stress-free.',
        },
      },
    ],
    features: [
      {
        id: 'patient-management',
        icon: 'users',
        title: { ar: 'إدارة ملفات المرضى', en: 'Patient Management' },
        description: {
          ar: 'سجل مركزي منظم لبيانات المرضى ووسائل التواصل وملاحظات الاستقبال.',
          en: 'Centralized patient directory with contact details, visit summaries, and reception notes.',
        },
      },
      {
        id: 'appointment-scheduling',
        icon: 'calendar-days',
        title: { ar: 'جدولة المواعيد الذكية', en: 'Appointment Scheduling' },
        description: {
          ar: 'تقويم يومي وأسبوعي مرن لتنظيم الحجوزات وتأكيد المواعيد وإعادة جدولتها.',
          en: 'Flexible daily and weekly booking calendar for scheduling, confirmations, and rescheduling.',
        },
      },
      {
        id: 'doctor-management',
        icon: 'stethoscope',
        title: { ar: 'إدارة الأطباء والتخصصات', en: 'Doctor Management' },
        description: {
          ar: 'تحديد ساعات عمل كل طبيب وتوزيع المواعيد حسب التخصص والعيادة.',
          en: 'Configure doctor schedules, specialties, and room or clinic availability slots.',
        },
      },
      {
        id: 'medical-records',
        icon: 'file-heart',
        title: { ar: 'نظرة منظمة على السجلات الطبية', en: 'Medical Records Overview' },
        description: {
          ar: 'توثيق منظم لملاحظات الزيارة والتشخيصات والملفات المرفقة لكل مريض.',
          en: 'Structured overview of consultation notes, diagnoses, and visit summaries per patient.',
        },
      },
      {
        id: 'billing-management',
        icon: 'receipt',
        title: { ar: 'إدارة الفواتير والمدفوعات', en: 'Billing Management' },
        description: {
          ar: 'إصدار فواتير الكشوفات والإجراءات الطبية ومتابعة المدفوع والمتبقي بوضوح.',
          en: 'Generate consultation and procedure invoices while tracking paid and pending balances.',
        },
      },
      {
        id: 'clinic-analytics',
        icon: 'bar-chart',
        title: { ar: 'تحليلات أداء العيادة', en: 'Clinic Analytics' },
        description: {
          ar: 'مؤشرات واضحة لمعدل الزيارات والالتزام بالمواعيد وإيرادات العيادة الدورية.',
          en: 'Clear dashboards for visit volume, appointment attendance, and clinic revenue trends.',
        },
      },
      {
        id: 'visit-history',
        icon: 'clipboard-list',
        title: { ar: 'سجل الزيارات المتسلسل', en: 'Visit History' },
        description: {
          ar: 'خط زمني متكامل لكل زيارات المريض السابقة لسهولة المراجعة والمتابعة.',
          en: 'Chronological patient visit timeline for effortless follow-up and continuity of care.',
        },
      },
      {
        id: 'admin-dashboard',
        icon: 'layout-dashboard',
        title: { ar: 'لوحة تحكم إدارية موحدة', en: 'Administrative Dashboard' },
        description: {
          ar: 'متابعة يومية شاملة لمواعيد اليوم وحالة الانتظار والملخص المالي من شاشة واحدة.',
          en: 'Unified administrative overview of today’s schedule, patient queue, and daily totals.',
        },
      },
    ],
    targetAudience: [
      { ar: 'العيادات الخاصة بمختلف التخصصات الطبية', en: 'Private medical clinics across outpatient specialties' },
      { ar: 'المراكز الطبية متعددة الأطباء والتخصصات', en: 'Multi-doctor medical centers and polyclinics' },
      { ar: 'مديرو العيادات وفرق الاستقبال الباحثون عن نظام مرتب وسهل', en: 'Healthcare administrators and reception teams seeking structured workflows' },
    ],
    requirements: [
      { ar: 'لخيار SaaS: متصفح ويب حديث واتصال إنترنت مستقر (تُؤكد التفاصيل ضمن عرض السعر)', en: 'For SaaS access: modern web browser and stable internet connection (confirmed in quote)' },
      { ar: 'لخيار الكود المصدري: استضافة ذاتية آمنة مع قاعدة بيانات يتم توضيح متطلباتها عند الاتفاق', en: 'For Source Code license: secure self-hosted server and database stack defined upon agreement' },
      { ar: 'متطلبات الخصوصية المحلية وحفظ السجلات تُراعى وفق سياسات العيادة عند التخصيص', en: 'Local clinic privacy and record-retention policies are aligned during implementation scoping' },
    ],
    launchPricing: {
      currency: 'EGP',
      originalAmount: 14000,
      launchAmount: 11000,
      discountPercent: 21,
    },
    pricingOptions: createStandardPricingOptions('ClinicFlow', {
      currency: 'EGP',
      originalAmount: 14000,
      launchAmount: 11000,
      discountPercent: 21,
    }),
    faq: [
      {
        question: { ar: 'هل يمكن تشغيل ClinicFlow لعيادة متعددة الأطباء؟', en: 'Can ClinicFlow be tailored for multi-doctor clinics?' },
        answer: {
          ar: 'نعم، التصور المعماري للنظام يدعم إدارة عدة أطباء وجداولهم المستقلة، ويتم تحديد نطاق التخصيص وعدد المستخدمين بدقة في عرض السعر.',
          en: 'Yes, the architecture is designed to support multiple doctors and independent schedules, with seats and scope confirmed in your quote.',
        },
      },
      {
        question: { ar: 'هل النظام جاهز للتجربة الفورية أونلاين الآن؟', en: 'Is there an online live demo available immediately?' },
        answer: {
          ar: 'لا يوجد رابط Live Demo مفعل حاليًا؛ الصور المعروضة هي تصورات تصميمية للواجهات. تواصل معنا لطلب عرض سعر ومعرفة جدول التنفيذ والتسليم.',
          en: 'A live demo is not active yet; the visuals represent conceptual UI designs. Contact us for a quote and delivery timeline.',
        },
      },
      {
        question: { ar: 'هل يمكنني اختيار الاستضافة الذاتية عبر رخصة الكود المصدري؟', en: 'Can I self-host ClinicFlow with the Lifetime Source Code option?' },
        answer: {
          ar: 'نعم، نوفر خيار طلب عرض سعر لرخصة الكود المصدري مدى الحياة للاستضافة على خوادمك الخاصة وفق الشروط المتفق عليها.',
          en: 'Yes, you can request a quote for the Lifetime Source Code license to self-host on your own infrastructure under agreed terms.',
        },
      },
    ],
    seo: {
      title: {
        ar: 'ClinicFlow — نظام إدارة العيادات والمرضى والمواعيد',
        en: 'ClinicFlow — Clinic Management System',
      },
      description: {
        ar: 'تعرف على ClinicFlow لإدارة العيادات والمراكز الطبية: إدارة المرضى، جدولة المواعيد، الأطباء، السجلات، والفواتير بخيارات SaaS أو الكود المصدري.',
        en: 'Discover ClinicFlow clinic management software: patient records, appointment scheduling, doctor management, billing, and analytics.',
      },
      keywords: [
        'ClinicFlow',
        'نظام إدارة العيادات',
        'برنامج عيادات طبية',
        'Clinic Management System',
        'FiveCode Store',
      ],
    },
  },
  {
    id: 'fivecode-gymmaster',
    slug: 'gymmaster',
    name: 'GymMaster',
    arabicName: 'جيم ماستر — نظام إدارة الصالات الرياضية',
    category: {
      ar: 'نظام إدارة الصالات الرياضية',
      en: 'Gym Management System',
    },
    categorySlug: 'gym-management',
    availabilityStatus: 'CONCEPTUAL_PREVIEW_QUOTE_ONLY',
    availabilityBadge: {
      ar: 'معاينة تصميمية • متاح لطلب عرض سعر',
      en: 'Conceptual Preview • Available for Quote',
    },
    tagline: {
      ar: 'إدارة قوية وعصرية للاشتراكات وحضور الأعضاء والمدربين بطاقة رياضية عالية',
      en: 'High-energy control over gym memberships, check-ins, trainers, and renewal revenue',
    },
    shortDescription: {
      ar: 'حل متكامل لإدارة الجيم ومراكز اللياقة: إدارة العضويات، تسجيل الحضور، جداول المدربين، تنبيهات تجديد الاشتراك، وتقارير الأداء.',
      en: 'A dedicated management solution for gyms and fitness studios covering memberships, attendance check-ins, trainers, payments, and expiry alerts.',
    },
    fullDescription: {
      ar: 'صُمم GymMaster خصيصًا للصالات الرياضية ومراكز اللياقة البدنية التي تحتاج إلى سرعة في استقبال الأعضاء وضبط كامل للاشتراكات والتجديدات. يجمع النظام بين هوية بصرية رياضية عالية التباين وأدوات عملية لمتابعة العضويات النشطة، تنبيهات انتهاء الاشتراك، حضور الأعضاء، وجداول المدربين الشخصيين في لوحة تحكم ديناميكية.',
      en: 'GymMaster is built for fitness centers and athletic clubs that demand fast front-desk check-ins and airtight subscription control. Pairing a bold dark athletic aesthetic with practical operational tools, it unifies member profiles, attendance tracking, trainer scheduling, and membership renewal alerts.',
    },
    heroHeadline: {
      ar: 'أدِر اشتراكات الجيم وحضور الأعضاء بطاقة ودقة احترافية',
      en: 'Power Up Your Gym Operations, Memberships, and Daily Check-Ins',
    },
    heroSubheadline: {
      ar: 'متابعة لحظية للعضويات النشطة، تنبيهات انتهاء الاشتراك، تنظيم حصص المدربين، وتحليلات نمو النادي في واجهة رياضية جريئة.',
      en: 'Track active memberships, automate expiration reminders, coordinate personal trainers, and monitor club performance in a bold dark-mode workspace.',
    },
    previewDisclaimer: {
      ar: 'ملاحظة شفافة: الواجهات والصور المعروضة تمثل معاينة تصميمية وتصورية للنظام (Conceptual UI Preview) ولا توجد نسخة تجريبية حية (Live Demo) مفعلة حاليًا.',
      en: 'Transparency notice: The visuals shown are conceptual UI previews of the planned software architecture. A live interactive demo is not currently available.',
    },
    theme: {
      layoutVariant: 'athletic-dark',
      primaryHex: '#F97316',
      secondaryHex: '#84CC16',
      accentHex: '#FB923C',
      heroGlowClass: 'from-orange-500/25 via-lime-500/10 to-transparent',
      badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-400/35',
      accentTextClass: 'text-orange-400',
      accentBorderClass: 'border-orange-500/40',
      accentBgSoftClass: 'bg-orange-500/10',
      ctaButtonClass: 'bg-orange-500 hover:bg-orange-400 text-zinc-950 font-black',
      cardHoverBorderClass: 'hover:border-orange-400/60',
    },
    assets: {
      hero: '/images/fivestore/gymmaster/hero.webp',
      thumbnail: '/images/fivestore/gymmaster/thumbnail.webp',
      dashboardMockup: '/images/fivestore/gymmaster/dashboard-mockup.webp',
      featuresShowcase: '/images/fivestore/gymmaster/features-showcase.webp',
      alt: {
        hero: {
          ar: 'معاينة تصميمية رئيسية لنظام GymMaster لإدارة الجيم ومراكز اللياقة',
          en: 'GymMaster gym management system dark athletic hero preview',
        },
        thumbnail: {
          ar: 'غلاف منتج GymMaster لإدارة الصالات الرياضية والاشتراكات',
          en: 'GymMaster gym management system card thumbnail',
        },
        dashboardMockup: {
          ar: 'تصور تصميمي للوحة تحكم GymMaster لمتابعة الأعضاء والحضور وتجديد الاشتراكات',
          en: 'Conceptual dark-mode dashboard UI preview for GymMaster attendance and memberships',
        },
        featuresShowcase: {
          ar: 'عرض مرئي لمميزات GymMaster: العضويات، تسجيل الدخول، المدربين، وتحليلات النادي',
          en: 'Visual features showcase for GymMaster membership plans, check-ins, trainers, and analytics',
        },
      },
    },
    highlights: [
      { ar: 'إدارة العضويات والتجديدات', en: 'Membership & Renewal Tracking' },
      { ar: 'تسجيل حضور الأعضاء', en: 'Fast Member Attendance' },
      { ar: 'إدارة المدربين والمدفوعات', en: 'Trainers & Payment Control' },
    ],
    benefits: [
      {
        title: { ar: 'رفع نسبة تجديد الاشتراكات', en: 'Boost Membership Renewals' },
        description: {
          ar: 'تنبيهات واضحة قبل انتهاء العضوية تتيح لفريق الاستقبال التواصل المبكر وتقليل تسرب الأعضاء.',
          en: 'Clear expiration alerts help your front desk follow up early and retain active gym members.',
        },
      },
      {
        title: { ar: 'منع الدخول غير المصرح به', en: 'Tighter Front-Desk Access Control' },
        description: {
          ar: 'تحقق فوري من حالة اشتراك العضو عند تسجيل الحضور يمنع استمرار الدخول بعد انتهاء الباقة.',
          en: 'Instant membership status verification during check-in prevents expired subscriptions from slipping through.',
        },
      },
      {
        title: { ar: 'تنظيم عمل المدربين والحصص', en: 'Structured Trainer Coordination' },
        description: {
          ar: 'متابعة جداول التدريب الشخصي والمدربين بوضوح لزيادة كفاءة استخدام مرافق النادي.',
          en: 'Keep personal training sessions and coach schedules organized across busy studio hours.',
        },
      },
      {
        title: { ar: 'رؤية دقيقة لذروة الحضور والإيرادات', en: 'Actionable Club Performance Metrics' },
        description: {
          ar: 'مؤشرات واضحة لأوقات الذروة والباقات الأكثر طلبًا لدعم قرارات التسويق والتوسع.',
          en: 'Understand peak gym hours and top-performing membership tiers to guide growth decisions.',
        },
      },
    ],
    features: [
      {
        id: 'membership-management',
        icon: 'id-card',
        title: { ar: 'إدارة العضويات والباقات', en: 'Membership Management' },
        description: {
          ar: 'إنشاء باقات اشتراك متنوعة وتجميد أو تجديد أو ترقية العضويات بسهولة.',
          en: 'Create flexible membership plans and handle freezes, renewals, and upgrades cleanly.',
        },
      },
      {
        id: 'attendance-tracking',
        icon: 'qr-code',
        title: { ar: 'تتبع حضور الأعضاء', en: 'Attendance Tracking' },
        description: {
          ar: 'تسجيل سريع لحضور الأعضاء مع عرض فوري لحالة الاشتراك وعدد الزيارات.',
          en: 'Rapid member check-in logging with instant visibility into subscription validity.',
        },
      },
      {
        id: 'trainer-management',
        icon: 'dumbbell',
        title: { ar: 'إدارة المدربين', en: 'Trainer Management' },
        description: {
          ar: 'ملفات المدربين، توزيع المتدربين، ومتابعة جداول الحصص التدريبية.',
          en: 'Organize trainer profiles, assigned members, and personal training session schedules.',
        },
      },
      {
        id: 'subscription-tracking',
        icon: 'calendar-clock',
        title: { ar: 'تتبع الاشتراكات النشطة والمنتهية', en: 'Subscription Tracking' },
        description: {
          ar: 'تصنيف فوري للأعضاء النشطين والقريبين من الانتهاء والمنتهية اشتراكاتهم.',
          en: 'Instant segmentation of active, expiring-soon, and lapsed member subscriptions.',
        },
      },
      {
        id: 'payment-management',
        icon: 'credit-card',
        title: { ar: 'إدارة المدفوعات والتحصيل', en: 'Payment Management' },
        description: {
          ar: 'توثيق مدفوعات الاشتراكات والأقساط وسجل الإيصالات اليومي للنادي.',
          en: 'Record subscription payments, partial balances, and daily front-desk receipt logs.',
        },
      },
      {
        id: 'member-profiles',
        icon: 'users',
        title: { ar: 'ملفات الأعضاء المتكاملة', en: 'Member Profiles' },
        description: {
          ar: 'بطاقة شاملة لكل عضو تتضمن سجل اشتراكاته، حضوره، ومدفوعاته.',
          en: 'Complete member cards uniting subscription history, check-in logs, and payment records.',
        },
      },
      {
        id: 'gym-analytics',
        icon: 'flame',
        title: { ar: 'تحليلات أداء الجيم', en: 'Gym Performance Analytics' },
        description: {
          ar: 'مؤشرات معدل الاحتفاظ بالأعضاء، أوقات الذروة، ونمو الاشتراكات الشهرية.',
          en: 'Track retention indicators, peak attendance windows, and monthly membership growth.',
        },
      },
      {
        id: 'expiration-alerts',
        icon: 'shield-alert',
        title: { ar: 'تنبيهات انتهاء العضوية', en: 'Membership Expiration Alerts' },
        description: {
          ar: 'قائمة يومية ذكية بالأعضاء الذين تقترب اشتراكاتهم من الانتهاء لتسهيل المتابعة.',
          en: 'Daily prioritized list of upcoming membership expirations for proactive renewal outreach.',
        },
      },
    ],
    targetAudience: [
      { ar: 'الصالات الرياضية (Gyms) ونوادي كمال الأجسام', en: 'Gyms and strength-training facilities' },
      { ar: 'مراكز اللياقة البدنية واستوديوهات التمرين الجماعي', en: 'Fitness centers and boutique group-training studios' },
      { ar: 'مراكز التدريب الشخصي والأندية متعددة الفروع', en: 'Personal training facilities and multi-branch athletic clubs' },
    ],
    requirements: [
      { ar: 'لخيار SaaS: متصفح ويب حديث واتصال إنترنت (تُؤكد تفاصيل الباقة في عرض السعر)', en: 'For SaaS access: modern web browser and internet connectivity (scoped in quote)' },
      { ar: 'لخيار الكود المصدري: خادم استضافة ذاتي وقاعدة بيانات تُحدد مواصفاتها عند التعاقد', en: 'For Source Code license: self-hosted server and database environment specified upon contracting' },
      { ar: 'التكامل مع بوابات الدخول أو قارئات QR/RFID يُقيّم كمتطلب إضافي عند طلب عرض السعر', en: 'Turnstile hardware or QR/RFID reader integrations are evaluated during quote scoping' },
    ],
    launchPricing: {
      currency: 'EGP',
      originalAmount: 12000,
      launchAmount: 9500,
      discountPercent: 21,
    },
    pricingOptions: createStandardPricingOptions('GymMaster', {
      currency: 'EGP',
      originalAmount: 12000,
      launchAmount: 9500,
      discountPercent: 21,
    }),
    faq: [
      {
        question: { ar: 'هل يدعم GymMaster تتبع انتهاء الاشتراكات وتنبيه الإدارة؟', en: 'Does GymMaster include membership expiration tracking?' },
        answer: {
          ar: 'نعم، تتبع انتهاء العضويات وتصنيف الاشتراكات القريبة من الانتهاء من الركائز الأساسية في تصميم النظام.',
          en: 'Yes, subscription expiration tracking and renewal alert lists are core modules in the GymMaster product design.',
        },
      },
      {
        question: { ar: 'هل يوجد دفع إلكتروني متكرر مدمج حاليًا في المتجر؟', en: 'Is automated recurring payment processing active in the store right now?' },
        answer: {
          ar: 'لا، حاليًا يمكنك طلب عرض سعر للاشتراك الشهري أو السنوي أو رخصة الكود المصدري وسيتواصل معك فريقنا لتأكيد التفاصيل.',
          en: 'No, online recurring billing is not active yet. You can submit a quote request for Monthly SaaS, Annual SaaS, or Lifetime Source Code.',
        },
      },
      {
        question: { ar: 'هل يمكن تخصيص النظام ليناسب أكثر من فرع للنادي؟', en: 'Can GymMaster be adapted for multi-branch gyms?' },
        answer: {
          ar: 'نعم، اذكر عدد الفروع واحتياجاتك في نموذج طلب عرض السعر وسنوضح لك الخطة الأنسب تقنيًا وتجاريًا.',
          en: 'Yes, mention your branch count and operational requirements in the quote form so we can tailor the right plan.',
        },
      },
    ],
    seo: {
      title: {
        ar: 'GymMaster — نظام إدارة الجيم والاشتراكات وحضور الأعضاء',
        en: 'GymMaster — Gym Management System',
      },
      description: {
        ar: 'اكتشف GymMaster لإدارة الصالات الرياضية ومراكز اللياقة: العضويات، تسجيل الحضور، المدربين، المدفوعات، وتنبيهات التجديد بخيارات SaaS أو الكود المصدري.',
        en: 'Explore GymMaster gym management software: memberships, attendance check-ins, trainers, payments, and renewal alerts.',
      },
      keywords: [
        'GymMaster',
        'نظام إدارة الجيم',
        'برنامج إدارة الصالات الرياضية',
        'Gym Management System',
        'FiveCode Store',
      ],
    },
  },
  {
    id: 'fivecode-attendpro',
    slug: 'attendpro',
    name: 'AttendPro',
    arabicName: 'أتند برو — نظام حضور الموظفين والموارد البشرية',
    category: {
      ar: 'نظام الحضور والموارد البشرية',
      en: 'Employee Attendance & HR System',
    },
    categorySlug: 'attendance-hr',
    availabilityStatus: 'CONCEPTUAL_PREVIEW_QUOTE_ONLY',
    availabilityBadge: {
      ar: 'معاينة تصميمية • متاح لطلب عرض سعر',
      en: 'Conceptual Preview • Available for Quote',
    },
    tagline: {
      ar: 'انضباط مؤسسي في متابعة الحضور والانصراف والورديات وطلبات الإجازات',
      en: 'Executive clarity for workforce attendance, shift schedules, leave workflows, and HR reporting',
    },
    shortDescription: {
      ar: 'نظام مؤسسي لإدارة حضور وانصراف الموظفين، جدول الورديات، الغياب والإجازات، وتقارير الموارد البشرية بدقة واحترافية.',
      en: 'An enterprise-ready employee attendance and HR solution covering check-in/out, shifts, absences, leave requests, and workforce analytics.',
    },
    fullDescription: {
      ar: 'يقدم AttendPro تجربة مؤسسية منظمة للشركات الصغيرة والمتوسطة وفرق الموارد البشرية لضبط دوام الموظفين ومتابعة الالتزام والورديات دون جداول متفرقة. يتميز بهيكلة بيانات واضحة تسهل مراجعة سجلات الحضور والانصراف، واعتماد طلبات الإجازات، واستخراج تقارير الموارد البشرية بدقة تدعم القرار الإداري.',
      en: 'AttendPro brings structured corporate discipline to employee attendance and workforce administration for SMEs and HR teams. Built around clean tabular clarity, it centralizes check-in/check-out records, shift schedules, leave approvals, and HR analytics to eliminate manual timesheet errors.',
    },
    heroHeadline: {
      ar: 'رؤية دقيقة لحضور فريقك وإدارة الورديات والموارد البشرية',
      en: 'Structured Workforce Attendance, Shifts, and HR Visibility in One Place',
    },
    heroSubheadline: {
      ar: 'تسجيل منظم للحضور والانصراف، إدارة الغياب والإجازات، تخطيط الورديات، وتقارير موارد بشرية جاهزة لاتخاذ القرار.',
      en: 'Centralized check-in and check-out logs, absence tracking, leave workflows, shift planning, and clear HR workforce reports.',
    },
    previewDisclaimer: {
      ar: 'ملاحظة شفافة: الواجهات والصور المعروضة تمثل معاينة تصميمية وتصورية للنظام (Conceptual UI Preview) ولا توجد نسخة تجريبية حية (Live Demo) مفعلة حاليًا.',
      en: 'Transparency notice: The visuals shown are conceptual UI previews of the planned software architecture. A live interactive demo is not currently available.',
    },
    theme: {
      layoutVariant: 'corporate-matrix',
      primaryHex: '#1E3A8A',
      secondaryHex: '#4F46E5',
      accentHex: '#818CF8',
      heroGlowClass: 'from-indigo-600/25 via-blue-900/20 to-transparent',
      badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-400/35',
      accentTextClass: 'text-indigo-400',
      accentBorderClass: 'border-indigo-500/40',
      accentBgSoftClass: 'bg-indigo-500/10',
      ctaButtonClass: 'bg-indigo-500 hover:bg-indigo-400 text-white font-black',
      cardHoverBorderClass: 'hover:border-indigo-400/60',
    },
    assets: {
      hero: '/images/fivestore/attendpro/hero.webp',
      thumbnail: '/images/fivestore/attendpro/thumbnail.webp',
      dashboardMockup: '/images/fivestore/attendpro/dashboard-mockup.webp',
      featuresShowcase: '/images/fivestore/attendpro/features-showcase.webp',
      alt: {
        hero: {
          ar: 'معاينة تصميمية رئيسية لنظام AttendPro لحضور الموظفين والموارد البشرية',
          en: 'AttendPro employee attendance and HR system corporate hero preview',
        },
        thumbnail: {
          ar: 'غلاف منتج AttendPro لإدارة الحضور والانصراف والورديات',
          en: 'AttendPro employee attendance and HR system card thumbnail',
        },
        dashboardMockup: {
          ar: 'تصور تصميمي للوحة تحكم AttendPro لمتابعة الدوام والورديات وطلبات الإجازات',
          en: 'Conceptual corporate dashboard UI preview for AttendPro workforce attendance and shifts',
        },
        featuresShowcase: {
          ar: 'عرض مرئي لمميزات AttendPro: الحضور والانصراف، الورديات، الإجازات، وتقارير HR',
          en: 'Visual features showcase for AttendPro check-in, shift scheduling, leave workflows, and HR reports',
        },
      },
    },
    highlights: [
      { ar: 'تسجيل الحضور والانصراف', en: 'Check-In & Check-Out Logs' },
      { ar: 'تخطيط الورديات والإجازات', en: 'Shift & Leave Workflows' },
      { ar: 'تقارير وتحليلات القوى العاملة', en: 'HR Workforce Analytics' },
    ],
    benefits: [
      {
        title: { ar: 'إنهاء أخطاء جداول الحضور اليدوية', en: 'Eliminate Manual Timesheet Errors' },
        description: {
          ar: 'تجميع مركزي لسجلات الدخول والخروج والتأخير يقلل وقت المراجعة الشهرية لفرق الموارد البشرية.',
          en: 'Centralized attendance and lateness logs drastically cut monthly HR reconciliation time.',
        },
      },
      {
        title: { ar: 'شفافية في طلبات الإجازات والغياب', en: 'Transparent Leave & Absence Governance' },
        description: {
          ar: 'مسار واضح لتقديم واعتماد الإجازات يوضح أرصدة الموظفين ويمنع تضارب الغياب داخل القسم.',
          en: 'Clear submission and approval workflows keep leave balances accurate and prevent coverage gaps.',
        },
      },
      {
        title: { ar: 'مرونة في إدارة الورديات المتعددة', en: 'Structured Multi-Shift Planning' },
        description: {
          ar: 'تنظيم جداول الدوام الصباحي والمسائي والورديات المتناوبة بوضوح لجميع الأقسام.',
          en: 'Assign morning, evening, and rotating shifts cleanly across departments and teams.',
        },
      },
      {
        title: { ar: 'تقارير جاهزة للإدارة العليا', en: 'Executive-Ready HR Reporting' },
        description: {
          ar: 'مؤشرات الانضباط ومعدلات الحضور والغياب تساعد الإدارة على تحسين كفاءة التشغيل.',
          en: 'Department-level attendance rates and absence trends empower informed leadership decisions.',
        },
      },
    ],
    features: [
      {
        id: 'employee-management',
        icon: 'briefcase',
        title: { ar: 'إدارة ملفات الموظفين', en: 'Employee Management' },
        description: {
          ar: 'دليل منظم للموظفين والأقسام والمسميات الوظيفية وحالة التعيين.',
          en: 'Structured employee directory with departments, roles, and employment status.',
        },
      },
      {
        id: 'checkin-checkout',
        icon: 'clock',
        title: { ar: 'تسجيل الحضور والانصراف', en: 'Check-In & Check-Out' },
        description: {
          ar: 'توثيق دقيق لأوقات بداية ونهاية العمل وحساب ساعات الدوام اليومية.',
          en: 'Accurate daily check-in and check-out logging with automatic working-hours summaries.',
        },
      },
      {
        id: 'attendance-tracking',
        icon: 'user-check',
        title: { ar: 'تتبع الالتزام والحضور', en: 'Attendance Tracking' },
        description: {
          ar: 'رصد حالات الحضور والتأخير والانصراف المبكر في سجل يومي وشهري واضح.',
          en: 'Monitor on-time attendance, late arrivals, and early departures in clear daily logs.',
        },
      },
      {
        id: 'absence-management',
        icon: 'shield-alert',
        title: { ar: 'إدارة الغياب والأعذار', en: 'Absence Management' },
        description: {
          ar: 'توثيق حالات الغياب بعذر أو بدون عذر وربطها بسجل الموظف بدقة.',
          en: 'Track excused and unexcused absences directly within each employee attendance record.',
        },
      },
      {
        id: 'leave-requests',
        icon: 'calendar-days',
        title: { ar: 'إدارة طلبات الإجازات', en: 'Leave Requests' },
        description: {
          ar: 'تقديم ومراجعة واعتماد الإجازات السنوية والمرضية مع متابعة الأرصدة.',
          en: 'Structured leave submission, manager approval workflows, and balance visibility.',
        },
      },
      {
        id: 'shift-scheduling',
        icon: 'layers',
        title: { ar: 'جدولة الورديات ومواعيد العمل', en: 'Shift Scheduling' },
        description: {
          ar: 'تعيين الورديات وأيام الراحة الأسبوعية لكل قسم أو فريق عمل بسهولة.',
          en: 'Build and assign shift schedules and weekly rest days across teams and branches.',
        },
      },
      {
        id: 'hr-reports',
        icon: 'clipboard-list',
        title: { ar: 'تقارير الموارد البشرية', en: 'HR Reports' },
        description: {
          ar: 'تقارير حضور دورية مفصلة حسب الموظف أو القسم لدعم المراجعة الإدارية.',
          en: 'Detailed periodic attendance summaries by employee or department for HR review.',
        },
      },
      {
        id: 'workforce-analytics',
        icon: 'building',
        title: { ar: 'تحليلات القوى العاملة', en: 'Workforce Analytics' },
        description: {
          ar: 'لوحة مؤشرات لمعدلات الالتزام والتغطية التشغيلية على مستوى الشركة.',
          en: 'Company-wide KPIs covering attendance rates, shift coverage, and workforce trends.',
        },
      },
    ],
    targetAudience: [
      { ar: 'الشركات الصغيرة والمتوسطة الباحثة عن ضبط احترافي للدوام', en: 'Small and medium-sized businesses seeking reliable attendance governance' },
      { ar: 'فرق الموارد البشرية ومديرو العمليات', en: 'HR departments and operations managers' },
      { ar: 'أصحاب الأعمال ذوو الفرق الميدانية أو الورديات المتعددة', en: 'Business owners managing multi-shift or multi-department teams' },
    ],
    requirements: [
      { ar: 'لخيار SaaS: متصفح ويب حديث واتصال إنترنت (تُؤكد تفاصيل الباقة في عرض السعر)', en: 'For SaaS access: modern web browser and internet connectivity (scoped in quote)' },
      { ar: 'لخيار الكود المصدري: بيئة خادم وقاعدة بيانات للاستضافة الذاتية تُحدد بدقة عند التعاقد', en: 'For Source Code license: self-hosted server and database environment specified upon contracting' },
      { ar: 'التكامل مع أجهزة البصمة الخارجية يُناقش كمتطلب تخصيص حسب نوع الجهاز', en: 'External biometric hardware integration is scoped separately based on device models' },
    ],
    launchPricing: {
      currency: 'EGP',
      originalAmount: 11000,
      launchAmount: 8500,
      discountPercent: 23,
    },
    pricingOptions: createStandardPricingOptions('AttendPro', {
      currency: 'EGP',
      originalAmount: 11000,
      launchAmount: 8500,
      discountPercent: 23,
    }),
    faq: [
      {
        question: { ar: 'هل يناسب AttendPro الشركات التي تعمل بنظام الورديات؟', en: 'Is AttendPro suitable for shift-based companies?' },
        answer: {
          ar: 'نعم، تتضمن معمارية النظام وحدة مخصصة لجدولة الورديات وربطها بسجلات الحضور والانصراف والغياب.',
          en: 'Yes, shift scheduling linked directly to check-in/out and absence tracking is a core part of the AttendPro design.',
        },
      },
      {
        question: { ar: 'هل توجد أسعار ثابتة منشورة حاليًا؟', en: 'Are fixed prices published right now?' },
        answer: {
          ar: 'لا ننشر أسعارًا تقديرية غير مؤكدة؛ يتم إعداد عرض سعر مخصص حسب عدد الموظفين ونموذج التعاقد (SaaS شهري/سنوي أو كود مصدري).',
          en: 'We do not publish unverified placeholder prices; we prepare a tailored quote based on employee count and your chosen model.',
        },
      },
      {
        question: { ar: 'كيف أطلب عرض سعر لنظام AttendPro؟', en: 'How do I request a quote for AttendPro?' },
        answer: {
          ar: 'اضغط على زر طلب عرض السعر في هذه الصفحة، واختر النموذج المناسب (شهري، سنوي، أو رخصة مدى الحياة) وأرسل بياناتك أو تواصل مباشرة عبر واتساب.',
          en: 'Click the quote button on this page, select Monthly SaaS, Annual SaaS, or Lifetime Source Code, and submit your request or message us on WhatsApp.',
        },
      },
    ],
    seo: {
      title: {
        ar: 'AttendPro — نظام حضور الموظفين والموارد البشرية والورديات',
        en: 'AttendPro — Employee Attendance & HR System',
      },
      description: {
        ar: 'اكتشف AttendPro لإدارة حضور وانصراف الموظفين، الورديات، الغياب، الإجازات، وتقارير الموارد البشرية بخيارات SaaS أو رخصة الكود المصدري.',
        en: 'Discover AttendPro employee attendance and HR software: check-in/out, shift scheduling, leave management, and workforce analytics.',
      },
      keywords: [
        'AttendPro',
        'نظام حضور وانصراف الموظفين',
        'برنامج الموارد البشرية',
        'Employee Attendance System',
        'FiveCode Store',
      ],
    },
  },
  {
    id: 'fivecode-tutorpro',
    slug: 'tutorpro',
    name: 'TutorPro',
    arabicName: 'تيوتر برو — نظام إدارة الدروس الخصوصية والمراكز التعليمية',
    category: {
      ar: 'نظام إدارة الدروس الخصوصية',
      en: 'Private Tutoring Management System',
    },
    categorySlug: 'tutoring-management',
    availabilityStatus: 'CONCEPTUAL_PREVIEW_QUOTE_ONLY',
    availabilityBadge: {
      ar: 'معاينة تصميمية • متاح لطلب عرض سعر',
      en: 'Conceptual Preview • Available for Quote',
    },
    tagline: {
      ar: 'منصة تعليمية مرنة لتنظيم الطلاب والمجموعات وجداول الحصص والمدفوعات',
      en: 'Modern EdTech organization for students, lesson groups, schedules, attendance, and tuition',
    },
    shortDescription: {
      ar: 'نظام إدارة متكامل للمدرسين الخصوصيين والمراكز التعليمية لتنظيم الطلاب، المجموعات، مواعيد الحصص، الحضور، المدفوعات، وتقدم الطلاب.',
      en: 'A dedicated management platform for private tutors and educational centers covering students, teachers, groups, schedules, attendance, and payments.',
    },
    fullDescription: {
      ar: 'صُمم TutorPro ليمنح المدرسين الخصوصيين والمراكز التعليمية ومجموعات التقوية أداة منظمة وسهلة لإدارة العملية التعليمية والمالية من مكان واحد. يجمع النظام بين تقويم حصص واضح، وإدارة المجموعات والطلاب، وتتبع الحضور والغياب، ومتابعة المصروفات الدراسية، مع تقارير تبرز مستوى تقدم الطالب بوضوح.',
      en: 'TutorPro equips private tutors, tutoring centers, and study-group organizers with an approachable, well-structured workspace for daily academic and administrative tasks. It brings together student profiles, teacher and group schedules, attendance logs, tuition payment tracking, and student progress overviews.',
    },
    heroHeadline: {
      ar: 'نظّم مجموعاتك الدراسية وحصصك ومدفوعات الطلاب بكل سلاسة',
      en: 'Organize Students, Study Groups, Lessons, and Tuition Effortlessly',
    },
    heroSubheadline: {
      ar: 'إدارة متكاملة للطلاب والمدرسين، جدول حصص أسبوعي واضح، متابعة الحضور والمصروفات، وتقارير تقدم تعليمية في واجهة عصرية ودودة.',
      en: 'Manage students and teachers, coordinate weekly lesson timetables, track attendance and payments, and monitor academic progress in a friendly modern UI.',
    },
    previewDisclaimer: {
      ar: 'ملاحظة شفافة: الواجهات والصور المعروضة تمثل معاينة تصميمية وتصورية للنظام (Conceptual UI Preview) ولا توجد نسخة تجريبية حية (Live Demo) مفعلة حاليًا.',
      en: 'Transparency notice: The visuals shown are conceptual UI previews of the planned software architecture. A live interactive demo is not currently available.',
    },
    theme: {
      layoutVariant: 'edtech-modular',
      primaryHex: '#7C3AED',
      secondaryHex: '#3B82F6',
      accentHex: '#A78BFA',
      heroGlowClass: 'from-violet-600/25 via-blue-500/15 to-transparent',
      badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-400/35',
      accentTextClass: 'text-violet-400',
      accentBorderClass: 'border-violet-500/40',
      accentBgSoftClass: 'bg-violet-500/10',
      ctaButtonClass: 'bg-violet-500 hover:bg-violet-400 text-white font-black',
      cardHoverBorderClass: 'hover:border-violet-400/60',
    },
    assets: {
      hero: '/images/fivestore/tutorpro/hero.webp',
      thumbnail: '/images/fivestore/tutorpro/thumbnail.webp',
      dashboardMockup: '/images/fivestore/tutorpro/dashboard-mockup.webp',
      featuresShowcase: '/images/fivestore/tutorpro/features-showcase.webp',
      alt: {
        hero: {
          ar: 'معاينة تصميمية رئيسية لنظام TutorPro لإدارة الدروس الخصوصية والمراكز التعليمية',
          en: 'TutorPro private tutoring management platform hero conceptual preview',
        },
        thumbnail: {
          ar: 'غلاف منتج TutorPro لإدارة الطلاب والمجموعات وجداول الحصص',
          en: 'TutorPro private tutoring management system card thumbnail',
        },
        dashboardMockup: {
          ar: 'تصور تصميمي للوحة تحكم TutorPro لجدول الحصص ومتابعة تقدم الطلاب والمدفوعات',
          en: 'Conceptual EdTech dashboard UI preview for TutorPro schedules, attendance, and tuition',
        },
        featuresShowcase: {
          ar: 'عرض مرئي لمميزات TutorPro: المجموعات، جدول الدروس، الحضور والتقدم، والمدفوعات',
          en: 'Visual features showcase for TutorPro study groups, lesson calendar, progress, and payments',
        },
      },
    },
    highlights: [
      { ar: 'إدارة الطلاب والمجموعات', en: 'Students & Study Groups' },
      { ar: 'جدول الحصص والحضور', en: 'Lesson Scheduling & Attendance' },
      { ar: 'متابعة المصروفات وتقدم الطالب', en: 'Tuition & Progress Tracking' },
    ],
    benefits: [
      {
        title: { ar: 'وداعًا لتعارض مواعيد الحصص', en: 'Zero Lesson Schedule Conflicts' },
        description: {
          ar: 'جدول أسبوعي مرئي للمجموعات والمدرسين يمنع تداخل المواعيد ويسهل تعديل الحصص.',
          en: 'A clear weekly timetable across groups and tutors prevents overlapping sessions and simplifies rescheduling.',
        },
      },
      {
        title: { ar: 'متابعة دقيقة للمدفوعات الشهرية', en: 'Clear Monthly Tuition Visibility' },
        description: {
          ar: 'معرفة فورية بالطلاب المسددين والمتأخرين دون الحاجة للبحث في دفاتر ورقية.',
          en: 'Know at a glance which students have paid or have pending balances without paper ledgers.',
        },
      },
      {
        title: { ar: 'رؤية واضحة لمستوى والتزام كل طالب', en: 'Structured Student Progress Insights' },
        description: {
          ar: 'ربط سجل الحضور بملاحظات التقدم الدراسي يمنح المدرس وولي الأمر صورة موثوقة.',
          en: 'Combine attendance logs with academic progress notes for clear communication with students and parents.',
        },
      },
      {
        title: { ar: 'يناسب المدرس الفردي والمركز التعليمي', en: 'Flexible for Solo Tutors & Centers' },
        description: {
          ar: 'بنية مرنة تبدأ بتنظيم مجموعات مدرس واحد وتتوسع لإدارة عدة مدرسين ومواد.',
          en: 'Scales cleanly from an independent tutor’s groups to a multi-teacher tutoring center.',
        },
      },
    ],
    features: [
      {
        id: 'student-management',
        icon: 'graduation-cap',
        title: { ar: 'إدارة ملفات الطلاب', en: 'Student Management' },
        description: {
          ar: 'سجل منظم لبيانات الطلاب والمراحل الدراسية ووسائل التواصل مع أولياء الأمور.',
          en: 'Organized student profiles including grade levels, enrolled groups, and guardian contacts.',
        },
      },
      {
        id: 'teacher-management',
        icon: 'users',
        title: { ar: 'إدارة المدرسين والمواد', en: 'Teacher Management' },
        description: {
          ar: 'توزيع المدرسين على المواد والمجموعات ومتابعة جدول حصص كل مدرس.',
          en: 'Assign teachers to subjects and study groups while tracking individual teaching schedules.',
        },
      },
      {
        id: 'lesson-scheduling',
        icon: 'calendar-days',
        title: { ar: 'جدولة الحصص والدروس', en: 'Lesson Scheduling' },
        description: {
          ar: 'تنظيم مواعيد الحصص الأسبوعية والمراجعات الإضافية في تقويم سهل القراءة.',
          en: 'Plan recurring weekly lessons and extra review sessions in a clear visual calendar.',
        },
      },
      {
        id: 'group-management',
        icon: 'layers',
        title: { ar: 'إدارة المجموعات الدراسية', en: 'Group Management' },
        description: {
          ar: 'تقسيم الطلاب إلى مجموعات حسب الصف أو المستوى مع ضبط السعة والمواعيد.',
          en: 'Organize students into level-based study groups with clear capacity and schedules.',
        },
      },
      {
        id: 'tutor-attendance',
        icon: 'user-check',
        title: { ar: 'تتبع حضور الطلاب', en: 'Attendance Tracking' },
        description: {
          ar: 'تسجيل سريع لحضور وغياب الطلاب في كل حصة مع سجل تراكمي لكل مجموعة.',
          en: 'Fast per-session attendance recording with cumulative student and group summaries.',
        },
      },
      {
        id: 'payment-tracking',
        icon: 'wallet',
        title: { ar: 'تتبع المصروفات والمدفوعات', en: 'Payment Tracking' },
        description: {
          ar: 'متابعة رسوم الحصص أو الاشتراكات الشهرية وحالة السداد لكل طالب بدقة.',
          en: 'Track monthly or per-session tuition payments and pending balances per student.',
        },
      },
      {
        id: 'student-progress',
        icon: 'award',
        title: { ar: 'متابعة تقدم الطلاب', en: 'Student Progress Overview' },
        description: {
          ar: 'توثيق نتائج الاختبارات الدورية وملاحظات الأداء لقياس تطور مستوى الطالب.',
          en: 'Record periodic quiz scores and instructor notes to monitor each student’s growth.',
        },
      },
      {
        id: 'educational-reports',
        icon: 'book-open',
        title: { ar: 'تقارير تعليمية وإدارية', en: 'Educational Reports' },
        description: {
          ar: 'ملخصات واضحة لنسب الحضور وتقدم المجموعات والتحصيل المالي للمركز.',
          en: 'Clear summaries covering attendance rates, group progress, and center tuition totals.',
        },
      },
    ],
    targetAudience: [
      { ar: 'المدرسون الخصوصيون الراغبون في تنظيم مجموعاتهم ومواعيدهم', en: 'Independent private tutors organizing student groups and schedules' },
      { ar: 'مراكز الدروس الخصوصية وسناتر التقوية التعليمية', en: 'Tutoring centers and after-school learning academies' },
      { ar: 'المؤسسات التعليمية الصغيرة ومنسقو البرامج التدريبية', en: 'Small educational organizations and training coordinators' },
    ],
    requirements: [
      { ar: 'لخيار SaaS: متصفح ويب حديث واتصال إنترنت (تُؤكد تفاصيل الباقة في عرض السعر)', en: 'For SaaS access: modern web browser and internet connectivity (scoped in quote)' },
      { ar: 'لخيار الكود المصدري: استضافة ذاتية وقاعدة بيانات تُحدد متطلباتها الدقيقة عند التعاقد', en: 'For Source Code license: self-hosted web and database environment defined upon contracting' },
      { ar: 'إشعارات أولياء الأمور أو التكاملات الإضافية تُناقش ضمن نطاق التخصيص في عرض السعر', en: 'Guardian notifications or custom integrations are scoped during quote consultation' },
    ],
    launchPricing: {
      currency: 'EGP',
      originalAmount: 10000,
      launchAmount: 7500,
      discountPercent: 25,
    },
    pricingOptions: createStandardPricingOptions('TutorPro', {
      currency: 'EGP',
      originalAmount: 10000,
      launchAmount: 7500,
      discountPercent: 25,
    }),
    faq: [
      {
        question: { ar: 'هل يناسب TutorPro مدرسًا واحدًا أم مراكز تعليمية فقط؟', en: 'Is TutorPro only for large centers, or does it fit solo tutors too?' },
        answer: {
          ar: 'صُمم النظام ليكون مناسبًا للمدرس الفردي الذي يدير عدة مجموعات، وكذلك للمراكز التعليمية التي تضم عدة مدرسين ومواد.',
          en: 'It is designed to work smoothly for both solo private tutors managing multiple groups and multi-teacher tutoring centers.',
        },
      },
      {
        question: { ar: 'هل يمكنني تجربة النظام الآن قبل طلب عرض السعر؟', en: 'Can I test a live version before requesting a quote?' },
        answer: {
          ar: 'المعروض حاليًا هو المعاينة التصميمية والمواصفات الكاملة للنظام، ولا يوجد Live Demo مفعل بعد. يمكنك إرسال طلب عرض سعر لمناقشة التفاصيل وخطة التنفيذ.',
          en: 'Currently we showcase the conceptual UI preview and product specification; a live demo is not active yet. Submit a quote request to discuss your needs.',
        },
      },
      {
        question: { ar: 'هل يشمل خيار الكود المصدري الاستضافة؟', en: 'Does the Lifetime Source Code option include hosting?' },
        answer: {
          ar: 'خيار رخصة الكود المصدري مخصص للاستضافة الذاتية على خوادمك الخاصة، بينما الاستضافة السحابية تكون ضمن خياري الاشتراك الشهري أو السنوي (SaaS) وفق شروط التعاقد.',
          en: 'The Lifetime Source Code license is intended for self-hosting on your own servers, whereas hosted access is covered under the Monthly or Annual SaaS options per agreement.',
        },
      },
    ],
    seo: {
      title: {
        ar: 'TutorPro — نظام إدارة الدروس الخصوصية والمجموعات والطلاب',
        en: 'TutorPro — Private Tutoring Management System',
      },
      description: {
        ar: 'اكتشف TutorPro لإدارة الدروس الخصوصية والمراكز التعليمية: الطلاب، المجموعات، جدول الحصص، الحضور، المدفوعات، وتقارير التقدم بخيارات SaaS أو الكود المصدري.',
        en: 'Explore TutorPro private tutoring management software: students, teachers, groups, lesson schedules, attendance, and tuition tracking.',
      },
      keywords: [
        'TutorPro',
        'نظام إدارة الدروس الخصوصية',
        'برنامج إدارة السناتر التعليمية',
        'Private Tutoring Management System',
        'FiveCode Store',
      ],
    },
  },
];

const PRODUCT_BY_SLUG = new Map<string, SoftwareCollectionProduct>(
  SOFTWARE_COLLECTION_PRODUCTS.map(product => [product.slug.toLowerCase(), product]),
);

export function getSoftwareCollectionProducts(): SoftwareCollectionProduct[] {
  return SOFTWARE_COLLECTION_PRODUCTS;
}

export function getSoftwareCollectionProductBySlug(
  slug: string,
): SoftwareCollectionProduct | null {
  return PRODUCT_BY_SLUG.get(slug.trim().toLowerCase()) ?? null;
}

export function isSoftwareCollectionSlug(slug: string): boolean {
  return PRODUCT_BY_SLUG.has(slug.trim().toLowerCase());
}

export function getRelatedSoftwareProducts(
  currentSlug: string,
  limit = 3,
): SoftwareCollectionProduct[] {
  const normalized = currentSlug.trim().toLowerCase();
  return SOFTWARE_COLLECTION_PRODUCTS.filter(p => p.slug !== normalized).slice(0, limit);
}
