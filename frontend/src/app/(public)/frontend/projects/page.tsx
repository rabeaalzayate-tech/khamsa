import Link from 'next/link';
import type { Metadata } from 'next';
import { FRONTEND_PROJECTS } from '@/data/frontend-projects';
import { ArticleBreadcrumb } from '@/components/articles/ArticleBreadcrumb';
import { getSiteUrl } from '@/lib/seo/site-url';

export const metadata: Metadata = {
  title: 'مشاريع الفرونت إند العملية مع كود البداية والحل',
  description: 'حمّل ١٣ مشروعًا تطبيقيًا للفرونت إند مع كود بداية وحل واختبارات وتعليمات تشغيل.',
  alternates: { canonical: getSiteUrl() + '/frontend/projects' },
};

export default function FrontendProjectsPage() {
  return <div dir="rtl" className="space-y-8">
    <ArticleBreadcrumb items={[
      { label: 'خارطة الفرونت إند', href: '/frontend/roadmap' }, { label: 'المشاريع العملية' },
    ]} />
    <header className="rounded-3xl border border-border bg-card p-5 sm:p-8">
      <h1 className="text-3xl font-black text-foreground">مشاريع الفرونت إند العملية</h1>
      <p className="mt-3 max-w-3xl text-foreground-secondary">
        لكل مرحلة ملف مضغوط يحتوي على starter للتجربة وsolution للحل واختبارات وتعليمات تشغيل.
        استخدم Node.js 24 لتشغيل الأمثلة، وثبّت الحزم داخل المشروع الذي اخترته عند الحاجة.
      </p>
      <a href="/downloads/frontend-all-projects.zip" download className="mt-4 inline-flex rounded-xl bg-primary px-4 py-2 font-bold text-primary-foreground">
        تحميل المشاريع كلها
      </a>
    </header>
    <div className="grid gap-5 md:grid-cols-2">
      {FRONTEND_PROJECTS.map((project, index) => <section key={project.id} className="rounded-2xl border border-border bg-card p-5">
        <p className="text-xs font-bold text-primary">المشروع {index + 1}</p>
        <h2 className="mt-2 text-xl font-black text-foreground">{project.title}</h2>
        <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-foreground-secondary">
          {project.tasks.map(task => <li key={task}>{task}</li>)}
        </ul>
        <a href={'/downloads/frontend-' + project.id + '.zip'} download
          className="mt-4 inline-flex rounded-xl border border-border px-4 py-2 font-bold text-primary">
          تحميل البداية والحل
        </a>
      </section>)}
    </div>
    <Link href="/frontend/roadmap" className="inline-flex font-bold text-primary hover:underline">العودة لخارطة الطريق ←</Link>
  </div>;
}
