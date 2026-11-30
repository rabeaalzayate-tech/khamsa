import React from 'react';
import { Metadata } from 'next';
import { Cookie, Settings2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'سياسة ملفات تعريف الارتباط',
  description:
    'تعرف على كيفية استخدام منصة خمسة برمجة بالبلدي لملفات تعريف الارتباط (Cookies)، أنواعها، وكيفية التحكم بها في متصفحك.',
  alternates: {
    canonical: `${siteUrl}/cookie-policy`,
  },
  openGraph: {
    title: 'سياسة ملفات تعريف الارتباط',
    description:
      'تعرف على كيفية استخدام منصة خمسة برمجة بالبلدي لملفات تعريف الارتباط (Cookies)، أنواعها، وكيفية التحكم بها في متصفحك.',
    url: `${siteUrl}/cookie-policy`,
    type: 'website',
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6 sm:py-10">
      <ArticleBreadcrumb items={[{ label: 'سياسة ملفات تعريف الارتباط' }]} />

      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
          <Cookie className="h-3.5 w-3.5" />
          <span>ملفات تعريف الارتباط</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight">
          سياسة ملفات تعريف الارتباط
        </h1>
        <p className="text-xs text-foreground-muted font-mono">
          آخر تحديث: 30 نوفمبر 2026
        </p>
      </header>

      <div className="space-y-8 text-sm sm:text-base text-foreground-secondary leading-relaxed font-normal bg-card p-6 sm:p-10 rounded-3xl border border-border shadow-card">
        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground">1. ما هي ملفات تعريف الارتباط (Cookies)؟</h2>
          <p>
            ملفات تعريف الارتباط هي ملفات نصية صغيرة يتم تخزينها على جهاز الكمبيوتر أو هاتفك الذكي بواسطة المتصفح عند زيارتك لموقع ما. تساعد هذه الملفات الموقع على تذكر تفضيلاتك (مثل الوضع الداكن، وحجم الخطوط، وحالة تسجيل الدخول) لتحسين تجربة التصفح.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-black text-foreground">2. أنواع الكوكيز التي نستخدمها</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-secondary/50 border border-border space-y-2">
              <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                ملفات الارتباط الضرورية (Essential)
              </span>
              <p className="text-xs text-foreground-muted leading-relaxed">
                ضرورية لعمل الموقع الأساسي مثل التصفح الآمن، حفظ تفضيلات الوضع الليلي، والحماية من الهجمات.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/50 border border-border space-y-2">
              <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <Settings2 className="h-4 w-4 text-primary" />
                ملفات التحليلات (Analytics)
              </span>
              <p className="text-xs text-foreground-muted leading-relaxed">
                تساعد أدوات التحليلات المستخدمة على قياس استخدام الصفحات وتحسين الموقع. وتعتمد البيانات التي تجمعها على إعدادات الأداة.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/50 border border-border space-y-2">
              <span className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                ملفات الإعلانات والتخصيص (Advertising)
              </span>
              <p className="text-xs text-foreground-muted leading-relaxed">
                قد تستخدمها Google وشركاء الإعلانات عند تحميل شفرات الإعلانات لعرض الإعلانات وقياسها. وقد تُستخدم معلومات من زيارات سابقة أو حالية لتخصيص الإعلانات بحسب إعداداتك.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground">3. كيفية التحكم في ملفات تعريف الارتباط</h2>
          <p>
            يمكنك حظر ملفات تعريف الارتباط أو حذفها من إعدادات المتصفح. كما يمكنك إدارة الإعلانات المخصصة عبر{' '}
            <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">إعدادات إعلانات Google</a>
            {' '}و{' '}
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">AboutAds</a>.
            إشعار الكوكيز الظاهر على الموقع للتعريف فقط؛ زر إغلاقه لا يوقف أدوات التحليلات أو الإعلانات ولا يسجل اختيار موافقة أو رفض. عند عرض إعلانات مخصصة لمستخدمين في المنطقة الاقتصادية الأوروبية أو المملكة المتحدة أو سويسرا، توجب Google استخدام منصة موافقة معتمدة ومتكاملة مع إطار IAB TCF؛ يمكن إعداد رسالة Google المعتمدة من صفحة Privacy & messaging في حساب AdSense.
          </p>
        </section>
      </div>
    </div>
  );
}
