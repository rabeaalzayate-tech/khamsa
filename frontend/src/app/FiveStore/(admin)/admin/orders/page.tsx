'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Search,
  Eye,
  ShoppingBag,
  CheckCircle2,
  XCircle,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/ui/Pagination';
import { Skeleton } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/ui/ErrorState';
import { EmptyState } from '@/components/ui/EmptyState';
import { AdminOnlyGuard } from '@/features/store/components/admin/AdminOnlyGuard';
import { storeAdminApi, type AdminOrderSummary } from '@/lib/api/store-admin.api';
import { formatMinorPrice, type StoreCurrency } from '@/features/store/store.types';
import { escapeHtml, khamsaSwal } from '@/lib/ui/swal';
import {
  getOrderStatusBadgeVariant,
  getPaymentStatusBadgeVariant,
  normalizeWhatsAppNumber,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  type StoreOrderStatus,
  type StorePaymentStatus,
} from '@/features/store/orders/order.utils';

export default function AdminStoreOrdersPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [currency, setCurrency] = useState<StoreCurrency | ''>('');
  const [orderStatus, setOrderStatus] = useState<StoreOrderStatus | ''>('');
  const [paymentStatus, setPaymentStatus] = useState<StorePaymentStatus | ''>('');
  const [actionMessage, setActionMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [busyOrderId, setBusyOrderId] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [
      'admin',
      'store',
      'orders',
      page,
      search,
      currency,
      orderStatus,
      paymentStatus,
    ],
    queryFn: async () =>
      (
        await storeAdminApi.getOrders({
          page,
          limit: 20,
          search: search.trim() || undefined,
          currency: currency || undefined,
          orderStatus: orderStatus || undefined,
          paymentStatus: paymentStatus || undefined,
        })
      ).data,
  });

  const confirmMutation = useMutation({
    mutationFn: async (order: AdminOrderSummary) => {
      setBusyOrderId(order.id);
      const ref = order.payments?.[0]?.reference ?? undefined;
      return storeAdminApi.confirmPayment(order.id, {
        reference: ref,
        notes: 'Confirmed from admin orders table',
      });
    },
    onSuccess: (_res, order) => {
      const successText = `تم تأكيد الدفع للطلب ${order.orderNumber} وتفعيل تنزيلات العميل بنجاح.`;
      setActionMessage({
        type: 'success',
        text: successText,
      });
      void khamsaSwal.fire({
        icon: 'success',
        title: 'تم تأكيد الدفع بنجاح',
        text: successText,
        confirmButtonText: 'حسناً',
      });
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'orders'] });
      queryClient.invalidateQueries({
        queryKey: ['admin', 'store', 'order-notifications'],
      });
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'تعذر تأكيد الدفع.';
      setActionMessage({ type: 'error', text: msg });
      void khamsaSwal.fire({
        icon: 'error',
        title: 'تعذر تأكيد الدفع',
        text: msg,
        confirmButtonText: 'إغلاق',
        confirmButtonColor: '#EF4444',
      });
    },
    onSettled: () => setBusyOrderId(null),
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ order, reason }: { order: AdminOrderSummary; reason: string }) => {
      setBusyOrderId(order.id);
      return storeAdminApi.rejectPayment(order.id, {
        reference: order.payments?.[0]?.reference ?? undefined,
        notes: reason,
      });
    },
    onSuccess: (_res, { order }) => {
      const successText = `تم رفض الدفع للطلب ${order.orderNumber}.`;
      setActionMessage({
        type: 'success',
        text: successText,
      });
      void khamsaSwal.fire({
        icon: 'info',
        title: 'تم رفض الدفع',
        text: successText,
        confirmButtonText: 'حسناً',
        confirmButtonColor: '#F59E0B',
      });
      queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'orders'] });
      queryClient.invalidateQueries({
        queryKey: ['admin', 'store', 'order-notifications'],
      });
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'تعذر رفض الدفع.';
      setActionMessage({ type: 'error', text: msg });
      void khamsaSwal.fire({
        icon: 'error',
        title: 'تعذر رفض الدفع',
        text: msg,
        confirmButtonText: 'إغلاق',
        confirmButtonColor: '#EF4444',
      });
    },
    onSettled: () => setBusyOrderId(null),
  });

  const handleQuickConfirm = async (order: AdminOrderSummary) => {
    const reference = order.payments?.[0]?.reference;
    const priceLabel = formatMinorPrice(order.totalMinor, order.currency);
    const refHtml = reference
      ? `<div style="margin-top:10px;padding:8px 12px;border-radius:10px;background:#1E293B;border:1px solid #334155;font-family:monospace;font-size:13px;color:#FBBF24;">مرجع التحويل: ${escapeHtml(reference)}</div>`
      : '';

    const result = await khamsaSwal.fire({
      icon: 'question',
      title: 'تأكيد الدفع للطلب؟',
      html: `
        <div dir="rtl" style="text-align:right;">
          <p>هل تريد تأكيد الدفع للطلب <strong style="color:#FFF;">${escapeHtml(order.orderNumber)}</strong> بقيمة <strong style="color:#34D399;">${escapeHtml(priceLabel)}</strong>؟</p>
          ${refHtml}
          <p style="margin-top:10px;font-size:12px;color:#94A3B8;">سيتم فتح التنزيلات والتراخيص للعميل فوراً.</p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: 'تأكيد الدفع',
      cancelButtonText: 'إلغاء',
      confirmButtonColor: '#10B981',
    });

    if (!result.isConfirmed) return;
    setActionMessage(null);
    confirmMutation.mutate(order);
  };

  const handleQuickReject = async (order: AdminOrderSummary) => {
    const result = await khamsaSwal.fire({
      icon: 'warning',
      title: `رفض الدفع للطلب ${order.orderNumber}`,
      input: 'textarea',
      inputLabel: 'سبب رفض الدفع',
      inputValue: 'لم يتم التحقق من التحويل',
      inputPlaceholder: 'اكتب سبب الرفض بوضوح للعميل...',
      showCancelButton: true,
      confirmButtonText: 'تأكيد الرفض',
      cancelButtonText: 'إلغاء',
      confirmButtonColor: '#EF4444',
      inputValidator: value => {
        if (!value || !value.trim()) {
          return 'يرجى إدخال سبب رفض الدفع';
        }
        return undefined;
      },
    });

    if (!result.isConfirmed || !result.value) return;
    setActionMessage(null);
    rejectMutation.mutate({ order, reason: String(result.value).trim() });
  };

  const orders = data?.items ?? [];
  const pagination = data?.pagination;

  return (
    <AdminOnlyGuard>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-foreground">إدارة الطلبات</h1>
            <p className="text-xs sm:text-sm text-foreground-muted">
              مراجعة الطلبات، فحص مراجع التحويل، وتأكيد أو رفض المدفوعات وتفعيل التسليم.
            </p>
          </div>
          <Button
            type="button"
            variant={paymentStatus === 'UNDER_REVIEW' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => {
              setPaymentStatus(prev => (prev === 'UNDER_REVIEW' ? '' : 'UNDER_REVIEW'));
              setPage(1);
            }}
            className="text-xs font-bold"
          >
            {paymentStatus === 'UNDER_REVIEW'
              ? 'عرض جميع الطلبات'
              : 'طلبات بانتظار مراجعة الدفع'}
          </Button>
        </div>

        {actionMessage && (
          <div
            className={`rounded-2xl border p-3.5 text-xs font-bold ${
              actionMessage.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-red-500/30 bg-red-500/10 text-red-300'
            }`}
          >
            {actionMessage.text}
          </div>
        )}

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="relative sm:col-span-2">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground-muted" />
            <Input
              placeholder="ابحث برقم الطلب، اسم العميل، البريد، أو الهاتف..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pr-9"
            />
          </div>

          <select
            aria-label="تصفية حسب العملة"
            value={currency}
            onChange={e => {
              setCurrency(e.target.value as StoreCurrency | '');
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
          >
            <option value="">كل العملات (EGP / USD)</option>
            <option value="EGP">جنيه مصري (EGP)</option>
            <option value="USD">دولار أمريكي (USD)</option>
          </select>

          <select
            aria-label="تصفية حسب حالة الدفع"
            value={paymentStatus}
            onChange={e => {
              setPaymentStatus(e.target.value as StorePaymentStatus | '');
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
          >
            <option value="">كل حالات الدفع</option>
            {Object.entries(PAYMENT_STATUS_LABELS).map(([k, lbl]) => (
              <option key={k} value={k}>
                {lbl}
              </option>
            ))}
          </select>

          <select
            aria-label="تصفية حسب حالة الطلب"
            value={orderStatus}
            onChange={e => {
              setOrderStatus(e.target.value as StoreOrderStatus | '');
              setPage(1);
            }}
            className="rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
          >
            <option value="">كل حالات الطلب</option>
            {Object.entries(ORDER_STATUS_LABELS).map(([k, lbl]) => (
              <option key={k} value={k}>
                {lbl}
              </option>
            ))}
          </select>
        </div>

        {/* Orders Table */}
        {isLoading ? (
          <Skeleton className="h-64 w-full rounded-2xl" />
        ) : isError ? (
          <ErrorState title="تعذر تحميل الطلبات" onRetry={() => refetch()} />
        ) : orders.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="لا توجد طلبات مطابقة"
            description="ستظهر هنا طلبات العملاء بمجرد إتمامها."
          />
        ) : (
          <div className="rounded-2xl border border-border bg-card overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="border-b border-border bg-surface text-foreground-muted">
                <tr>
                  <th className="p-3">رقم الطلب</th>
                  <th className="p-3">العميل</th>
                  <th className="p-3">واتساب</th>
                  <th className="p-3">الإجمالي</th>
                  <th className="p-3">الدفع والمرجع</th>
                  <th className="p-3">حالة الطلب</th>
                  <th className="p-3">التاريخ</th>
                  <th className="p-3">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {orders.map(order => {
                  const latestPayment = order.payments?.[0];
                  const canReviewPayment =
                    order.paymentStatus !== 'PAID' &&
                    order.orderStatus !== 'CANCELLED' &&
                    order.orderStatus !== 'REFUNDED';
                  const isBusy = busyOrderId === order.id;

                  return (
                    <tr key={order.id} className="hover:bg-surface/40">
                      <td className="p-3 font-mono font-bold text-primary">
                        {order.orderNumber}
                      </td>
                      <td className="p-3">
                        <p className="font-bold text-foreground">{order.customerName}</p>
                        <p className="text-[11px] text-foreground-muted font-mono">
                          {order.customerEmail}
                        </p>
                      </td>
                      <td className="p-3 font-mono" dir="ltr">
                        {order.customerPhone}
                      </td>
                      <td className="p-3 font-mono font-bold">
                        {formatMinorPrice(order.totalMinor, order.currency)}
                      </td>
                      <td className="p-3 space-y-1">
                        <Badge
                          variant={getPaymentStatusBadgeVariant(order.paymentStatus)}
                          size="sm"
                        >
                          {PAYMENT_STATUS_LABELS[order.paymentStatus]}
                        </Badge>
                        {latestPayment?.reference && (
                          <p
                            className="text-[10px] font-mono text-foreground-muted truncate max-w-[140px]"
                            title={latestPayment.reference}
                          >
                            Ref: {latestPayment.reference}
                          </p>
                        )}
                      </td>
                      <td className="p-3">
                        <Badge
                          variant={getOrderStatusBadgeVariant(order.orderStatus)}
                          size="sm"
                        >
                          {ORDER_STATUS_LABELS[order.orderStatus]}
                        </Badge>
                      </td>
                      <td className="p-3 font-mono text-foreground-muted">
                        {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-1.5">
                          {canReviewPayment && (
                            <>
                              <Button
                                type="button"
                                size="sm"
                                disabled={isBusy}
                                onClick={() => handleQuickConfirm(order)}
                                title="تأكيد الدفع وتفعيل التنزيلات"
                                className="h-8 px-2.5 gap-1 text-[11px] font-black bg-emerald-600 hover:bg-emerald-500 text-white"
                              >
                                {isBusy ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : (
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                )}
                                <span>تأكيد</span>
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                disabled={isBusy}
                                onClick={() => handleQuickReject(order)}
                                title="رفض الدفع"
                                className="h-8 px-2 text-[11px] text-red-400 hover:text-red-300 border-red-500/30"
                              >
                                <XCircle className="h-3.5 w-3.5" />
                              </Button>
                            </>
                          )}
                          {(() => {
                            const waDigits = normalizeWhatsAppNumber(order.customerPhone);
                            if (!waDigits) return null;
                            const msg = encodeURIComponent(
                              `مرحباً ${order.customerName}، بخصوص طلبك رقم ${order.orderNumber} في FiveCode Store:`,
                            );
                            return (
                              <a
                                href={`https://wa.me/${waDigits}?text=${msg}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="تواصل مع العميل عبر واتساب"
                              >
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  className="h-8 px-2 text-[11px] text-emerald-400 hover:text-emerald-300 border-emerald-500/30"
                                >
                                  <MessageCircle className="h-3.5 w-3.5" />
                                </Button>
                              </a>
                            );
                          })()}
                          <Link href={`/FiveStore/admin/orders/${order.id}`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 gap-1 text-[11px]"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>التفاصيل</span>
                            </Button>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {pagination && pagination.totalPages > 1 && (
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        )}
      </div>
    </AdminOnlyGuard>
  );
}
