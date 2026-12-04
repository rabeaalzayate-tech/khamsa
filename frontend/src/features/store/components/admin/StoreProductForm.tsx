'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Save,
  Upload,
  Trash2,
  FileArchive,
  Lock,
  Loader2,
  ImagePlus,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Badge } from '@/components/ui/Badge';
import { mediaApi } from '@/lib/api/media.api';
import {
  storeAdminApi,
  type AdminStoreProduct,
  type DigitalFileMeta,
} from '@/lib/api/store-admin.api';
import { useAuth } from '@/features/auth';
import { useCart } from '../../cart/CartContext';
import {
  DELIVERY_TYPE_LABELS,
  LICENSE_TYPE_LABELS,
  PRODUCT_TYPE_LABELS,
  UPDATE_POLICY_LABELS,
  type StoreCurrency,
  type StoreDeliveryType,
  type StoreLicenseType,
  type StoreProductStatus,
  type StoreProductType,
  type StoreUpdatePolicy,
} from '../../store.types';

interface StoreProductFormProps {
  initialProduct?: AdminStoreProduct;
}

export function StoreProductForm({ initialProduct }: StoreProductFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAdmin } = useAuth();
  const { notify } = useCart();

  const isEdit = Boolean(initialProduct);

  const { data: categories = [] } = useQuery({
    queryKey: ['admin', 'store', 'categories'],
    queryFn: async () => (await storeAdminApi.getCategories()).data,
  });

  const [name, setName] = useState(initialProduct?.name ?? '');
  const [slug, setSlug] = useState(initialProduct?.slug ?? '');
  const [shortDescription, setShortDescription] = useState(
    initialProduct?.shortDescription ?? '',
  );
  const [description, setDescription] = useState(initialProduct?.description ?? '');
  const [categoryId, setCategoryId] = useState(initialProduct?.categoryId ?? '');
  const [productType, setProductType] = useState<StoreProductType>(
    initialProduct?.productType ?? 'FULL_STACK',
  );
  const [deliveryType, setDeliveryType] = useState<StoreDeliveryType>(
    initialProduct?.deliveryType ?? 'INSTANT_DOWNLOAD',
  );
  const [licenseType, setLicenseType] = useState<StoreLicenseType | ''>(
    initialProduct?.licenseType ?? '',
  );
  const [maxActivations, setMaxActivations] = useState(
    String(initialProduct?.maxActivations ?? 1),
  );
  const [licenseDurationDays, setLicenseDurationDays] = useState(
    initialProduct?.licenseDurationDays ? String(initialProduct.licenseDurationDays) : '',
  );
  const [installationRequired, setInstallationRequired] = useState(
    initialProduct?.installationRequired ?? false,
  );
  const [supportDurationDays, setSupportDurationDays] = useState(
    initialProduct?.supportDurationDays ? String(initialProduct.supportDurationDays) : '',
  );
  const [updatePolicy, setUpdatePolicy] = useState<StoreUpdatePolicy>(
    initialProduct?.updatePolicy ?? 'FREE_LIFETIME',
  );
  const [documentationUrl, setDocumentationUrl] = useState(
    initialProduct?.documentationUrl ?? '',
  );
  const [currency, setCurrency] = useState<StoreCurrency>(
    initialProduct?.currency ?? 'EGP',
  );
  const [originalPriceMajor, setOriginalPriceMajor] = useState(
    initialProduct ? String(initialProduct.originalPriceMinor / 100) : '500',
  );
  const [salePriceMajor, setSalePriceMajor] = useState(
    initialProduct?.salePriceMinor !== null &&
      initialProduct?.salePriceMinor !== undefined
      ? String(initialProduct.salePriceMinor / 100)
      : '',
  );
  const [technologiesText, setTechnologiesText] = useState(
    (initialProduct?.technologies ?? []).join(', '),
  );
  const [tagsText, setTagsText] = useState((initialProduct?.tags ?? []).join(', '));
  const [programmingLanguage, setProgrammingLanguage] = useState(
    initialProduct?.programmingLanguage ?? '',
  );
  const [framework, setFramework] = useState(initialProduct?.framework ?? '');
  const [difficultyLevel, setDifficultyLevel] = useState(
    initialProduct?.difficultyLevel ?? '',
  );
  const [version, setVersion] = useState(initialProduct?.version ?? '1.0.0');
  const [thumbnail, setThumbnail] = useState(initialProduct?.thumbnail ?? '');
  const [gallery, setGallery] = useState<string[]>(initialProduct?.gallery ?? []);
  const [demoUrl, setDemoUrl] = useState(initialProduct?.demoUrl ?? '');
  const [videoUrl, setVideoUrl] = useState(initialProduct?.videoUrl ?? '');
  const [featuresText, setFeaturesText] = useState(
    (initialProduct?.features ?? []).join('\n'),
  );
  const [requirementsText, setRequirementsText] = useState(
    (initialProduct?.requirements ?? []).join('\n'),
  );
  const [includedFilesText, setIncludedFilesText] = useState(
    (initialProduct?.includedFiles ?? []).join('\n'),
  );
  const [installGuide, setInstallGuide] = useState(
    initialProduct?.installGuide ?? '',
  );
  const [documentation, setDocumentation] = useState(
    initialProduct?.documentation ?? '',
  );
  const [metaTitle, setMetaTitle] = useState(initialProduct?.seo?.metaTitle ?? '');
  const [metaDescription, setMetaDescription] = useState(
    initialProduct?.seo?.metaDescription ?? '',
  );
  const [status, setStatus] = useState<StoreProductStatus>(
    initialProduct?.status ?? 'DRAFT',
  );
  const [isFeatured, setIsFeatured] = useState(
    initialProduct?.isFeatured ?? false,
  );
  const [isBestSeller, setIsBestSeller] = useState(
    initialProduct?.isBestSeller ?? false,
  );
  const [isNewArrival, setIsNewArrival] = useState(
    initialProduct?.isNewArrival ?? false,
  );
  const [digitalFiles, setDigitalFiles] = useState<DigitalFileMeta[]>(
    initialProduct?.digitalFiles ?? [],
  );

  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingPrivate, setIsUploadingPrivate] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handlePublicImageUpload = async (
    file: File,
    target: 'thumbnail' | 'gallery',
  ) => {
    try {
      setIsUploadingImage(true);
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'general');
      const res = await mediaApi.uploadFile(fd);
      const url = res.data.url;
      if (target === 'thumbnail') {
        setThumbnail(url);
      } else {
        setGallery(prev => [...prev, url]);
      }
      notify({ type: 'success', message: 'تم رفع الصورة بنجاح.' });
    } catch {
      notify({ type: 'error', message: 'فشل رفع الصورة.' });
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handlePrivateFileUpload = async (file: File) => {
    if (!initialProduct?.id) return;
    try {
      setIsUploadingPrivate(true);
      const res = await storeAdminApi.uploadPrivateFile(
        initialProduct.id,
        file,
        version,
      );
      setDigitalFiles(prev => [...prev, res.data]);
      notify({
        type: 'success',
        message: `تم رفع الملف الخاص "${res.data.originalName}" إلى Private R2.`,
      });
    } catch (err: unknown) {
      notify({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'فشل رفع الملف إلى التخزين الخاص.',
      });
    } finally {
      setIsUploadingPrivate(false);
    }
  };

  const handleDeletePrivateFile = async (fileId: string) => {
    if (!initialProduct?.id) return;
    if (!window.confirm('هل تريد حذف هذا الملف الرقمي نهائياً من التخزين الخاص؟')) {
      return;
    }
    try {
      await storeAdminApi.deletePrivateFile(initialProduct.id, fileId);
      setDigitalFiles(prev => prev.filter(f => f.id !== fileId));
      notify({ type: 'info', message: 'تم حذف الملف الرقمي.' });
    } catch {
      notify({ type: 'error', message: 'تعذر حذف الملف الرقمي.' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const effectiveCategoryId = categoryId || categories[0]?.id;
    if (!effectiveCategoryId) {
      setErrorMsg('يرجى إنشاء تصنيف واحد على الأقل قبل إضافة المنتج.');
      return;
    }

    const origMinor = Math.round((Number(originalPriceMajor) || 0) * 100);
    const saleMinor =
      salePriceMajor.trim() !== ''
        ? Math.round((Number(salePriceMajor) || 0) * 100)
        : null;

    if (saleMinor !== null && saleMinor > origMinor) {
      setErrorMsg('سعر الخصم لا يمكن أن يكون أكبر من السعر الأصلي.');
      return;
    }

    const payload = {
      name: name.trim(),
      ...(slug.trim() ? { slug: slug.trim() } : {}),
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      categoryId: effectiveCategoryId,
      productType,
      deliveryType,
      supportedDeliveryTypes: [deliveryType],
      licenseType: licenseType || null,
      maxActivations: Math.max(1, Number(maxActivations) || 1),
      licenseDurationDays: licenseDurationDays.trim()
        ? Number(licenseDurationDays)
        : null,
      installationRequired,
      supportDurationDays: supportDurationDays.trim()
        ? Number(supportDurationDays)
        : null,
      updatePolicy,
      documentationUrl: documentationUrl.trim() || null,
      currency,
      originalPriceMinor: origMinor,
      salePriceMinor: saleMinor,
      technologies: technologiesText
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
      tags: tagsText
        .split(',')
        .map(s => s.trim())
        .filter(Boolean),
      programmingLanguage: programmingLanguage.trim() || null,
      framework: framework.trim() || null,
      difficultyLevel: difficultyLevel.trim() || null,
      version: version.trim() || '1.0.0',
      thumbnail: thumbnail.trim() || null,
      gallery,
      demoUrl: demoUrl.trim() || null,
      videoUrl: videoUrl.trim() || null,
      features: featuresText
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean),
      requirements: requirementsText
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean),
      includedFiles: includedFilesText
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean),
      installGuide: installGuide.trim() || null,
      documentation: documentation.trim() || null,
      status: isAdmin ? status : 'DRAFT',
      isFeatured,
      isBestSeller,
      isNewArrival,
      seo: {
        metaTitle: metaTitle.trim() || undefined,
        metaDescription: metaDescription.trim() || undefined,
      },
    };

    try {
      setIsSaving(true);
      if (isEdit && initialProduct) {
        await storeAdminApi.updateProduct(initialProduct.id, payload);
        queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'products'] });
        notify({ type: 'success', message: 'تم تحديث بيانات المنتج بنجاح.' });
      } else {
        const res = await storeAdminApi.createProduct(payload);
        queryClient.invalidateQueries({ queryKey: ['admin', 'store', 'products'] });
        notify({ type: 'success', message: 'تم إنشاء المنتج! يمكنك الآن رفع الملفات الرقمية.' });
        router.push(`/FiveStore/admin/products/${res.data.id}/edit`);
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'تعذر حفظ المنتج. تأكد من جميع الحقول.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-xs text-destructive font-bold"
        >
          {errorMsg}
        </div>
      )}

      {/* Basic Info */}
      <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-black text-foreground border-b border-border pb-3">
          1. المعلومات الأساسية
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">اسم المنتج *</label>
            <Input
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="مثال: لوحة تحكم متجر Next.js متكاملة"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">الرابط (Slug - اختياري)</label>
            <Input
              dir="ltr"
              value={slug}
              onChange={e => setSlug(e.target.value)}
              placeholder="nextjs-store-dashboard"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">التصنيف *</label>
            <select
              value={categoryId || categories[0]?.id || ''}
              onChange={e => setCategoryId(e.target.value)}
              className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
            >
              {categories.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">نوع المنتج *</label>
            <select
              value={productType}
              onChange={e => setProductType(e.target.value as StoreProductType)}
              className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
            >
              {Object.entries(PRODUCT_TYPE_LABELS).map(([k, lbl]) => (
                <option key={k} value={k}>
                  {lbl}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold">وصف مختصر *</label>
            <Textarea
              required
              rows={2}
              value={shortDescription}
              onChange={e => setShortDescription(e.target.value)}
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold">الوصف التفصيلي *</label>
            <Textarea
              required
              rows={5}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Media & Gallery */}
      <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-black text-foreground border-b border-border pb-3">
          2. الصور والمعاينة
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold">الصورة الرئيسية (Thumbnail)</label>
            <div className="flex gap-2">
              <Input
                dir="ltr"
                value={thumbnail}
                onChange={e => setThumbnail(e.target.value)}
                placeholder="https://..."
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-surface text-xs font-bold cursor-pointer hover:bg-surface-hover shrink-0">
                <Upload className="h-3.5 w-3.5" />
                <span>{isUploadingImage ? '...' : 'رفع'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={e => {
                    const f = e.target.files?.[0];
                    if (f) handlePublicImageUpload(f, 'thumbnail');
                  }}
                />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold">إضافة صور للمعرض (Gallery)</label>
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-border bg-surface text-xs font-bold cursor-pointer hover:border-primary/50">
              <ImagePlus className="h-4 w-4 text-primary" />
              <span>رفع لقطة شاشة جديدة</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) handlePublicImageUpload(f, 'gallery');
                }}
              />
            </label>
          </div>
        </div>

        {gallery.length > 0 && (
          <div className="flex flex-wrap gap-3 pt-2">
            {gallery.map((img, i) => (
              <div
                key={`${img}-${i}`}
                className="relative h-20 w-28 rounded-xl overflow-hidden border border-border group"
              >
                <Image src={img} alt={`Screenshot ${i + 1}`} fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => setGallery(prev => prev.filter((_, idx) => idx !== i))}
                  className="absolute top-1 left-1 p-1 rounded-lg bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="حذف الصورة"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">رابط المعاينة الحية (Live Demo)</label>
            <Input dir="ltr" value={demoUrl} onChange={e => setDemoUrl(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">رابط الفيديو الاستعراضي</label>
            <Input dir="ltr" value={videoUrl} onChange={e => setVideoUrl(e.target.value)} />
          </div>
        </div>
      </section>

      {/* Delivery, Licensing & Updates */}
      <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-black text-foreground border-b border-border pb-3">
          3. التسليم، التراخيص والتحديثات
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">طريقة التسليم الأساسية *</label>
            <select
              value={deliveryType}
              onChange={e => setDeliveryType(e.target.value as StoreDeliveryType)}
              className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
            >
              {(Object.keys(DELIVERY_TYPE_LABELS) as StoreDeliveryType[]).map(dt => (
                <option key={dt} value={dt}>
                  {DELIVERY_TYPE_LABELS[dt]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold">سياسة التحديثات</label>
            <select
              value={updatePolicy}
              onChange={e => setUpdatePolicy(e.target.value as StoreUpdatePolicy)}
              className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
            >
              {(Object.keys(UPDATE_POLICY_LABELS) as StoreUpdatePolicy[]).map(up => (
                <option key={up} value={up}>
                  {UPDATE_POLICY_LABELS[up]}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold">مدة الدعم الفني (بالأيام)</label>
            <Input
              dir="ltr"
              type="number"
              min="0"
              placeholder="مثال: 180"
              value={supportDurationDays}
              onChange={e => setSupportDurationDays(e.target.value)}
            />
          </div>
        </div>

        {(deliveryType === 'LICENSE_ACTIVATION' ||
          productType === 'SOFTWARE_SYSTEM' ||
          Boolean(licenseType)) && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border/60">
            <div className="space-y-1.5">
              <label className="text-xs font-bold">نوع الترخيص</label>
              <select
                value={licenseType}
                onChange={e => setLicenseType(e.target.value as StoreLicenseType | '')}
                className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
              >
                <option value="">بدون ترخيص برمجي</option>
                {(Object.keys(LICENSE_TYPE_LABELS) as StoreLicenseType[]).map(lt => (
                  <option key={lt} value={lt}>
                    {LICENSE_TYPE_LABELS[lt]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold">الحد الأقصى للتفعيلات</label>
              <Input
                dir="ltr"
                type="number"
                min="1"
                value={maxActivations}
                onChange={e => setMaxActivations(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold">مدة الترخيص (بالأيام - فارغ = دائم)</label>
              <Input
                dir="ltr"
                type="number"
                min="1"
                placeholder="دائم"
                value={licenseDurationDays}
                onChange={e => setLicenseDurationDays(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">رابط التوثيق (Documentation URL)</label>
            <Input
              dir="ltr"
              placeholder="https://..."
              value={documentationUrl}
              onChange={e => setDocumentationUrl(e.target.value)}
            />
          </div>
          <label className="flex items-center gap-2 text-xs font-bold pt-6 cursor-pointer">
            <input
              type="checkbox"
              checked={installationRequired}
              onChange={e => setInstallationRequired(e.target.checked)}
              className="rounded border-border"
            />
            <span>يتطلب تنصيب/إعداد بواسطة الفريق</span>
          </label>
        </div>
      </section>

      {/* Pricing & Technologies */}
      <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-black text-foreground border-b border-border pb-3">
          3. التسعير والتقنيات
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">العملة *</label>
            <select
              value={currency}
              onChange={e => setCurrency(e.target.value as StoreCurrency)}
              className="w-full rounded-xl border border-input bg-surface px-3 py-2.5 text-xs font-bold"
            >
              <option value="EGP">جنيه مصري (EGP)</option>
              <option value="USD">دولار أمريكي (USD)</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">السعر الأصلي *</label>
            <Input
              dir="ltr"
              type="number"
              min="0"
              step="0.01"
              required
              value={originalPriceMajor}
              onChange={e => setOriginalPriceMajor(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">سعر الخصم (اختياري)</label>
            <Input
              dir="ltr"
              type="number"
              min="0"
              step="0.01"
              value={salePriceMajor}
              onChange={e => setSalePriceMajor(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">التقنيات (مفصولة بفاصلة)</label>
            <Input
              dir="ltr"
              value={technologiesText}
              onChange={e => setTechnologiesText(e.target.value)}
              placeholder="Next.js, TypeScript, Prisma, MySQL"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">الوسوم (Tags مفصولة بفاصلة)</label>
            <Input
              value={tagsText}
              onChange={e => setTagsText(e.target.value)}
              placeholder="متجر, مشروع تخرج"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">لغة البرمجة</label>
            <Input
              dir="ltr"
              value={programmingLanguage}
              onChange={e => setProgrammingLanguage(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">إطار العمل (Framework)</label>
            <Input
              dir="ltr"
              value={framework}
              onChange={e => setFramework(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">المستوى</label>
            <Input
              value={difficultyLevel}
              onChange={e => setDifficultyLevel(e.target.value)}
              placeholder="متوسط / متقدم"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">رقم الإصدار</label>
            <Input dir="ltr" value={version} onChange={e => setVersion(e.target.value)} />
          </div>
        </div>
      </section>

      {/* Details & Docs */}
      <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-black text-foreground border-b border-border pb-3">
          4. المميزات ودليل التثبيت
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">المميزات (سطر لكل ميزة)</label>
            <Textarea
              rows={4}
              value={featuresText}
              onChange={e => setFeaturesText(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">متطلبات التشغيل (سطر لكل متطلب)</label>
            <Textarea
              rows={4}
              value={requirementsText}
              onChange={e => setRequirementsText(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">محتويات الحزمة (سطر لكل ملف)</label>
            <Textarea
              rows={4}
              value={includedFilesText}
              onChange={e => setIncludedFilesText(e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">دليل التثبيت والتشغيل</label>
            <Textarea
              rows={4}
              dir="ltr"
              value={installGuide}
              onChange={e => setInstallGuide(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">التوثيق الفني</label>
            <Textarea
              rows={4}
              value={documentation}
              onChange={e => setDocumentation(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Private R2 Digital Files (Edit mode + ADMIN only) */}
      <section className="rounded-2xl border border-primary/30 bg-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <h2 className="text-base font-black text-foreground flex items-center gap-2">
            <Lock className="h-4 w-4 text-primary" />
            <span>5. الملفات الرقمية المدفوعة (Private Cloudflare R2)</span>
          </h2>
          <Badge variant="gold" size="sm">
            تخزين خاص مشفر
          </Badge>
        </div>

        {!isEdit ? (
          <p className="text-xs text-foreground-muted">
            احفظ المنتج أولاً لتتمكن من رفع ملفات المشروع (`.zip`, `.pdf`) إلى التخزين الخاص.
          </p>
        ) : !isAdmin ? (
          <p className="text-xs text-foreground-muted">
            رفع وحذف الملفات الرقمية المدفوعة متاح لصلاحية المدير (ADMIN) فقط.
          </p>
        ) : (
          <div className="space-y-4">
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-primary/40 bg-primary/5 text-xs font-bold cursor-pointer hover:bg-primary/10">
              <FileArchive className="h-4 w-4 text-primary" />
              <span>
                {isUploadingPrivate
                  ? 'جارٍ الرفع إلى Private R2...'
                  : 'رفع ملف مشروع (.zip, .pdf, .tar.gz)'}
              </span>
              <input
                type="file"
                accept=".zip,.pdf,.tar,.gz,.tgz,.7z,.rar,.txt,.md,.json"
                disabled={isUploadingPrivate}
                className="hidden"
                onChange={e => {
                  const f = e.target.files?.[0];
                  if (f) handlePrivateFileUpload(f);
                }}
              />
            </label>

            {digitalFiles.length > 0 && (
              <div className="space-y-2">
                {digitalFiles.map(file => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface p-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-foreground truncate">
                        {file.originalName}
                      </p>
                      <p className="text-[11px] font-mono text-foreground-muted">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB • v{file.version}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeletePrivateFile(file.id)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* SEO & Publishing */}
      <section className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h2 className="text-base font-black text-foreground border-b border-border pb-3">
          6. إعدادات SEO والنشر
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold">عنوان SEO</label>
            <Input value={metaTitle} onChange={e => setMetaTitle(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold">وصف SEO</label>
            <Input
              value={metaDescription}
              onChange={e => setMetaDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          {isAdmin && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold">حالة النشر</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as StoreProductStatus)}
                className="w-full rounded-xl border border-input bg-surface px-3 py-2 text-xs font-bold"
              >
                <option value="DRAFT">مسودة (Draft)</option>
                <option value="PUBLISHED">منشور (Published)</option>
                <option value="ARCHIVED">مؤرشف (Archived)</option>
              </select>
            </div>
          )}

          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer pt-5">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={e => setIsFeatured(e.target.checked)}
            />
            <span>منتج مميز</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer pt-5">
            <input
              type="checkbox"
              checked={isBestSeller}
              onChange={e => setIsBestSeller(e.target.checked)}
            />
            <span>الأكثر مبيعاً</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer pt-5">
            <input
              type="checkbox"
              checked={isNewArrival}
              onChange={e => setIsNewArrival(e.target.checked)}
            />
            <span>وصل حديثاً</span>
          </label>
        </div>
      </section>

      <div className="flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/FiveStore/admin/products')}
        >
          إلغاء
        </Button>
        <Button type="submit" disabled={isSaving} className="gap-2 font-black">
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>جارٍ الحفظ...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>{isEdit ? 'حفظ التعديلات' : 'إنشاء المنتج'}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
