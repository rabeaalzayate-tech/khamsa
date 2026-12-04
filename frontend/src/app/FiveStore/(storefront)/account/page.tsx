import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, ShoppingBag, Download, KeyRound, Search } from 'lucide-react';
import { CustomerPurchasesClient } from '@/features/store/components/CustomerPurchasesClient';

export const metadata: Metadata = {
  title: 'حسابي ومشترياتي | FiveCode Store — خمسة برمجة بالبلدي',
  description: 'إدارة طلباتك ومشترياتك وتنزيلاتك وتراخيصك في متجر FiveCode Store.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function StoreAccountPage() {
  return (
    <div className="min-h-screen bg-background text-foreground" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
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
          <span className="font-bold text-foreground">حسابي ومشترياتي</span>
        </nav>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-primary">
              <ShoppingBag className="h-4 w-4" />
              <span>بوابة العميل — FiveCode Store</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-foreground">
              حسابي ومشترياتي
            </h1>
            <p className="text-sm text-foreground-muted max-w-2xl">
              تابع حالة طلباتك، أرسل مرجع التحويل للمراجعة، ونزّل ملفاتك وتراخيصك فور تأكيد
              الدفع من الإدارة.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href="/FiveStore/my-downloads"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card hover:border-primary/40 px-3.5 py-2 transition-colors"
            >
              <Download className="h-4 w-4 text-primary" />
              <span>مكتبة التنزيلات</span>
            </Link>
            <Link
              href="/FiveStore/my-licenses"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card hover:border-primary/40 px-3.5 py-2 transition-colors"
            >
              <KeyRound className="h-4 w-4 text-primary" />
              <span>تراخيصي</span>
            </Link>
            <Link
              href="/FiveStore/orders/track"
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card hover:border-primary/40 px-3.5 py-2 transition-colors"
            >
              <Search className="h-4 w-4 text-primary" />
              <span>تتبع الطلب</span>
            </Link>
          </div>
        </header>

        <CustomerPurchasesClient />
      </div>
    </div>
  );
}
