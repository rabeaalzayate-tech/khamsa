import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { StoreAuthForm } from '@/features/store/components/StoreAuthForm';
import { Skeleton } from '@/components/ui/Skeleton';

export const metadata: Metadata = {
  title: 'تسجيل الدخول | FiveCode Store — خمسة برمجة بالبلدي',
  description: 'سجّل دخولك إلى متجر FiveCode Store لإتمام الشراء ومتابعة مشترياتك.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function StoreLoginPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4" dir="rtl">
      <Suspense fallback={<Skeleton className="max-w-md mx-auto h-96 rounded-3xl" />}>
        <StoreAuthForm mode="login" />
      </Suspense>
    </div>
  );
}
