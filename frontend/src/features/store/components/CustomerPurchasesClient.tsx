'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/features/auth';
import {
  ShoppingBag,
  Download,
  KeyRound,
  Lock,
  CheckCircle2,
  Clock,
  MessageCircle,
  Upload,
  ExternalLink,
  Search,
  AlertCircle,
  Loader2,
  Package,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { storeApi } from '@/lib/api/store.api';
import { formatMinorPrice } from '../store.types';
import {
  buildWhatsAppClickToChatUrl,
  getOrderStatusBadgeVariant,
  getPaymentStatusBadgeVariant,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  type CustomerOrder,
} from '../orders/order.utils';

type FilterTab = 'ALL' | 'PAID' | 'PENDING';

function PaidDownloadsPanel({ orderNumber }: { orderNumber: string }) {
  const [downloadingKey, setDownloadingKey] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['store', 'customer-downloads', orderNumber],
    queryFn: async () => {
      const res = await storeApi.listCustomerDownloads(orderNumber);
      return res.data;
    },
    staleTime: 60 * 1000,
    retry: false,
  });

  const handleDownload = async (productId: string, fileId: string) => {
    const key = `${productId}:${fileId}`;
    setDownloadingKey(key);
    setDownloadError(null);
    try {
      const res = await storeApi.generateDownloadUrl({
        orderNumber,
        productId,
        fileId,
      });
      if (res.data?.downloadUrl) {
        window.open(res.data.downloadUrl, '_blank', 'noopener,noreferrer');
        void refetch();
      }
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'تعذر إنشاء رابط التنزيل المؤقت. حاول مرة أخرى.';
      setDownloadError(msg);
    } finally {
      setDownloadingKey(null);
    }
  };

  if (isLoading) {
    return (
      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-center gap-2 text-xs text-emerald-300">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>جاري تجهيز ملفات التنزيل الآمنة...</span>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-xl border border-border bg-surface p-4 flex items-center justify-between gap-3 text-xs">
        <span className="text-foreground-muted">
          يمكنك الوصول لملفات هذا الطلب من مكتبة التنزيلات.
        </span>
        <Link href={`/FiveStore/my-downloads?orderNumber=${encodeURIComponent(orderNumber)}`}>
          <Button size="sm" variant="outline" className="gap-1.5 text-xs">
            <Download className="h-3.5 w-3.5" />
            <span>فتح مكتبة التنزيلات</span>
          </Button>
        </Link>
      </div>
    );
  }

  const entitlements = data.entitlements ?? [];
  const totalFiles = entitlements.reduce((sum, e) => sum + (e.files?.length ?? 0), 0);

  if (entitlements.length === 0 || totalFiles === 0) {
    return (
      <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-emerald-300 font-bold">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>تم تأكيد الدفع! فريقنا يجهز تسليم أو تفعيل منتجاتك.</span>
        </div>
        <Link href="/FiveStore/my-licenses">
          <Button size="sm" variant="outline" className="gap-1.5 text-xs">
            <KeyRound className="h-3.5 w-3.5" />
            <span>تراخيصي</span>
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-black text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>تم تأكيد الدفع — ملفاتك متاحة للتنزيل الآمن</span>
        </div>
        <Link
          href="/FiveStore/my-licenses"
          className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <KeyRound className="h-3 w-3" />
          <span>عرض التراخيص</span>
        </Link>
      </div>

      {downloadError && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          {downloadError}
        </div>
      )}

      <div className="space-y-2">
        {entitlements.map(ent => (
          <div
            key={ent.id}
            className="rounded-lg border border-border/80 bg-card/90 p-3 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-black text-foreground">
                {ent.product?.name ?? 'منتج رقمي'}
                {ent.product?.version ? (
                  <span className="mr-1.5 font-mono text-[10px] text-foreground-muted">
                    v{ent.product.version}
                  </span>
                ) : null}
              </span>
              <span className="text-[11px] font-mono text-foreground-muted">
                التنزيلات: {ent.downloadCount} / {ent.downloadLimit}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {ent.files.map(file => {
                const key = `${ent.productId}:${file.id}`;
                const isBusy = downloadingKey === key;
                const disabled = !ent.isActive || ent.isExpired || ent.isExhausted || isBusy;
                return (
                  <Button
                    key={file.id}
                    type="button"
                    size="sm"
                    disabled={disabled}
                    onClick={() => handleDownload(ent.productId, file.id)}
                    className="gap-1.5 text-xs font-black"
                  >
                    {isBusy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Download className="h-3.5 w-3.5" />
                    )}
                    <span>{file.originalName}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrderPurchaseCard({
  order,
  whatsappNumber,
}: {
  order: CustomerOrder;
  whatsappNumber?: string | null;
}) {
  const queryClient = useQueryClient();
  const [showProofForm, setShowProofForm] = useState(false);
  const [reference, setReference] = useState('');
  const [notes, setNotes] = useState('');
  const [proofError, setProofError] = useState<string | null>(null);
  const [proofSuccess, setProofSuccess] = useState<string | null>(null);

  const proofMutation = useMutation({
    mutationFn: () =>
      storeApi.submitPaymentProof(order.orderNumber, {
        reference: reference.trim(),
        notes: notes.trim() || undefined,
      }),
    onSuccess: () => {
      setProofError(null);
      setProofSuccess('تم إرسال إثبات الدفع للمراجعة بنجاح.');
      setReference('');
      setNotes('');
      setShowProofForm(false);
      queryClient.invalidateQueries({ queryKey: ['store', 'my-orders'] });
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'تعذر إرسال مرجع الدفع. تأكد من البيانات وحاول مجدداً.';
      setProofError(msg);
    },
  });

  const whatsappUrl = buildWhatsAppClickToChatUrl(whatsappNumber, order);
  const latestPayment = order.payments?.[0];
  const isPaid = order.paymentStatus === 'PAID';
  const isUnderReview = order.paymentStatus === 'UNDER_REVIEW';
  const isCancelledOrRefunded =
    order.orderStatus === 'CANCELLED' || order.orderStatus === 'REFUNDED';

  return (
    <article className="rounded-3xl border border-border bg-card p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/80 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm sm:text-base font-black text-primary">
              {order.orderNumber}
            </span>
            <Badge variant={getPaymentStatusBadgeVariant(order.paymentStatus)}>
              الدفع: {PAYMENT_STATUS_LABELS[order.paymentStatus]}
            </Badge>
            <Badge variant={getOrderStatusBadgeVariant(order.orderStatus)}>
              الحالة: {ORDER_STATUS_LABELS[order.orderStatus]}
            </Badge>
          </div>
          <p className="text-xs text-foreground-muted">
            تاريخ الطلب:{' '}
            {new Date(order.createdAt).toLocaleDateString('ar-EG', {
              dateStyle: 'medium',
            })}
          </p>
        </div>

        <div className="text-left">
          <span className="block text-[11px] text-foreground-muted">الإجمالي</span>
          <span className="text-base sm:text-lg font-black text-foreground font-mono">
            {formatMinorPrice(order.totalMinor, order.currency)}
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2">
        {order.items.map(item => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-surface px-3.5 py-2.5 text-xs"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Package className="h-4 w-4 text-primary shrink-0" />
              <Link
                href={`/FiveStore/products/${item.productSlug}`}
                className="font-bold text-foreground hover:text-primary transition-colors truncate"
              >
                {item.productName}
              </Link>
              <span className="text-foreground-muted font-mono">× {item.quantity}</span>
            </div>
            <span className="font-mono font-bold text-foreground-secondary">
              {formatMinorPrice(item.totalMinor, item.currency)}
            </span>
          </div>
        ))}
      </div>

      {/* Payment / Entitlement Section */}
      {isPaid ? (
        <PaidDownloadsPanel orderNumber={order.orderNumber} />
      ) : isUnderReview ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-start gap-3 text-xs">
          <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-black text-amber-300">
              إثبات الدفع قيد المراجعة من الإدارة
            </p>
            {latestPayment?.reference && (
              <p className="text-foreground-secondary">
                مرجع التحويل:{' '}
                <span className="font-mono font-bold text-foreground">
                  {latestPayment.reference}
                </span>
              </p>
            )}
            <p className="text-foreground-muted">
              تُفتح روابط التنزيل والتراخيص تلقائياً فور تأكيد الدفع من لوحة الإدارة.
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
          <div className="flex items-start gap-2.5 text-xs">
            <Lock className="h-4 w-4 text-foreground-muted shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold text-foreground">
                {isCancelledOrRefunded
                  ? 'هذا الطلب ملغي أو مسترد ولا تتوفر له روابط تنزيل.'
                  : 'روابط التنزيل مقفلة حتى تأكيد الدفع'}
              </p>
              {!isCancelledOrRefunded && (
                <p className="text-foreground-muted">
                  أكمل الدفع عبر واتساب ثم أرسل مرجع التحويل ليقوم الفريق بمراجعة واعتماد
                  الدفع. فتح محادثة واتساب وحده لا يُعد دليلاً على الدفع حتى موافقة الإدارة.
                </p>
              )}
            </div>
          </div>

          {!isCancelledOrRefunded && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {whatsappUrl && (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <Button
                    type="button"
                    size="sm"
                    className="gap-1.5 text-xs font-black bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>إتمام الدفع عبر واتساب</span>
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </a>
              )}

              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowProofForm(prev => !prev)}
                className="gap-1.5 text-xs font-bold"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{showProofForm ? 'إخفاء النموذج' : 'إرسال مرجع التحويل'}</span>
              </Button>
            </div>
          )}

          {proofSuccess && (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300 font-bold">
              {proofSuccess}
            </div>
          )}
          {proofError && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300 font-bold">
              {proofError}
            </div>
          )}

          {showProofForm && !isCancelledOrRefunded && (
            <form
              onSubmit={e => {
                e.preventDefault();
                if (reference.trim().length < 3) {
                  setProofError('أدخل رقم مرجع التحويل (3 أحرف على الأقل).');
                  return;
                }
                proofMutation.mutate();
              }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-border/70"
            >
              <input
                type="text"
                value={reference}
                onChange={e => setReference(e.target.value)}
                placeholder="رقم العملية / مرجع التحويل"
                required
                minLength={3}
                maxLength={255}
                className="h-9 rounded-xl bg-background border border-border px-3 text-xs text-foreground focus:outline-none focus:border-primary"
              />
              <input
                type="text"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="ملاحظة (اختياري)"
                maxLength={1000}
                className="h-9 rounded-xl bg-background border border-border px-3 text-xs text-foreground focus:outline-none focus:border-primary"
              />
              <Button
                type="submit"
                size="sm"
                disabled={proofMutation.isPending}
                className="h-9 font-black text-xs"
              >
                {proofMutation.isPending ? 'جاري الإرسال...' : 'تأكيد الإرسال للمراجعة'}
              </Button>
            </form>
          )}
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
        <Link
          href={`/FiveStore/order/success/${encodeURIComponent(order.orderNumber)}`}
          className="text-foreground-muted hover:text-primary transition-colors font-semibold"
        >
          عرض تفاصيل الفاتورة ←
        </Link>
        <Link
          href={`/FiveStore/orders/track?orderNumber=${encodeURIComponent(order.orderNumber)}`}
          className="text-foreground-muted hover:text-primary transition-colors font-semibold"
        >
          سجل التتبع الكامل
        </Link>
      </div>
    </article>
  );
}

export function CustomerPurchasesClient() {
  const router = useRouter();
  const { isAuthenticated, isLoading: isAuthLoading } = useAuth();
  const [filter, setFilter] = useState<FilterTab>('ALL');

  useEffect(() => {
    if (!isAuthLoading && !isAuthenticated) {
      router.replace('/FiveStore/login?redirect=/FiveStore/account/purchases');
    }
  }, [isAuthLoading, isAuthenticated, router]);

  const { data: settings } = useQuery({
    queryKey: ['store', 'public-settings'],
    queryFn: async () => {
      const res = await storeApi.getPublicSettings();
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const {
    data: orders,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['store', 'my-orders'],
    queryFn: async () => {
      const res = await storeApi.getMyOrders();
      return res.data ?? [];
    },
    enabled: isAuthenticated,
    retry: false,
  });

  const stats = useMemo(() => {
    const list = orders ?? [];
    const paid = list.filter(o => o.paymentStatus === 'PAID').length;
    const underReview = list.filter(o => o.paymentStatus === 'UNDER_REVIEW').length;
    const failed = list.filter(o => o.paymentStatus === 'FAILED').length;
    const pending = list.filter(
      o => o.paymentStatus === 'PENDING' || o.paymentStatus === 'UNDER_REVIEW',
    ).length;
    return { total: list.length, paid, underReview, failed, pending };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const list = orders ?? [];
    if (filter === 'PAID') return list.filter(o => o.paymentStatus === 'PAID');
    if (filter === 'PENDING') {
      return list.filter(
        o => o.paymentStatus === 'PENDING' || o.paymentStatus === 'UNDER_REVIEW',
      );
    }
    return list;
  }, [orders, filter]);

  if (isAuthLoading || !isAuthenticated || isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
          <Skeleton className="h-24 rounded-2xl" />
        </div>
        <Skeleton className="h-52 rounded-3xl" />
        <Skeleton className="h-52 rounded-3xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-3xl border border-red-500/30 bg-red-500/5 p-8 text-center space-y-4">
        <AlertCircle className="h-10 w-10 text-red-400 mx-auto" />
        <h2 className="text-lg font-black text-foreground">تعذر تحميل مشترياتك حالياً</h2>
        <p className="text-xs text-foreground-muted">
          تحقق من الاتصال ثم حاول التحديث مرة أخرى.
        </p>
        <Button onClick={() => refetch()} variant="outline" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          <span>إعادة المحاولة</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* In-App Customer Notifications */}
      {stats.paid > 0 && (
        <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs">
            <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-black text-emerald-300 text-sm">
                تم تأكيد الدفع بنجاح — منتجاتك جاهزة في مشترياتك
              </p>
              <p className="text-foreground-secondary">
                لديك {stats.paid} طلب(ات) مؤكدة الدفع ويمكنك تنزيل ملفاتها والوصول إلى
                تراخيصها مباشرة من هنا.
              </p>
            </div>
          </div>
          {filter !== 'PAID' && (
            <Button
              type="button"
              size="sm"
              onClick={() => setFilter('PAID')}
              className="font-black text-xs shrink-0"
            >
              عرض مشترياتي المفعّلة
            </Button>
          )}
        </div>
      )}

      {stats.underReview > 0 && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex items-start gap-2.5 text-xs">
          <Clock className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-amber-200 font-bold">
            لديك {stats.underReview} طلب(ات) قيد مراجعة الدفع حالياً. سيتحدث الإشعار هنا
            تلقائياً وتظهر منتجاتك فور اعتماد الإدارة.
          </p>
        </div>
      )}

      {stats.failed > 0 && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 flex items-start gap-2.5 text-xs">
          <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
          <p className="text-red-200 font-bold">
            تعذر اعتماد الدفع لعدد {stats.failed} طلب(ات). يمكنك مراجعة حالة الطلب أدناه أو
            التواصل معنا عبر واتساب.
          </p>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <span className="text-xs text-foreground-muted">إجمالي طلباتك</span>
          <p className="mt-1 text-2xl font-black font-mono text-foreground">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
          <span className="text-xs text-emerald-300">مشتريات مفعّلة وجاهزة للتنزيل</span>
          <p className="mt-1 text-2xl font-black font-mono text-emerald-400">{stats.paid}</p>
        </div>
        <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5">
          <span className="text-xs text-amber-300">بانتظار الدفع أو المراجعة</span>
          <p className="mt-1 text-2xl font-black font-mono text-amber-400">{stats.pending}</p>
        </div>
      </div>

      {/* Filter & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 rounded-2xl border border-border bg-card p-1 text-xs font-bold">
          {(
            [
              { id: 'ALL', label: `الكل (${stats.total})` },
              { id: 'PAID', label: `مكتمل / جاهز (${stats.paid})` },
              { id: 'PENDING', label: `قيد الانتظار (${stats.pending})` },
            ] as const
          ).map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-primary text-primary-foreground font-black'
                  : 'text-foreground-muted hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-1.5 text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            <span>تحديث الحالة</span>
          </Button>
          <Link href="/FiveStore/orders/track">
            <Button type="button" variant="outline" size="sm" className="gap-1.5 text-xs">
              <Search className="h-3.5 w-3.5" />
              <span>استعادة طلب برمز وصول</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Orders List / Empty State */}
      {filteredOrders.length === 0 ? (
        <div className="rounded-3xl border border-border bg-card p-10 text-center space-y-4">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="text-lg font-black text-foreground">
              {stats.total === 0
                ? 'لا توجد مشتريات مسجلة على هذا المتصفح بعد'
                : 'لا توجد طلبات مطابقة لهذا التصنيف'}
            </h2>
            <p className="text-xs text-foreground-muted leading-relaxed">
              {stats.total === 0
                ? 'عندما تطلب أي منتج من FiveCode Store، يظهر هنا فوراً مع حالة الدفع وروابط التنزيل والتراخيص بمجرد تأكيد الدفع.'
                : 'جرّب اختيار تصنيف آخر لعرض بقية طلباتك.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/FiveStore/products">
              <Button size="md" className="font-black gap-2">
                <ShoppingBag className="h-4 w-4" />
                <span>تصفح المنتجات</span>
              </Button>
            </Link>
            <Link href="/FiveStore/orders/track">
              <Button size="md" variant="outline" className="font-bold gap-2">
                <Search className="h-4 w-4" />
                <span>تتبع أو استعادة طلب</span>
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <OrderPurchaseCard
              key={order.id}
              order={order}
              whatsappNumber={settings?.whatsappNumber}
            />
          ))}
        </div>
      )}
    </div>
  );
}
