import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, Search } from 'lucide-react';
import { OrderTrackClient } from '@/features/store/components/OrderTrackClient';
import { Skeleton } from '@/components/ui/Skeleton';

export const metadata: Metadata = {
  title: 'متابعة حالة الطلب | FiveCode Store — خمسة برمجة بالبلدي',
  description: 'تتبع حالة طلبك ومراجعة الدفع ومواعيد التسليم في متجر FiveCode Store.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function OrdersTrackAliasPage() {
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
          <span className="font-bold text-foreground">متابعة الطلب</span>
        </nav>

        <header className="text-center space-y-2 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 text-xs font-black text-primary">
            <Search className="h-4 w-4" />
            <span>تتبع الطلبات</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-foreground">
            متابعة حالة طلبك
          </h1>
          <p className="text-sm text-foreground-muted">
            تابع حالة الطلب والدفع والملفات المتاحة، أو استعد وصولك لطلبك عبر رمز الاستعادة.
          </p>
        </header>

        <Suspense fallback={<Skeleton className="max-w-lg mx-auto h-72 rounded-3xl" />}>
          <OrderTrackClient />
        </Suspense>
      </div>
    </div>
  );
}
