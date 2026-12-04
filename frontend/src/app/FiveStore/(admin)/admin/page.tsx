'use client';

import React from 'react';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { StoreAnalyticsView } from '@/features/store/components/admin/StoreAnalyticsView';

export default function AdminStoreOverviewPage() {
  return (
    <AdminOnlyGuard>
      <StoreAnalyticsView
        title="لوحة تحكم متجر FiveCode"
        subtitle="نظرة عامة على الإيرادات والطلبات وأداء المشاريع الرقمية."
      />
    </AdminOnlyGuard>
  );
}
