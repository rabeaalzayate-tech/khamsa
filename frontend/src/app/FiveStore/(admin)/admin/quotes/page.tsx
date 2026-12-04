'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { MessageSquareQuote } from 'lucide-react';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import type { StoreQuoteStatus } from '@/features/store/store.types';
import { useCart } from '@/features/store/cart/CartContext';

export default function FiveStoreAdminQuotesPage() {
  const queryClient = useQueryClient();
  const { notify } = useCart();
  const [statusFilter, setStatusFilter] = useState<StoreQuoteStatus | ''>('');

  const quotesQuery = useQuery({
    queryKey: ['admin', 'store', 'quotes', statusFilter],
    queryFn: async () =>
      (await storeAdminApi.listQuotes({ status: statusFilter || undefined })).data,
  });

  const updateMutation = useMutation({
    mutationFn: (payload: { id: string; status: StoreQuoteStatus }) =>
      storeAdminApi.updateQuote(payload.id, { status: payload.status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'quotes'] });
      notify({ type: 'success', message: 'تم تحديث حالة طلب العرض.' });
    },
  });

  const items = (quotesQuery.data?.items ?? []) as Array<{
    id: string;
    quoteNumber: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    requirements: string;
    status: StoreQuoteStatus;
    createdAt: string;
    product?: { name: string } | null;
  }>;

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
              <MessageSquareQuote className="h-6 w-6 text-primary" />
              <span>طلبات عروض الأسعار</span>
            </h1>
            <p className="text-xs text-foreground-muted mt-1">
              مراجعة طلبات البرمجة والخدمات المخصصة (ADMIN فقط).
            </p>
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value as StoreQuoteStatus | '')}
            className="h-10 rounded-xl border border-border bg-surface px-3 text-xs font-bold"
          >
            <option value="">كل الحالات</option>
            <option value="PENDING">قيد الانتظار</option>
            <option value="REVIEWED">تمت المراجعة</option>
            <option value="QUOTED">تم التسعير</option>
            <option value="ACCEPTED">مقبول</option>
            <option value="REJECTED">مرفوض</option>
          </select>
        </div>

        {quotesQuery.isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : (
          <div className="space-y-3">
            {items.map(q => (
              <div
                key={q.id}
                className="rounded-2xl border border-border bg-card p-5 space-y-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono font-black text-primary">
                      {q.quoteNumber}
                    </span>
                    {q.product && (
                      <span className="mr-2 font-bold text-foreground">
                        • {q.product.name}
                      </span>
                    )}
                  </div>
                  <Badge size="sm" variant="primary">
                    {q.status}
                  </Badge>
                </div>
                <p className="text-foreground-secondary leading-relaxed">
                  {q.requirements}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/60">
                  <span className="text-foreground-muted">
                    {q.customerName} — {q.customerEmail} — {q.customerPhone}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateMutation.mutate({ id: q.id, status: 'REVIEWED' })
                      }
                    >
                      تمت المراجعة
                    </Button>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() =>
                        updateMutation.mutate({ id: q.id, status: 'QUOTED' })
                      }
                    >
                      تم التسعير
                    </Button>
                  </div>
                </div>
              </div>
            ))}
            {items.length === 0 && (
              <div className="rounded-2xl border border-border bg-card p-8 text-center text-xs text-foreground-muted">
                لا توجد طلبات عروض أسعار حالياً.
              </div>
            )}
          </div>
        )}
      </div>
    </AdminOnlyGuard>
  );
}
