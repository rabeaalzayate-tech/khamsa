'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  Download,
  FileArchive,
  Loader2,
  Code2,
  MessageCircle,
  Clock,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { storeApi } from '@/lib/api/store.api';
import { normalizeWhatsAppNumber } from '../orders/order.utils';
import { useCart } from '../cart/CartContext';

function OrderDownloadsSection({
  orderNumber,
  whatsappNumber,
}: {
  orderNumber: string;
  whatsappNumber?: string | null;
}) {
  const { notify } = useCart();
  const [downloadingFileId, setDownloadingFileId] = useState<string | null>(null);

  const libraryQuery = useQuery({
    queryKey: ['store', 'my-downloads', orderNumber],
    queryFn: async () => (await storeApi.listCustomerDownloads(orderNumber)).data,
    retry: false,
  });

  const handleDownloadFile = async (productId: string, fileId: string) => {
    try {
      setDownloadingFileId(fileId);
      const res = await storeApi.generateDownloadUrl({
        orderNumber,
        productId,
        fileId,
      });

      window.open(res.data.downloadUrl, '_blank', 'noopener,noreferrer');
      notify({
        type: 'success',
        title: 'رابط التنزيل جاهز',
        message: `تم إنشاء رابط تحميل آمن لملف ${res.data.filename} (صالح لمدة ${res.data.expiresInSeconds} ثانية).`,
      });
      libraryQuery.refetch();
    } catch (err: unknown) {
      notify({
        type: 'error',
        title: 'تعذر التحميل',
        message:
          err instanceof Error
            ? err.message
            : 'تعذر توليد رابط التنزيل. تحقق من حالة الصلاحية.',
      });
    } finally {
      setDownloadingFileId(null);
    }
  };

  const buildSupportUrl = (productName: string, issue: string) => {
    const waPhone = normalizeWhatsAppNumber(whatsappNumber);
    if (!waPhone) return null;
    const msg = `مرحباً فريق خمسة برمجة بالبلدي،\nأحتاج مساعدة بخصوص تنزيل مشروع.\nرقم الطلب: ${orderNumber}\nالمنتج: ${productName}\nالمشكلة: ${issue}`;
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`;
  };

  if (libraryQuery.isLoading) {
    return <Skeleton className="h-44 w-full rounded-2xl" />;
  }

  if (libraryQuery.isError || !libraryQuery.data) {
    return null;
  }

  const { entitlements } = libraryQuery.data;
  if (entitlements.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <span className="text-xs font-mono font-black text-primary">
          طلب رقم: {orderNumber}
        </span>
        <Badge variant="success" size="sm">
          مدفوع
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {entitlements.map(ent => {
          const blocked = !ent.isActive || ent.isExpired || ent.isExhausted;
          const issueText = !ent.isActive
            ? 'تم إيقاف صلاحية التحميل'
            : ent.isExpired
              ? 'انتهت صلاحية التحميل'
              : 'تم استنفاد عدد محاولات التحميل';
          const supportUrl = buildSupportUrl(
            ent.product?.name ?? 'منتج رقمي',
            issueText,
          );

          return (
            <article
              key={ent.id}
              className="rounded-2xl border border-border bg-card p-6 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-24 rounded-xl overflow-hidden bg-surface border border-border shrink-0">
                    {ent.product?.thumbnail ? (
                      <Image
                        src={ent.product.thumbnail}
                        alt={ent.product.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center text-primary/60">
                        <Code2 className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-base font-black text-foreground truncate">
                      {ent.product?.name ?? 'مشروع رقمي'}
                    </h3>
                    {ent.product?.version && (
                      <Badge variant="secondary" size="sm" className="font-mono">
                        v{ent.product.version}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 rounded-xl bg-surface p-3 border border-border/70 text-[11px]">
                  <div>
                    <span className="text-foreground-muted block">
                      عدد التحميلات المتبقية
                    </span>
                    <span className="font-mono font-black text-foreground">
                      {ent.remainingDownloads === null
                        ? 'غير محدود'
                        : `${ent.remainingDownloads} / ${ent.downloadLimit}`}
                    </span>
                  </div>
                  <div>
                    <span className="text-foreground-muted block">تاريخ الانتهاء</span>
                    <span className="font-mono font-bold text-foreground">
                      {ent.expiresAt
                        ? new Date(ent.expiresAt).toLocaleDateString('ar-EG')
                        : 'دائم'}
                    </span>
                  </div>
                </div>

                {blocked && (
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 space-y-2 text-xs text-amber-300">
                    <div className="flex items-center gap-2 font-bold">
                      <Clock className="h-4 w-4 shrink-0" />
                      <span>{issueText}</span>
                    </div>
                    {supportUrl && (
                      <a
                        href={supportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-emerald-400 hover:underline font-bold"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>تواصل مع الدعم الفني</span>
                      </a>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  {ent.files.map(file => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileArchive className="h-4 w-4 text-primary shrink-0" />
                        <div className="min-w-0">
                          <p className="font-bold text-foreground truncate">
                            {file.originalName}
                          </p>
                          <p className="text-[10px] font-mono text-foreground-muted">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB • v
                            {file.version}
                          </p>
                        </div>
                      </div>

                      <Button
                        type="button"
                        size="sm"
                        disabled={blocked || downloadingFileId === file.id}
                        onClick={() => handleDownloadFile(ent.productId, file.id)}
                        className="gap-1.5 font-black shrink-0"
                      >
                        {downloadingFileId === file.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Download className="h-3.5 w-3.5" />
                        )}
                        <span>تحميل المشروع</span>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function MyDownloadsClient() {
  const searchParams = useSearchParams();
  const filterOrderNumber = searchParams.get('orderNumber');

  const { data: settings } = useQuery({
    queryKey: ['store', 'public-settings'],
    queryFn: async () => (await storeApi.getPublicSettings()).data,
    staleTime: 5 * 60 * 1000,
  });

  const myOrdersQuery = useQuery({
    queryKey: ['store', 'my-orders'],
    queryFn: async () => (await storeApi.getMyOrders()).data,
    staleTime: 30 * 1000,
  });

  if (myOrdersQuery.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-44 w-full rounded-2xl" />
        <Skeleton className="h-44 w-full rounded-2xl" />
      </div>
    );
  }

  const paidOrders = (myOrdersQuery.data ?? []).filter(
    o =>
      o.paymentStatus === 'PAID' &&
      (!filterOrderNumber || o.orderNumber === filterOrderNumber),
  );

  if (paidOrders.length === 0) {
    return (
      <div className="max-w-xl mx-auto">
        <EmptyState
          icon={ShoppingBag}
          title="لا توجد مشتريات مدفوعة متاحة للتنزيل في هذا المتصفح"
          description="تظهر مشاريعك هنا تلقائياً فور تأكيد الدفع من الإدارة عبر المتصفح الذي أتممت منه الطلب."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/FiveStore/order/track">
                <Button variant="outline">متابعة حالة طلباتك</Button>
              </Link>
              <Link href="/FiveStore">
                <Button className="font-bold">تصفح المتجر</Button>
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {paidOrders.map(order => (
        <OrderDownloadsSection
          key={order.id}
          orderNumber={order.orderNumber}
          whatsappNumber={settings?.whatsappNumber}
        />
      ))}
    </div>
  );
}
