'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/features/auth';
import { Button } from '@/components/ui/Button';

export function AdminOnlyGuard({ children }: { children: React.ReactNode }) {
  const { isAdmin } = useAuth();

  if (!isAdmin) {
    return (
      <div className="rounded-2xl border border-destructive/30 bg-card p-8 text-center space-y-4 max-w-md mx-auto my-12">
        <div className="h-12 w-12 rounded-2xl bg-destructive/15 text-destructive flex items-center justify-center mx-auto">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h2 className="text-lg font-black text-foreground">صلاحية المدير مطلوبة</h2>
        <p className="text-xs text-foreground-muted leading-relaxed">
          هذا القسم متاح لمديري النظام (ADMIN) فقط لحماية البيانات المالية ومعلومات العملاء.
        </p>
        <Link href="/FiveStore/admin/products" className="inline-block">
          <Button size="sm" variant="outline">
            الانتقال إلى إدارة المنتجات
          </Button>
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
