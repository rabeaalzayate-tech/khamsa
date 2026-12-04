import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ChevronLeft,
  FileText,
  ShieldCheck,
  Code2,
  Cloud,
  RefreshCcw,
  Wrench,
  Scale,
  AlertTriangle,
} from 'lucide-react';
import { getSiteUrl } from '@/lib/seo/site-url';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = getSiteUrl();
  return {
    title: 'سياسات المتجر والترخيص والاسترجاع',
    description:
      'نظرة شفافة على آلية تسليم المنتجات الرقمية، الفروق بين الكود المصدري وSaaS، قواعد الترخيص، ومعالجة الحالات الاستثنائية في FiveCode Store.',
    alternates: {
      canonical: `${siteUrl}/FiveStore/policies`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

interface PolicySection {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  titleAr: string;
  titleEn: string;
  points: Array<{ ar: string; en: string }>;
  commercialNote?: { ar: string; en: string };
}

const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'digital-delivery',
    icon: ShieldCheck,
    titleAr: '1. تسليم المنتجات الرقمية وتوفر التنزيلات',
    titleEn: '1. Digital Product Delivery & Download Availability',
    points: [
      {
        ar: 'تُسلم المنتجات الرقمية المتاحة في الكتالوج عبر روابط تنزيل مؤمّنة ومؤقتة (Private R2 Signed URLs) مرتبطة بحالة تأكيد الطلب.',
        en: 'Catalog digital products are delivered via time-limited signed URLs stored in private storage once order confirmation is completed.',
      },
      {
        ar: 'تتوفر التنزيلات عبر صفحة «مكتبة التنزيلات» وفق حد التنزيلات وصلاحية الوصول المحددة لكل منتج في صفحة تفاصيله.',
        en: 'Downloads are accessible through My Downloads according to the download limit and validity window stated on each product.',
      },
      {
        ar: 'بالنسبة لمجموعة الأنظمة البرمجية المعروضة بنظام طلب عرض السعر (FiveCode Software Collection)، لا يتم تسليم كود تلقائيًا عبر المتجر؛ بل يتم تحديد نطاق وموعد التسليم كتابيًا في عرض السعر الرسمي.',
        en: 'For quote-based software concepts (FiveCode Software Collection), no automated source-code delivery occurs online; delivery scope and timeline are confirmed in writing via official quote.',
      },
    ],
  },
  {
    id: 'refund-eligibility',
    icon: RefreshCcw,
    titleAr: '2. سياسة الاسترجاع والحالات الاستثنائية',
    titleEn: '2. Refund Eligibility & Exceptional Cases',
    points: [
      {
        ar: 'نظرًا لطبيعة المنتجات الرقمية القابلة للتنزيل الفوري، قد تختلف أهلية الاسترجاع بين الطلبات التي لم يتم تنزيل ملفاتها بعد والطلبات التي تم تنزيل ملفاتها بالفعل.',
        en: 'Due to the nature of downloadable digital goods, refund eligibility distinguishes between undownloaded items and files that have already been downloaded.',
      },
      {
        ar: 'الملفات التالفة أو المعطوبة: في حال ثبوت تلف ملف رقمي أو تعذر فتحه، يعمل فريق FiveStore على توفير نسخة سليمة أو حل بديل بعد التحقق التقني.',
        en: 'Defective or corrupted files: If a delivered digital file is verified to be corrupted or unusable, the FiveStore team works to provide a working replacement after technical verification.',
      },
      {
        ar: 'المدفوعات المكررة أو المعاملات غير المصرح بها: تُراجع أي حالة دفع مكرر أو معاملة غير مصرح بها عبر التواصل الرسمي مع تقديم رقم الطلب وإثبات العملية.',
        en: 'Duplicate payments or unauthorized transactions: Verified duplicate charges or unauthorized transaction reports are reviewed through official support channels with order reference and proof of payment.',
      },
    ],
    commercialNote: {
      ar: 'ملاحظة تجارية: المدة الدقيقة لنافذة الاسترجاع وشروط الإلغاء التفصيلية للخدمات المخصصة تُؤكد كتابيًا ضمن عرض السعر أو فاتورة الطلب الرسمي.',
      en: 'Commercial note: Exact refund windows and custom-service cancellation schedules are confirmed explicitly in the official quote or order agreement.',
    },
  },
  {
    id: 'source-code-licensing',
    icon: Code2,
    titleAr: '3. ترخيص الكود المصدري والملكية الفكرية',
    titleEn: '3. Source Code Licensing & Intellectual Property',
    points: [
      {
        ar: 'الاستخدام الشخصي مقابل الاستخدام التجاري: يحدد نوع الترخيص المذكور في المنتج أو عرض السعر ما إذا كان الاستخدام مخصصًا لمشروع فردي/شخصي أو لنشاط تجاري أو متعدد الفروع.',
        en: 'Personal vs. commercial use: The license tier stated on the product or official quote governs whether usage is permitted for personal/learning use, single-business commercial use, or multi-branch deployment.',
      },
      {
        ar: 'قيود إعادة التوزيع وإعادة البيع: لا يمنح شراء الكود المصدري حق إعادة بيعه أو نشره للعامة أو إعادة توزيعه كمنتج منافس أو قالب مستقل ما لم ينص عقد ترخيص مكتوب وصريح على خلاف ذلك.',
        en: 'Redistribution & resale restrictions: Purchasing a source-code license does not grant the right to resell, publish publicly, or redistribute the codebase as a competing product or template unless explicitly granted in writing.',
      },
      {
        ar: 'الملكية الفكرية: تبقى جميع حقوق العلامة التجارية والتصاميم والهيكلة الأصلية محفوظة لمنصة FiveCode Store / خمسة برمجة بالبلدي وفق نطاق الترخيص الممنوح للعميل.',
        en: 'Intellectual property: Brand assets, original UI designs, and underlying architecture remain the intellectual property of FiveCode Store / Khamsa Programming subject to the granted customer license.',
      },
    ],
  },
  {
    id: 'saas-vs-source',
    icon: Cloud,
    titleAr: '4. الفرق بين اشتراك SaaS وامتلاك رخصة الكود المصدري',
    titleEn: '4. SaaS Access vs. Lifetime Source Code License',
    points: [
      {
        ar: 'خيار SaaS (شهري أو سنوي): يمنح حق الوصول واستخدام النظام على بنية مستضافة طوال مدة التعاقد المتفق عليها، ولا ينقل ملكية الكود المصدري للعميل.',
        en: 'SaaS Access (Monthly or Annual): Grants hosted access to use the software during the active agreement term and does not transfer source-code ownership.',
      },
      {
        ar: 'خيار رخصة الكود المصدري مدى الحياة: نموذج شراء لمرة واحدة يتيح الاستضافة الذاتية (Self-Hosting) على خوادم العميل الخاصة وفق حدود الترخيص المتفق عليها.',
        en: 'Lifetime Source Code License: One-time licensed acquisition intended for self-hosting on the customer’s own infrastructure under agreed license boundaries.',
      },
      {
        ar: 'لا توجد حاليًا بوابة دفع متكرر آلية مفعّلة في المتجر؛ يتم تأكيد كافة شروط الاستضافة والتجديد والتركيب كتابيًا عبر عرض السعر الرسمي.',
        en: 'Automated recurring checkout is not currently enabled online; hosting, renewal, and installation terms are confirmed in writing via official quote.',
      },
    ],
  },
  {
    id: 'custom-dev-support',
    icon: Wrench,
    titleAr: '5. خدمات البرمجة المخصصة ونطاق الدعم الفني',
    titleEn: '5. Custom Development Services & Support Scope',
    points: [
      {
        ar: 'تخضع طلبات التخصيص والبرمجة المخصصة لمواصفات فنية وجدول تسليم ومراحل اعتماد يتم الاتفاق عليها كتابيًا قبل بدء التنفيذ.',
        en: 'Custom development and tailoring requests are governed by written technical specifications, milestones, and acceptance criteria agreed prior to kickoff.',
      },
      {
        ar: 'نطاق الدعم الفني والتحديثات (مثل مدة التحديثات المجانية أو التركيب على خادم العميل) يُحدد صراحةً في وصف المنتج أو عرض السعر الرسمي.',
        en: 'Technical support scope, installation assistance, and update policies are defined explicitly in the product specification or official quote.',
      },
    ],
  },
  {
    id: 'customer-responsibilities',
    icon: Scale,
    titleAr: '6. مسؤوليات العميل',
    titleEn: '6. Customer Responsibilities',
    points: [
      {
        ar: 'تقديم بيانات تواصل صحيحة عند إنشاء الطلب أو إرسال طلب عرض السعر، والحفاظ على سرية مفاتيح التفعيل وروابط التنزيل الخاصة.',
        en: 'Providing accurate contact information when placing orders or quote requests, and keeping license keys and private download links confidential.',
      },
      {
        ar: 'التأكد من توافق بيئة التشغيل والاستضافة الذاتية مع المتطلبات التقنية المعلنة قبل شراء أي منتج مخصص للاستضافة الذاتية.',
        en: 'Verifying that self-hosted server environments meet stated technical requirements prior to purchasing self-hosted software.',
      },
      {
        ar: 'الالتزام بحدود الترخيص الممنوح وعدم مشاركة الملفات الخاصة أو الكود المصدري مع أطراف غير مصرح لها.',
        en: 'Complying with license boundaries and refraining from unauthorized sharing of private files or source code.',
      },
    ],
  },
];

