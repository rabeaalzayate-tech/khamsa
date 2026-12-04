import React from 'react';
import type { Metadata } from 'next';
import { KeyRound } from 'lucide-react';
import { MyLicensesClient } from '@/features/store/components/MyLicensesClient';

export const metadata: Metadata = {
  title: 'تراخيصي البرمجية',
  description: 'إدارة تراخيص الأنظمة البرمجية، التفعيلات، والتحديثات في FiveCode Store.',
  robots: { index: false, follow: false },
};

export default function MyLicensesPage() {
  return (
    <div className="container mx-auto px-4 py-10 space-y-8">
      <div className="max-w-2xl mx-auto text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold">
          <KeyRound className="h-3.5 w-3.5" />
          <span>إدارة التراخيص البرمجية</span>
        </div>
        <h1 className="text-3xl font-black text-foreground">تراخيصي البرمجية</h1>
        <p className="text-sm text-foreground-muted">
          استعرض تراخيص الأنظمة الخاصة بك، عدد التفعيلات المتاحة، وحالة التحديثات.
        </p>
      </div>

      <MyLicensesClient />
    </div>
  );
}
