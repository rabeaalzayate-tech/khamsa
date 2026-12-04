'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CheckCircle2,
  Clock,
  Package,
  ShieldCheck,
  Download,
  ShoppingBag,
  KeyRound,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { storeApi } from '@/lib/api/store.api';
import { formatMinorPrice } from '../store.types';
import {
  type CustomerOrder,
  getOrderStatusBadgeVariant,
  getPaymentStatusBadgeVariant,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../orders/order.utils';
import { cn } from '@/lib/utils/cn';

const TIMELINE_STEPS = [
  { key: 'CREATED', label: 'تم إنشاء الطلب' },
  { key: 'AWAITING_PAYMENT', label: 'في انتظار الدفع' },
  { key: 'PAID', label: 'تم تأكيد الدفع' },
  { key: 'PROCESSING', label: 'جاري تجهيز الملفات' },
  { key: 'COMPLETED', label: 'مكتمل' },
];

function getActiveStepIndex(order: CustomerOrder): number {
  if (order.orderStatus === 'COMPLETED') return 4;
  if (order.orderStatus === 'PROCESSING') return 3;
  if (order.paymentStatus === 'PAID') return 2;
  if (
    order.orderStatus === 'AWAITING_PAYMENT' ||
    order.orderStatus === 'PAYMENT_UNDER_REVIEW'
  ) {
    return 1;
  }
  return 0;
}

export function OrderTrackClient() {
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const requestedOrderNumber = searchParams.get('orderNumber');

  const [selectedOrderNumber, setSelectedOrderNumber] = useState<string | null>(
    requestedOrderNumber,
  );
  const [claimCodeInput, setClaimCodeInput] = useState('');
  const [claimError, setClaimError] = useState<string | null>(null);
  const [showRecoveryForm, setShowRecoveryForm] = useState(false);

  const claimMutation = useMutation({
    mutationFn: (code: string) => storeApi.claimGuestOrder(code),
    onSuccess: res => {
      setClaimError(null);
      setClaimCodeInput('');
      setShowRecoveryForm(false);
      setSelectedOrderNumber(res.data.orderNumber);
      queryClient.invalidateQueries({ queryKey: ['store', 'my-orders'] });
    },
    onError: () => {
      setClaimError('رمز الاستعادة غير صالح أو منتهي الصلاحية أو تم استخدامه مسبقاً.');
    },
  });

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = claimCodeInput.trim();
    if (!trimmed) {
      setClaimError('يرجى إدخال رمز الاستعادة.');
      return;
    }
    setClaimError(null);
    claimMutation.mutate(trimmed);
  };

  // Automatically fetches all orders authorized by the browser's HttpOnly cookies
  const myOrdersQuery = useQuery({
    queryKey: ['store', 'my-orders'],
    queryFn: async () => (await storeApi.getMyOrders()).data,
    staleTime: 30 * 1000,
  });

  const orders = myOrdersQuery.data ?? [];
  const activeOrder =
    orders.find(o => o.orderNumber === selectedOrderNumber) ?? orders[0] ?? null;

  if (myOrdersQuery.isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    );
  }

  const recoveryFormCard = (
    <form
      onSubmit={handleClaimSubmit}
      className="rounded-2xl border border-border bg-card p-6 space-y-4"
    >
      <div className="flex items-center gap-2 text-sm font-black text-foreground">
        <KeyRound className="h-4 w-4 text-primary" />
        <span>استعادة الوصول لطلب عبر رمز الاستعادة</span>
      </div>
      <p className="text-xs text-foreground-muted leading-relaxed">
        إذا تواصلت مع الدعم وحصلت على رمز استعادة لمرة واحدة، أدخله هنا لتفعيل جلسة
        الوصول الآمنة (HttpOnly Cookie) في هذا المتصفح.
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          type="password"
          autoComplete="off"
          value={claimCodeInput}
          onChange={e => setClaimCodeInput(e.target.value)}
          placeholder="أدخل رمز الاستعادة..."
          className="font-mono text-xs flex-1"
        />
        <Button
          type="submit"
          disabled={claimMutation.isPending}
          className="font-bold whitespace-nowrap"
        >
          {claimMutation.isPending ? 'جاري التحقق...' : 'تفعيل الوصول'}
        </Button>
      </div>
      {claimError && (
        <p className="text-xs font-bold text-destructive">{claimError}</p>
      )}
    </form>
  );

  if (orders.length === 0 || !activeOrder) {
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <EmptyState
          icon={ShoppingBag}
          title="لا توجد طلبات مسجلة في جلسة هذا المتصفح"
          description="تُحفظ صلاحية الوصول لطلباتك تلقائياً في متصفحك عبر ملفات تعريف ارتباط آمنة (HttpOnly Cookies) عند إتمام الطلب."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/FiveStore">
                <Button className="font-bold">تصفح المتجر</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline">تواصل مع الدعم</Button>
              </Link>
            </div>
          }
        />
        {recoveryFormCard}
      </div>
    );
  }

  const activeIdx = getActiveStepIndex(activeOrder);
  const isCancelledOrRefunded =
    activeOrder.orderStatus === 'CANCELLED' ||
    activeOrder.orderStatus === 'REFUNDED';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Multi-order switcher + optional recovery code toggle */}
      <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-black text-foreground-muted flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <span>طلباتك المسجلة في هذا المتصفح ({orders.length}):</span>
          </p>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowRecoveryForm(prev => !prev)}
            className="text-xs font-bold gap-1.5"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>{showRecoveryForm ? 'إخفاء نموذج الاستعادة' : 'استعادة طلب آخر برمز'}</span>
          </Button>
        </div>
        {orders.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {orders.map(o => (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedOrderNumber(o.orderNumber)}
                className={cn(
                  'px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-colors',
                  activeOrder.orderNumber === o.orderNumber
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-surface text-foreground-secondary hover:border-primary/40',
                )}
              >
                {o.orderNumber}
              </button>
            ))}
          </div>
        )}
      </div>
      {showRecoveryForm && recoveryFormCard}

      {/* Selected Order Status & Timeline */}
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-black font-mono text-primary">
              {activeOrder.orderNumber}
            </h2>
            <p className="text-xs text-foreground-muted">
              تاريخ الطلب:{' '}
              {new Date(activeOrder.createdAt).toLocaleDateString('ar-EG', {
                dateStyle: 'medium',
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant={getPaymentStatusBadgeVariant(activeOrder.paymentStatus)}>
              الدفع: {PAYMENT_STATUS_LABELS[activeOrder.paymentStatus]}
            </Badge>
            <Badge variant={getOrderStatusBadgeVariant(activeOrder.orderStatus)}>
              الحالة: {ORDER_STATUS_LABELS[activeOrder.orderStatus]}
            </Badge>
          </div>
        </div>

        {!isCancelledOrRefunded && (
          <div className="pt-4 border-t border-border">
            <ol className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {TIMELINE_STEPS.map((st, idx) => {
                const done = idx <= activeIdx;
                return (
                  <li
                    key={st.key}
                    className={cn(
                      'rounded-xl border p-3 text-center space-y-1.5',
                      done
                        ? 'border-primary/40 bg-primary/10 text-foreground'
                        : 'border-border bg-surface text-foreground-muted',
                    )}
                  >
                    <div className="flex justify-center">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      ) : (
                        <Clock className="h-4 w-4" />
                      )}
                    </div>
                    <p className="text-[11px] font-bold">{st.label}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>

      {/* Products & Downloads CTA */}
      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h3 className="text-sm font-black text-foreground flex items-center gap-2">
          <Package className="h-4 w-4 text-primary" />
          <span>المنتجات</span>
        </h3>
        <div className="space-y-2.5">
          {activeOrder.items.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl border border-border/70 bg-surface p-3 text-xs"
            >
              <div>
                <p className="font-bold text-foreground">{item.productName}</p>
                <p className="text-foreground-muted font-mono">
                  الكمية: {item.quantity}
                </p>
              </div>
              <span className="font-mono font-bold text-foreground">
                {formatMinorPrice(item.totalMinor, item.currency)}
              </span>
            </div>
          ))}
        </div>
        <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-black text-foreground">الإجمالي: </span>
            <span className="text-lg font-black font-mono text-primary">
              {formatMinorPrice(activeOrder.totalMinor, activeOrder.currency)}
            </span>
          </div>
          {activeOrder.paymentStatus === 'PAID' && (
            <Link
              href={`/my-downloads?orderNumber=${encodeURIComponent(activeOrder.orderNumber)}`}
            >
              <Button className="gap-2 font-black">
                <Download className="h-4 w-4" />
                <span>فتح مكتبتك الرقمية وتنزيل الملفات</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
