'use client';

import React from 'react';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { StoreAnalyticsView } from '@/features/store/components/admin/StoreAnalyticsView';

export default function AdminStoreAnalyticsPage() {
  return (
    <AdminOnlyGuard>
      <StoreAnalyticsView
        title="تحليلات المبيعات والتقارير"
        subtitle="تقارير الإيرادات المنفصلة حسب العملة وأكثر المشاريع مبيعاً."
      />
    </AdminOnlyGuard>
  );
}
