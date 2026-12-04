import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, Download } from 'lucide-react';
import { MyDownloadsClient } from '@/features/store/components/MyDownloadsClient';
import { Skeleton } from '@/components/ui/Skeleton';

export const metadata: Metadata = {
  title: 'مكتبتك الرقمية | FiveCode Store — خمسة برمجة بالبلدي',
  description: 'المشاريع والملفات التي قمت بشرائها من متجر FiveCode Store.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyDownloadsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <nav
          aria-label="مسار التنقل"
          className="flex items-center gap-2 text-xs text-foreground-muted"
        >
          <Link href="/" className="hover:text-primary transition-colors">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <Link href="/FiveStore" className="hover:text-primary transition-colors">
            المتجر
          </Link>
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="font-bold text-foreground">مكتبتك الرقمية</span>
        </nav>

        <header className="space-y-2 border-b border-border pb-6">
          <div className="flex items-center gap-2 text-primary text-xs font-black">
            <Download className="h-4 w-4" />
            <span>FiveCode Digital Library</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-foreground">
            مكتبتك الرقمية
          </h1>
          <p className="text-sm text-foreground-muted">
            المشاريع والملفات التي قمت بشرائها.
          </p>
        </header>

        <Suspense fallback={<Skeleton className="max-w-lg mx-auto h-72 rounded-3xl" />}>
          <MyDownloadsClient />
        </Suspense>
      </div>
    </div>
  );
}
