import React from 'react';
import { Metadata } from 'next';
import { Shield, Lock, Eye, Cookie, FileText, CheckCircle2, Globe2 } from 'lucide-react';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { getSiteUrl } from '@/lib/seo/site-url';

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: 'سياسة الخصوصية',
  description:
    'سياسة الخصوصية لمنصة خمسة برمجة بالبلدي: كيف نقوم بجمع، واستخدام، وحماية بياناتك الشخصية، وإعلانات Google AdSense وملفات تعريف الارتباط.',
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
  },
  openGraph: {
    title: 'سياسة الخصوصية',
    description:
      'سياسة الخصوصية لمنصة خمسة برمجة بالبلدي: الالتزام بحماية بياناتك الشخصية، وسياسات ملفات تعريف الارتباط وإعلانات Google AdSense.',
    url: `${siteUrl}/privacy-policy`,
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6 sm:py-10">
      <ArticleBreadcrumb items={[{ label: 'سياسة الخصوصية' }]} />

      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold">
          <Shield className="h-3.5 w-3.5" />
          <span>الأمان والخصوصية</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight">
          سياسة الخصوصية
        </h1>
        <p className="text-xs text-foreground-muted font-mono">
          آخر تحديث: 30 نوفمبر 2026
        </p>
      </header>

      <div className="space-y-8 text-sm sm:text-base text-foreground-secondary leading-relaxed font-normal bg-card p-6 sm:p-10 rounded-3xl border border-border shadow-card">
        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground flex items-center gap-2">
            <Lock className="h-5 w-5 text-primary" />
            <span>1. مقدمة والتزامنا بالخصوصية</span>
          </h2>
          <p>
            توضح هذه السياسة البيانات التي قد تُعالج عند استخدام منصة <strong>«خمسة برمجة بالبلدي»</strong> (Khamsa Programming)، وأغراض استخدامها، والخيارات المتاحة لك. قد تتغير تفاصيل المعالجة عند تحديث خدمات الموقع أو مزوديه.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground flex items-center gap-2">
            <Eye className="h-5 w-5 text-primary" />
            <span>2. البيانات التي نقوم بجمعها</span>
          </h2>
          <ul className="space-y-2 list-disc list-inside pe-2">
            <li>
              <strong>بيانات الاستخدام والتصفح:</strong> قد تشمل عنوان IP، ومعلومات الجهاز والمتصفح، والصفحات المُشاهدة، ومعلومات ملفات تعريف الارتباط. قد تعالجها خدمات الاستضافة والتحليلات والإعلانات لأغراض تشغيل الموقع وقياس الاستخدام وعرض الإعلانات، وفق إعدادات تلك الخدمات.
            </li>
            <li>
              <strong>بيانات التواصل:</strong> الاسم والبريد الإلكتروني ورقم الهاتف الاختياري ومحتوى الرسالة التي ترسلها عبر نموذج التواصل. نستخدمها للرد ومتابعة الطلب، وقد تعالجها مزودات الخدمة التقنية اللازمة لتشغيل الموقع.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground flex items-center gap-2">
            <Cookie className="h-5 w-5 text-primary" />
            <span>3. ملفات تعريف الارتباط وإعلانات Google AdSense</span>
          </h2>
          <p>
            قد تستخدم المنصة وخدمات أطراف ثالثة، ومنها Google Analytics وGoogle AdSense، ملفات تعريف الارتباط أو تقنيات تخزين مشابهة لقياس الاستخدام وتشغيل الإعلانات وقياسها. وقد تستخدم Google معلومات من زياراتك الحالية أو السابقة لهذا الموقع أو مواقع أخرى لتقديم الإعلانات وفق إعداداتك.
          </p>
          <div className="space-y-3 text-xs sm:text-sm bg-secondary/50 p-5 rounded-2xl border border-border">
            <p className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>قد تستخدم Google ومورّدو الإعلانات ملفات تعريف ارتباط أو معرّفات مشابهة عند تحميل شفرات الإعلانات، حتى إذا لم يظهر إعلان في كل زيارة.</span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>
                يمكنك إدارة خيارات الإعلانات المخصصة من خلال{' '}
                <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">إعدادات إعلانات Google</a>
                {' '}أو خيارات{' '}
                <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">AboutAds</a>.
              </span>
            </p>
            <p className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>
                للمزيد من التفاصيل حول كيفية تعامل Google مع البيانات، يمكنك قراءة{' '}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-bold hover:underline"
                >
                  كيفية استخدام Google للمعلومات من المواقع والتطبيقات التي تستخدم خدماتها
                </a>
                .
              </span>
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground flex items-center gap-2">
            <Globe2 className="h-5 w-5 text-primary" />
            <span>4. إدارة البيانات والاختيارات</span>
          </h2>
          <p>
            يمكنك التواصل معنا لطلب معرفة البيانات التي أرسلتها إلينا أو تصحيحها أو حذفها، مع مراعاة التحقق من الطلب وما تفرضه القوانين المعمول بها. ويمكنك التحكم في ملفات الارتباط من إعدادات المتصفح؛ وقد يؤثر حظر بعضها في وظائف الموقع أو الخدمات الخارجية.
          </p>
          <ul className="space-y-1.5 list-disc list-inside pe-2 text-xs sm:text-sm">
            <li>إدارة تفضيلات الإعلانات من خلال إعدادات Google المرتبطة أعلاه.</li>
            <li>الاطلاع على تفاصيل تقنيات Google عبر{' '}<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary font-bold hover:underline">سياسة Google للمواقع الشريكة</a>.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-foreground flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>5. التواصل بشأن الخصوصية</span>
          </h2>
          <p>
            لأي استفسار أو طلب متعلق ببيانات التواصل التي أرسلتها إلينا، راسل إدارة المنصة عبر البريد الإلكتروني:{' '}
            <a href="mailto:info@khamsaprogramming.com" className="text-primary font-bold font-mono hover:underline">
              info@khamsaprogramming.com
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
