'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  CheckCircle2,
  Copy,
  Check,
  MessageCircle,
  Search,
  AlertTriangle,
  Lock,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeApi } from '@/lib/api/store.api';
import { formatMinorPrice } from '../store.types';
import {
  buildWhatsAppClickToChatUrl,
  buildWhatsAppOrderMessage,
  getOrderStatusBadgeVariant,
  getPaymentStatusBadgeVariant,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../orders/order.utils';

interface OrderSuccessClientProps {
  orderNumber: string;
}

export function OrderSuccessClient({ orderNumber }: OrderSuccessClientProps) {
  const [copiedOrderNum, setCopiedOrderNum] = useState(false);
  const [copiedWaMsg, setCopiedWaMsg] = useState(false);

  const { data: settings } = useQuery({
    queryKey: ['store', 'public-settings'],
    queryFn: async () => {
      const res = await storeApi.getPublicSettings();
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  // Relies automatically on Secure HttpOnly Cookie via withCredentials: true
  const {
    data: order,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['store', 'order-success', orderNumber],
    queryFn: async () => {
      const res = await storeApi.verifyOrderAccess(orderNumber);
      return res.data;
    },
    retry: false,
  });

  const copyOrderNumber = async () => {
    try {
      await navigator.clipboard.writeText(orderNumber);
      setCopiedOrderNum(true);
      setTimeout(() => setCopiedOrderNum(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-40 w-full rounded-3xl" />
        <Skeleton className="h-64 w-full rounded-3xl" />
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl border border-border bg-card p-8 sm:p-10 text-center space-y-5">
        <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto">
          <Lock className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-black text-foreground">
            جلسة الوصول غير متاحة لهذا الطلب
          </h1>
          <p className="text-xs sm:text-sm text-foreground-muted leading-relaxed">
            لحماية خصوصية بياناتك، صلاحية الوصول للطلب{' '}
            <span className="font-mono font-bold text-foreground">{orderNumber}</span>{' '}
            محفوظة في متصفحك الأصلي فقط عبر ملفات تعريف ارتباط آمنة (HttpOnly Cookies).
          </p>
        </div>
        <div className="pt-2">
          <Link href="/FiveStore/order/track">
            <Button size="lg" className="font-black gap-2">
              <Search className="h-4 w-4" />
              <span>عرض طلباتي المسجلة</span>
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppClickToChatUrl(settings?.whatsappNumber, order);
  const fallbackMessage = buildWhatsAppOrderMessage(order);

  const copyWhatsAppMessage = async () => {
    try {
      await navigator.clipboard.writeText(fallbackMessage);
      setCopiedWaMsg(true);
      setTimeout(() => setCopiedWaMsg(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Success Banner */}
      <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/5 p-6 sm:p-8 text-center space-y-4">
        <div className="h-14 w-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-foreground">
            تم استلام طلبك بنجاح!
          </h1>
          <p className="text-xs sm:text-sm text-foreground-secondary max-w-xl mx-auto leading-relaxed">
            شكراً لثقتك في خمسة برمجة بالبلدي. طلبك اتسجل عندنا، والخطوة التالية هي
            التواصل معنا عبر واتساب لاستكمال عملية الدفع.
          </p>
        </div>

        {/* Order Number Pill */}
        <div className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card px-4 py-2.5">
          <span className="text-xs text-foreground-muted">رقم الطلب:</span>
          <span className="font-mono text-sm sm:text-base font-black text-primary">
            {order.orderNumber}
          </span>
          <button
            type="button"
            onClick={copyOrderNumber}
            aria-label="نسخ رقم الطلب"
            className="p-1.5 rounded-lg hover:bg-surface-hover text-foreground-muted hover:text-foreground transition-colors"
          >
            {copiedOrderNum ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Primary CTAs */}
      <div className="rounded-2xl border border-primary/30 bg-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button
                type="button"
                size="lg"
                className="w-full font-black gap-2 bg-emerald-600 hover:bg-emerald-500 text-white"
              >
                <MessageCircle className="h-5 w-5" />
                <span>استكمال الطلب عبر WhatsApp</span>
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          ) : (
            <div className="flex-1 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex items-center gap-2 text-xs text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                رقم الواتساب غير مضبوط حالياً في إعدادات المتجر. يمكنك نسخ تفاصيل الطلب
                أدناه.
              </span>
            </div>
          )}

          <Link
            href={`/FiveStore/order/track?orderNumber=${encodeURIComponent(order.orderNumber)}`}
            className="sm:w-auto"
          >
            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full font-bold gap-2"
            >
              <Search className="h-4 w-4" />
              <span>متابعة حالة الطلب</span>
            </Button>
          </Link>
        </div>

        {/* Fallback Message Copy */}
        <details className="rounded-xl border border-border bg-surface p-3.5 text-xs">
          <summary className="cursor-pointer font-bold text-foreground-secondary">
            مشكلة في فتح واتساب؟ انسخ رسالة الطلب يدوياً
          </summary>
          <div className="mt-3 space-y-2.5">
            <pre className="whitespace-pre-wrap rounded-lg bg-background border border-border p-3 text-[11px] text-foreground-secondary leading-relaxed">
              {fallbackMessage}
            </pre>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={copyWhatsAppMessage}
              className="gap-1.5 text-xs"
            >
              {copiedWaMsg ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>نسخ نص الرسالة</span>
                </>
              )}
            </Button>
          </div>
        </details>
      </div>

      {/* Order Details Card */}
      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2 className="text-base font-black text-foreground">تفاصيل الطلب</h2>
            <p className="text-xs text-foreground-muted">
              تاريخ الطلب:{' '}
              {new Date(order.createdAt).toLocaleDateString('ar-EG', {
                dateStyle: 'medium',
              })}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getPaymentStatusBadgeVariant(order.paymentStatus)}>
              الدفع: {PAYMENT_STATUS_LABELS[order.paymentStatus]}
            </Badge>
            <Badge variant={getOrderStatusBadgeVariant(order.orderStatus)}>
              الحالة: {ORDER_STATUS_LABELS[order.orderStatus]}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-surface rounded-xl p-4 border border-border/70">
          <div>
            <span className="text-foreground-muted">العميل: </span>
            <span className="font-bold text-foreground">{order.customerName}</span>
          </div>
          <div>
            <span className="text-foreground-muted">العملة: </span>
            <span className="font-mono font-bold text-foreground">{order.currency}</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-xs font-black text-foreground-muted">المنتجات المطلوبة</h3>
          {order.items.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-surface p-3 text-xs"
            >
              <div className="space-y-0.5">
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

        <div className="pt-3 border-t border-border flex items-center justify-between text-base">
          <span className="font-black text-foreground">الإجمالي النهائي</span>
          <span className="text-xl font-black font-mono text-primary">
            {formatMinorPrice(order.totalMinor, order.currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
