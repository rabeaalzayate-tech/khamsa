import curriculum from '../../../docs/project-2050/curriculum.json';

const levelDetails = [
  {
    id: 'digital-awareness',
    slug: 'digital-awareness',
    title: 'افهم العالم الرقمي',
    eyebrow: 'المستوى 00',
    description:
      'ابدأ من الصفر: تعرّف كيف تعمل التقنية التي تستخدمها، وما دور الكمبيوتر ومكوناته ونظام التشغيل والملفات والبيانات.',
    outcomes: ['تمييز العتاد عن البرمجيات', 'فهم دور النظام والبيانات', 'تحليل خدمة رقمية من مدخلاتها إلى نتيجتها'],
  },
  {
    id: 'computer-science-foundation',
    slug: 'computer-science-foundation',
    title: 'أساسيات علوم الكمبيوتر',
    eyebrow: 'المستوى 01',
    description:
      'ابنِ قاعدة معرفية عن علوم الكمبيوتر والبرمجة واللغات والخوارزميات وتمثيل البيانات قبل التخصص في أداة بعينها.',
    outcomes: ['شرح معنى علوم الكمبيوتر والبرمجة', 'التعرف على الخوارزميات واللغات', 'فهم تمثيل المعلومات رقميًا'],
  },
  {
    id: 'computational-thinking',
    slug: 'computational-thinking',
    title: 'تعلم التفكير كمبرمج',
    eyebrow: 'المستوى 02',
    description:
      'تدرّب على تفكيك المشكلات، اكتشاف الأنماط، كتابة الخطوات، ومراجعة الحل قبل تحويله إلى برنامج.',
    outcomes: ['تقسيم المسائل إلى مهام أصغر', 'اختيار بيانات ومدخلات واضحة', 'اختبار الحل بحالات مختلفة'],
  },
  {
    id: 'internet-explained',
    slug: 'internet-explained',
    title: 'افهم الإنترنت والعالم المتصل',
    eyebrow: 'المستوى 03',
    description:
      'اكتشف كيف تنتقل البيانات بين الأجهزة، وكيف تتعاون الشبكات والمتصفحات والخوادم والمواقع والخدمات.',
    outcomes: ['فهم أساسيات الشبكات والويب', 'التعرف على DNS والاستضافة وواجهات API', 'تمييز أدوار العميل والخادم'],
  },
  {
    id: 'developer-environment',
    slug: 'developer-environment',
    title: 'جهّز نفسك كـ Developer',
    eyebrow: 'المستوى 04',
    description:
      'تعرّف على أدوات العمل اليومية للمطور، من محرر الكود والطرفية إلى Git والتوثيق وتصحيح الأخطاء.',
    outcomes: ['اختيار أدوات مناسبة للمهمة', 'استخدام الطرفية ومحرر الكود', 'البحث عن الأخطاء والتوثيق بفاعلية'],
  },
  {
    id: 'ai-and-future',
    slug: 'ai-and-future',
    title: 'الذكاء الاصطناعي ومستقبل البرمجة',
    eyebrow: 'المستوى 05',
    description:
      'افهم مفاهيم الذكاء الاصطناعي وأدواته، وتعلّم تقييم مخرجاته واستخدامه كمساعد دون تسليم قراراتك له.',
    outcomes: ['التمييز بين AI وMachine Learning وLLM', 'فهم استخدامات وحدود أدوات التوليد', 'مراجعة الكود والمعلومات المولدة'],
  },
  {
    id: 'developer-mindset',
    slug: 'developer-mindset',
    title: 'عقلية المطور والتعلم الذاتي',
    eyebrow: 'المستوى 06',
    description:
      'نظّم رحلة التعلم، وابنِ عادات بحث وممارسة، وتعامل مع الأخطاء والأسئلة التقنية بطريقة تساعدك على الاستمرار.',
    outcomes: ['بناء خطة تعلم قابلة للاستمرار', 'قراءة المراجع وطرح أسئلة واضحة', 'التعامل مع الإحباط والتقدم التدريجي'],
  },
  {
    id: 'choose-your-future',
    slug: 'choose-your-future',
    title: 'اختار مستقبلك التقني',
    eyebrow: 'المستوى 07',
    description:
      'قارن بين مجالات التقنية ومسارات العمل، واربط اهتماماتك بمتطلبات كل تخصص وخطوات استكشافه.',
    outcomes: ['التعرف على التخصصات التقنية', 'مقارنة المهارات والمهام اليومية', 'اختيار تجربة عملية لاستكشاف المسار'],
  },
] as const;

export type AcademyArticle = (typeof curriculum.articles)[number];

export const academyLevels = levelDetails.map(level => ({
  ...level,
  articles: curriculum.articles.filter(article => article.levelId === level.id),
}));

export function getAcademyLevel(slug: string) {
  return academyLevels.find(level => level.slug === slug);
}