export default function FiveStorePoliciesPage() {
  return (
    <div className="min-h-screen text-white space-y-10 pb-10" dir="rtl">
      {/* Breadcrumb */}
      <nav
        aria-label="مسار التنقل"
        className="flex flex-wrap items-center gap-2 text-xs text-white/65 border-b border-white/10 pb-4"
      >
        <Link href="/FiveStore" className="hover:text-[#FFD400] transition-colors">
          المتجر
        </Link>
        <ChevronLeft className="h-3.5 w-3.5 text-white/40" />
        <span className="font-bold text-white">سياسات المتجر والترخيص والاسترجاع</span>
      </nav>

      {/* Header */}
      <header className="rounded-3xl border border-white/10 bg-[#111318] p-6 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#FFD400]/35 bg-[#FFD400]/10 px-3.5 py-1 text-xs font-black text-[#FFD400]">
          <FileText className="h-3.5 w-3.5" />
          <span>FiveCode Store Policies • Arabic &amp; English</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight">
          سياسات التسليم الرقمي والترخيص والاسترجاع
        </h1>
        <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-3xl">
          توضح هذه الصفحة الإطار التشغيلي والتجاري لمتجر FiveCode Store بشفافية كاملة
          بخصوص تسليم المنتجات الرقمية، الفروق بين الاشتراك السحابي (SaaS) ورخصة الكود
          المصدري، والخدمات المخصصة. تخضع البنود التفصيلية لكل اتفاقية لما يُعتمد كتابيًا
          في عرض السعر الرسمي أو فاتورة الطلب.
        </p>
        <p className="text-xs text-white/55 leading-relaxed max-w-3xl" dir="ltr">
          This page outlines the factual operating framework of FiveCode Store regarding
          digital delivery, SaaS vs. source-code licensing, custom services, and support
          boundaries. Specific commercial terms are confirmed in writing per official quote
          or order agreement.
        </p>
      </header>

      {/* Policy Sections */}
      <div className="space-y-6">
        {POLICY_SECTIONS.map(section => {
          const Icon = section.icon;
          return (
            <section
              key={section.id}
              id={section.id}
              className="rounded-2xl border border-white/10 bg-[#12141A] p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl border border-[#FFD400]/30 bg-[#FFD400]/10 text-[#FFD400] flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-black text-white">
                    {section.titleAr}
                  </h2>
                  <p className="text-xs font-semibold text-white/55" dir="ltr">
                    {section.titleEn}
                  </p>
                </div>
              </div>

              <ul className="space-y-4">
                {section.points.map(point => (
                  <li
                    key={point.en}
                    className="rounded-xl border border-white/10 bg-black/25 p-4 space-y-2"
                  >
                    <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                      {point.ar}
                    </p>
                    <p className="text-xs text-white/55 leading-relaxed" dir="ltr">
                      {point.en}
                    </p>
                  </li>
                ))}
              </ul>

              {section.commercialNote && (
                <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-200 leading-relaxed">
                  <AlertTriangle className="h-4 w-4 text-amber-300 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{section.commercialNote.ar}</p>
                    <p className="text-amber-200/75" dir="ltr">
                      {section.commercialNote.en}
                    </p>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Related Legal Links */}
      <section className="rounded-2xl border border-white/10 bg-[#111318] p-6 flex flex-wrap items-center justify-between gap-4 text-xs">
        <span className="text-white/70 font-bold">
          روابط قانونية إضافية لمنصة خمسة برمجة بالبلدي:
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/privacy-policy" className="text-[#FFD400] hover:underline">
            سياسة الخصوصية
          </Link>
          <Link href="/terms" className="text-[#FFD400] hover:underline">
            الشروط والأحكام
          </Link>
          <Link href="/disclaimer" className="text-[#FFD400] hover:underline">
            إخلاء المسؤولية
          </Link>
          <Link href="/cookie-policy" className="text-[#FFD400] hover:underline">
            سياسة الكوكيز
          </Link>
        </div>
      </section>
    </div>
  );
}
