import { FRONTEND_EXTRA_GUIDES } from './frontend-extra-guides';
import type { PracticeSeries } from './frontend-practice-series';

const definitions = [
  { id: 'i18n', title: 'تعدد اللغات ودعم RTL', stage: 'مع CSS وNext.js',
    prerequisites: 'HTML وCSS وReact وطرق التوجيه الأساسية',
    project: 'كتالوج عربي وإنجليزي',
    requirements: ['أنشئ رابطًا لكل لغة مع قاموس مفاتيح متطابق', 'اختبر اتجاه النص وتنسيق الأسعار والتواريخ', 'راجع مشاركة رابط المنتج وتكبير النص'] },
  { id: 'storybook', title: 'Storybook وأنظمة المكونات', stage: 'بعد أساسيات React',
    prerequisites: 'مكونات React وTypeScript',
    project: 'مكتبة زر وحقل وحوار',
    requirements: ['وثّق الحالات الأساسية والحدية بقصص مستقلة', 'اختبر التفاعلات والكيبورد', 'ابنِ Storybook وراجع الحالات مع الفريق'] },
  { id: 'visual', title: 'الاختبارات البصرية باستخدام Playwright', stage: 'بعد اختبارات المتصفح',
    prerequisites: 'Playwright وCSS وسير عمل CI',
    project: 'مراجعة بصرية لصفحة الدفع',
    requirements: ['ثبّت بيانات الاختبار وأحجام العرض', 'راجع الصور المرجعية قبل اعتمادها', 'اختبر فرقًا مقصودًا في CI'] },
  { id: 'component', title: 'اختبارات مكونات React', stage: 'مع React وقبل اختبارات المتصفح',
    prerequisites: 'React وJavaScript وأساسيات الاختبارات',
    project: 'نموذج طلب وبحث قابل للاختبار',
    requirements: ['اختبر الإدخال الصحيح والخاطئ', 'اختبر فشل الشبكة وإعادة المحاولة', 'تحقق من تجاهل الاستجابات القديمة'] },
];
export const FRONTEND_EXTRA_SERIES: PracticeSeries[] = definitions.map(def => ({
  ...def,
  lessons: FRONTEND_EXTRA_GUIDES.filter(guide => guide.series === def.id).map(guide => ({
    slug: guide.slug, title: guide.title, intro: guide.intro,
    explanation: [], code: [], exercise: '', check: '',
  })),
}));
