'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  KeyRound,
  ShieldCheck,
  RefreshCw,
  Check,
  Copy,
  FileText,
  Sparkles,
  Laptop,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { storeApi } from '@/lib/api/store.api';
import {
  LICENSE_STATUS_LABELS,
  LICENSE_TYPE_LABELS,
  UPDATE_POLICY_LABELS,
  type CustomerSoftwareLicense,
} from '../store.types';

function getLicenseStatusVariant(status: CustomerSoftwareLicense['effectiveStatus']) {
  if (status === 'ACTIVE') return 'success' as const;
  if (status === 'EXPIRED') return 'warning' as const;
  return 'danger' as const;
}

export function MyLicensesClient() {
  const queryClient = useQueryClient();
  const [revealedKeys, setRevealedKeys] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activateTarget, setActivateTarget] = useState<string | null>(null);
  const [identifierInput, setIdentifierInput] = useState('');
  const [labelInput, setLabelInput] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const licensesQuery = useQuery({
    queryKey: ['store', 'my-licenses'],
    queryFn: async () => (await storeApi.getMyLicenses()).data,
    staleTime: 30 * 1000,
  });

  const rotateMutation = useMutation({
    mutationFn: (licenseId: string) => storeApi.rotateCustomerLicenseKey(licenseId),
    onSuccess: res => {
      setActionError(null);
      setRevealedKeys(prev => ({
        ...prev,
        [res.data.licenseId]: res.data.rawLicenseKey,
      }));
      queryClient.invalidateQueries({ queryKey: ['store', 'my-licenses'] });
    },
    onError: () => {
      setActionError('تعذر إصدار/تدوير مفتاح التفعيل. تأكد من أن الترخيص نشط.');
    },
  });

  const activateMutation = useMutation({
    mutationFn: (payload: { licenseKey: string; identifier: string; label?: string }) =>
      storeApi.activateLicense({
        licenseKey: payload.licenseKey,
        identifier: payload.identifier,
        label: payload.label,
        activationType: 'DOMAIN',
      }),
    onSuccess: () => {
      setActionError(null);
      setActivateTarget(null);
      setIdentifierInput('');
      setLabelInput('');
      queryClient.invalidateQueries({ queryKey: ['store', 'my-licenses'] });
    },
    onError: (err: unknown) => {
      setActionError(
        err instanceof Error ? err.message : 'تعذر تفعيل الترخيص على هذا الجهاز/النطاق.',
      );
    },
  });

  if (licensesQuery.isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-56 w-full rounded-2xl" />
      </div>
    );
  }

  const licenses = licensesQuery.data?.licenses ?? [];
  const supportInfo = licensesQuery.data?.supportInfo;

  if (licenses.length === 0) {
    return (
      <div className="max-w-xl mx-auto">
        <EmptyState
          icon={ShoppingBag}
          title="لا توجد تراخيص برمجية مسجلة في هذا المتصفح"
          description="تصدر التراخيص البرمجية تلقائياً بعد تأكيد الدفع وترتبط بجلسة المتصفح الآمنة (HttpOnly Cookie)."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/FiveStore">
                <Button className="font-bold">تصفح الأنظمة البرمجية</Button>
              </Link>
              <Link href="/FiveStore/order/track">
                <Button variant="outline">تتبع أو استعادة طلب</Button>
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {actionError && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs font-bold text-destructive">
          {actionError}
        </div>
      )}

      {licenses.map(lic => {
        const revealedKey = revealedKeys[lic.id];
        const hasNewVersion =
          lic.latestVersion && lic.latestVersion.version !== lic.product.version;

        return (
          <article
            key={lic.id}
            className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-card"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-primary" />
                  <h2 className="text-lg font-black text-foreground">
                    {lic.product.name}
                  </h2>
                </div>
                <p className="text-xs text-foreground-muted font-mono">
                  طلب رقم: {lic.order.orderNumber} • الإصدار الحالي: v{lic.product.version}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="primary" size="sm">
                  {LICENSE_TYPE_LABELS[lic.licenseType] ?? lic.licenseType}
                </Badge>
                <Badge variant={getLicenseStatusVariant(lic.effectiveStatus)} size="sm">
                  {LICENSE_STATUS_LABELS[lic.effectiveStatus]}
                </Badge>
              </div>
            </div>

            {/* Key Info & One-Time Reveal */}
            <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs space-y-0.5">
                  <p className="font-bold text-foreground">مفتاح التفعيل</p>
                  <p className="font-mono text-foreground-muted">
                    {revealedKey ? revealedKey : `FC-••••-••••-••••-${lic.licenseKeyLast4}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {revealedKey && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        await navigator.clipboard.writeText(revealedKey);
                        setCopiedId(lic.id);
                        setTimeout(() => setCopiedId(null), 2000);
                      }}
                    >
                      {copiedId === lic.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={
                      rotateMutation.isPending || lic.effectiveStatus !== 'ACTIVE'
                    }
                    onClick={() => {
                      if (
                        window.confirm(
                          'توليد مفتاح جديد سيُظهر المفتاح مرة واحدة فقط ويبطل المفتاح السابق. هل تريد المتابعة؟',
                        )
                      ) {
                        rotateMutation.mutate(lic.id);
                      }
                    }}
                    className="gap-1.5 text-xs font-bold"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>توليد / كشف مفتاح جديد</span>
                  </Button>
                </div>
              </div>
              {revealedKey && (
                <p className="text-[11px] text-amber-400 font-bold">
                  احفظ هذا المفتاح الآن — لن يُعرض مرة أخرى لأنه يُخزَّن مشفراً (Hash فقط).
                </p>
              )}
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl border border-border/60 bg-surface p-3">
                <p className="text-foreground-muted">التفعيلات المستخدمة</p>
                <p className="font-mono font-black text-foreground mt-1">
                  {lic.currentActivations} / {lic.maxActivations}
                </p>
              </div>
              <div className="rounded-xl border border-border/60 bg-surface p-3">
                <p className="text-foreground-muted">تاريخ الانتهاء</p>
                <p className="font-mono font-bold text-foreground mt-1">
                  {lic.expiresAt
                    ? new Date(lic.expiresAt).toLocaleDateString('ar-EG')
                    : 'دائم (مدى الحياة)'}
                </p>
              </div>
              <div className="rounded-xl border border-border/60 bg-surface p-3">
                <p className="text-foreground-muted">سياسة التحديثات</p>
                <p className="font-bold text-foreground mt-1">
                  {UPDATE_POLICY_LABELS[lic.product.updatePolicy]}
                </p>
              </div>
              <div className="rounded-xl border border-border/60 bg-surface p-3">
                <p className="text-foreground-muted">آخر تفعيل</p>
                <p className="font-mono font-bold text-foreground mt-1">
                  {lic.activations[0]
                    ? new Date(lic.activations[0].activatedAt).toLocaleDateString('ar-EG')
                    : 'لم يُفعّل بعد'}
                </p>
              </div>
            </div>

            {/* Active Bindings */}
            {lic.activations.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-black text-foreground flex items-center gap-1.5">
                  <Laptop className="h-3.5 w-3.5 text-primary" />
                  <span>الأجهزة / النطاقات المفعّلة</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {lic.activations.map(act => (
                    <div
                      key={act.id}
                      className="flex items-center justify-between rounded-xl border border-border/60 bg-surface px-3 py-2 text-xs"
                    >
                      <span className="font-mono font-bold">
                        {act.activationLabel || act.activationType}
                      </span>
                      <span className="text-[11px] text-foreground-muted font-mono">
                        {new Date(act.activatedAt).toLocaleDateString('ar-EG')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Activate using revealed key */}
            {revealedKey && lic.effectiveStatus === 'ACTIVE' && (
              <div className="space-y-2">
                {activateTarget === lic.id ? (
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      if (!identifierInput.trim()) return;
                      activateMutation.mutate({
                        licenseKey: revealedKey,
                        identifier: identifierInput.trim(),
                        label: labelInput.trim() || identifierInput.trim(),
                      });
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <Input
                      value={identifierInput}
                      onChange={e => setIdentifierInput(e.target.value)}
                      placeholder="النطاق أو معرف الجهاز (مثال: myclinic.com)"
                      className="text-xs font-mono flex-1"
                    />
                    <Input
                      value={labelInput}
                      onChange={e => setLabelInput(e.target.value)}
                      placeholder="اسم توضيحي (اختياري)"
                      className="text-xs flex-1"
                    />
                    <Button
                      type="submit"
                      size="sm"
                      disabled={activateMutation.isPending}
                      className="font-bold"
                    >
                      تفعيل
                    </Button>
                  </form>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setActivateTarget(lic.id)}
                    className="gap-1.5 text-xs font-bold"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>تفعيل على جهاز / نطاق جديد</span>
                  </Button>
                )}
              </div>
            )}

            {/* Updates, Docs, Support */}
            <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-3">
                {lic.product.documentationUrl && (
                  <a
                    href={lic.product.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>التوثيق ودليل التشغيل</span>
                  </a>
                )}
                {hasNewVersion && lic.latestVersion && (
                  <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      يتوفر تحديث v{lic.latestVersion.version}{' '}
                      {lic.latestVersion.updateEligible ? '(متاح لك)' : '(ترقية مدفوعة)'}
                    </span>
                  </span>
                )}
              </div>
              {supportInfo?.storeEmail && (
                <span className="text-foreground-muted">
                  الدعم: {supportInfo.storeEmail}
                </span>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
