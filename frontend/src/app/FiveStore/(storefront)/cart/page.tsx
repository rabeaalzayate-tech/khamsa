import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { CartPageClient } from '@/features/store/components/CartPageClient';

export const metadata: Metadata = {
  title: 'سلة مشترياتك | FiveCode Store — خمسة برمجة بالبلدي',
  description: 'راجع مشاريعك ومنتجاتك في سلة المشتريات قبل إتمام عملية الشراء.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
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
          <span className="font-bold text-foreground">سلة المشتريات</span>
        </nav>

        <header className="space-y-2 border-b border-border pb-6">
          <h1 className="text-2xl sm:text-4xl font-black text-foreground">
            سلة مشترياتك
          </h1>
          <p className="text-sm text-foreground-muted">
            راجع مشاريعك ومنتجاتك قبل إتمام عملية الشراء.
          </p>
        </header>

        <CartPageClient />
      </div>
    </div>
  );
}
