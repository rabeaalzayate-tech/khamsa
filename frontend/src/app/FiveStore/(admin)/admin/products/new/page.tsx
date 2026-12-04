'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { StoreProductForm } from '@/features/store/components/admin/StoreProductForm';

export default function NewStoreProductPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-xs text-foreground-muted">
        <Link href="/FiveStore/admin/products" className="hover:text-primary">
          منتجات المتجر
        </Link>
        <ChevronLeft className="h-3.5 w-3.5" />
        <span className="font-bold text-foreground">منتج جديد</span>
      </div>

      <div>
        <h1 className="text-2xl font-black text-foreground">إضافة مشروع رقمي جديد</h1>
        <p className="text-xs text-foreground-muted">
          أضف بيانات المشروع والتسعير والصور، ثم ارفع ملفات المصدر الخاصة.
        </p>
      </div>

      <StoreProductForm />
    </div>
  );
}
