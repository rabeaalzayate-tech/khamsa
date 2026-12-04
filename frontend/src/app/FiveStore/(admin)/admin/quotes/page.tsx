'use client';

import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  MessageSquareQuote,
  Globe,
  Calendar,
  Wallet,
  Phone,
  Mail,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeAdminApi } from '@/lib/api/store-admin.api';
import type { StoreQuoteStatus } from '@/features/store/store.types';
import { useCart } from '@/features/store/cart/CartContext';

const STATUS_LABELS: Record<StoreQuoteStatus, string> = {
  PENDING: 'قيد الانتظار',
  REVIEWED: 'تمت المراجعة',
  QUOTED: 'تم التسعير',
  ACCEPTED: 'مقبول',
  REJECTED: 'مرفوض',
  CONVERTED: 'تم التحويل لطلب',
};

const VALID_NEXT_STATUSES: Record<StoreQuoteStatus, StoreQuoteStatus[]> = {
  PENDING: ['REVIEWED', 'QUOTED', 'ACCEPTED', 'REJECTED'],
  REVIEWED: ['QUOTED', 'ACCEPTED', 'REJECTED'],
  QUOTED: ['ACCEPTED', 'REJECTED'],
  ACCEPTED: ['REJECTED'],
  REJECTED: [],
  CONVERTED: [],
};

interface AdminQuoteItem {
  id: string;
  quoteNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCountry: string;
  budgetRange?: string | null;
  requirements: string;
  adminNotes?: string | null;
  status: StoreQuoteStatus;
  createdAt: string;
  updatedAt?: string;
  product?: { name: string } | null;
}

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
    mutationFn: (payload: {
      id: string;
      status?: StoreQuoteStatus;
      adminNotes?: string;
    }) =>
      storeAdminApi.updateQuote(payload.id, {
        ...(payload.status ? { status: payload.status } : {}),
        ...(payload.adminNotes !== undefined ? { adminNotes: payload.adminNotes } : {}),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'quotes'] });
      notify({ type: 'success', message: 'تم تحديث حالة طلب عرض السعر بنجاح.' });
    },
    onError: error => {
      const msg =
        error instanceof Error && error.message
          ? error.message
          : 'تعذر تحديث حالة طلب العرض.';
      notify({ type: 'error', message: msg });
    },
  });

  const items = (quotesQuery.data?.items ?? []) as AdminQuoteItem[];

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
              مراجعة طلبات البرمجة والأنظمة المخصصة وإدارة حالتها (ADMIN فقط).
            </p>
          </div>
          <select
            aria-label="تصفية طلبات عروض الأسعار حسب الحالة"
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
            <option value="CONVERTED">تم التحويل لطلب</option>
          </select>
        </div>

        {quotesQuery.isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : (
          <div className="space-y-4">
            {items.map(q => {
              const allowedNext = VALID_NEXT_STATUSES[q.status] ?? [];
              const cleanWa = q.customerPhone.replace(/[^0-9]/g, '');
              const formattedDate = new Date(q.createdAt).toLocaleString('ar-EG', {
                dateStyle: 'medium',
                timeStyle: 'short',
              });

              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-border bg-card p-5 space-y-4 text-xs"
                >
                  {/* Top Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono font-black text-primary">
                        {q.quoteNumber}
                      </span>
                      {q.product && (
                        <span className="font-bold text-foreground">
                          • {q.product.name}
                        </span>
                      )}
                    </div>
                    <Badge
                      size="sm"
                      variant={
                        q.status === 'ACCEPTED' || q.status === 'CONVERTED'
                          ? 'success'
                          : q.status === 'REJECTED'
                            ? 'danger'
                            : 'primary'
                      }
                    >
                      {STATUS_LABELS[q.status] ?? q.status}
                    </Badge>
                  </div>

                  {/* Lead Metadata Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 rounded-xl border border-border/70 bg-surface/60 p-3">
                    <div className="flex items-center gap-1.5 text-foreground-secondary">
                      <Globe className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>
                        <strong>الدولة:</strong> {q.customerCountry || 'غير محدد'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground-secondary">
                      <Wallet className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>
                        <strong>النموذج / الميزانية:</strong>{' '}
                        {q.budgetRange || 'غير محدد'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground-secondary">
                      <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>
                        <strong>التواصل المفضل:</strong>{' '}
                        {cleanWa.length >= 8 ? 'واتساب / هاتف' : 'بريد إلكتروني'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-foreground-secondary">
                      <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>
                        <strong>التاريخ:</strong> {formattedDate}
                      </span>
                    </div>
                  </div>

                  {/* Requirements */}
                  <p className="text-foreground-secondary leading-relaxed whitespace-pre-line rounded-xl bg-background/60 p-3 border border-border/50">
                    {q.requirements}
                  </p>

                  {/* Customer Info & Status Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60">
                    <div className="flex flex-wrap items-center gap-3 text-foreground-muted">
                      <span className="font-bold text-foreground">{q.customerName}</span>
                      <a
                        href={`mailto:${q.customerEmail}`}
                        className="inline-flex items-center gap-1 hover:text-primary"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{q.customerEmail}</span>
                      </a>
                      {cleanWa.length >= 8 ? (
                        <a
                          href={`https://wa.me/${cleanWa}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-400 hover:underline font-mono"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span dir="ltr">{q.customerPhone}</span>
                        </a>
                      ) : (
                        <span dir="ltr" className="font-mono">
                          {q.customerPhone}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {allowedNext.includes('REVIEWED') && (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updateMutation.isPending}
                          onClick={() =>
                            updateMutation.mutate({ id: q.id, status: 'REVIEWED' })
                          }
                        >
                          تمت المراجعة
                        </Button>
                      )}
                      {allowedNext.includes('QUOTED') && (
                        <Button
                          size="sm"
                          variant="primary"
                          disabled={updateMutation.isPending}
                          onClick={() =>
                            updateMutation.mutate({ id: q.id, status: 'QUOTED' })
                          }
                        >
                          تم التسعير
                        </Button>
                      )}
                      {allowedNext.includes('ACCEPTED') && (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updateMutation.isPending}
                          className="border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 gap-1"
                          onClick={() =>
                            updateMutation.mutate({ id: q.id, status: 'ACCEPTED' })
                          }
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>قبول</span>
                        </Button>
                      )}
                      {allowedNext.includes('REJECTED') && (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updateMutation.isPending}
                          className="border-red-500/40 text-red-400 hover:bg-red-500/10 gap-1"
                          onClick={() =>
                            updateMutation.mutate({ id: q.id, status: 'REJECTED' })
                          }
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>رفض</span>
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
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
