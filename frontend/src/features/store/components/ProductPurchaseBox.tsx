'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Zap,
  CheckCircle2,
  ShieldCheck,
  FileArchive,
  Layers,
  Check,
  MessageSquareQuote,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { ProductPrice } from './ProductPrice';
import { useCart } from '../cart/CartContext';
import { storeApi } from '@/lib/api/store.api';
import {
  DELIVERY_TYPE_LABELS,
  LICENSE_TYPE_LABELS,
  PRODUCT_TYPE_LABELS,
  UPDATE_POLICY_LABELS,
  type StoreProduct,
} from '../store.types';

interface ProductPurchaseBoxProps {
  product: StoreProduct;
}

export function ProductPurchaseBox({ product }: ProductPurchaseBoxProps) {
  const router = useRouter();
  const { addItem, hasItem, isHydrated, openDrawer } = useCart();
  const inCart = isHydrated && hasItem(product.id);
  const isCustomQuote =
    product.deliveryType === 'CUSTOM_QUOTE' || product.productType === 'CUSTOM_SOFTWARE';

  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteCountry, setQuoteCountry] = useState('Egypt');
  const [quoteRequirements, setQuoteRequirements] = useState('');
  const [quoteSuccessNumber, setQuoteSuccessNumber] = useState<string | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [isSubmittingQuote, setIsSubmittingQuote] = useState(false);

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteError(null);
    setIsSubmittingQuote(true);
    try {
      const res = await storeApi.submitQuoteRequest({
        productId: product.id,
        customerName: quoteName,
        customerEmail: quoteEmail,
        customerPhone: quotePhone,
        customerCountry: quoteCountry,
        requirements: quoteRequirements,
      });
      setQuoteSuccessNumber(res.data.quoteNumber);
      setShowQuoteForm(false);
    } catch (err: unknown) {
      setQuoteError(
        err instanceof Error ? err.message : 'تعذر إرسال طلب عرض السعر. تحقق من البيانات.',
      );
    } finally {
      setIsSubmittingQuote(false);
    }
  };

  const isAvailable =
    product.status === 'PUBLISHED' &&
    (product.maxLicenses === null ||
      product.maxLicenses === undefined ||
      product.salesCount < product.maxLicenses);

  const handleAddToCart = () => {
    if (inCart) {
      openDrawer();
      return;
    }
    const res = addItem(product, 1);
    if (res.ok) {
      openDrawer();
    }
  };

  const handleBuyNow = () => {
    if (!inCart) {
      const res = addItem(product, 1);
      if (!res.ok && res.reason !== 'ALREADY_IN_CART') {
        return;
      }
    }
    router.push('/FiveStore/cart');
  };

  return (
    <aside className="rounded-2xl border border-border bg-card p-6 space-y-5 shadow-card sticky top-24">
      {/* Status & Type */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge variant="primary" size="sm">
          <Layers className="h-3 w-3" />
          <span>{PRODUCT_TYPE_LABELS[product.productType] ?? product.productType}</span>
        </Badge>

        {isAvailable ? (
          <Badge variant="success" size="sm">
            <CheckCircle2 className="h-3 w-3" />
            <span>متاح للتحميل الفوري بعد التأكيد</span>
          </Badge>
        ) : (
          <Badge variant="danger" size="sm">
            <span>غير متاح حالياً</span>
          </Badge>
        )}
      </div>

      {/* Price */}
      <div className="py-3 border-y border-border/70">
        <ProductPrice product={product} size="lg" />
      </div>

      {/* Metadata Summary */}
      <dl className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between">
          <dt className="text-foreground-muted flex items-center gap-1.5">
            <FileArchive className="h-3.5 w-3.5 text-primary" />
            <span>الإصدار</span>
          </dt>
          <dd className="font-mono font-bold text-foreground">v{product.version}</dd>
        </div>

        {product.programmingLanguage && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">لغة البرمجة</dt>
            <dd className="font-mono font-bold text-foreground">
              {product.programmingLanguage}
            </dd>
          </div>
        )}

        {product.framework && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">إطار العمل</dt>
            <dd className="font-mono font-bold text-foreground">{product.framework}</dd>
          </div>
        )}

        {product.difficultyLevel && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">المستوى</dt>
            <dd className="font-bold text-foreground">{product.difficultyLevel}</dd>
          </div>
        )}

        {typeof product.digitalFilesCount === 'number' && product.digitalFilesCount > 0 && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">الملفات المرفقة</dt>
            <dd className="font-mono font-bold text-foreground">
              {product.digitalFilesCount} ملف
            </dd>
          </div>
        )}

        {product.deliveryType && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">طريقة التسليم</dt>
            <dd className="font-bold text-foreground">
              {DELIVERY_TYPE_LABELS[product.deliveryType]}
            </dd>
          </div>
        )}

        {product.licenseType && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">نوع الترخيص</dt>
            <dd className="font-bold text-foreground">
              {LICENSE_TYPE_LABELS[product.licenseType]}
              {product.maxActivations ? ` (${product.maxActivations})` : ''}
            </dd>
          </div>
        )}

        {product.updatePolicy && (
          <div className="flex items-center justify-between">
            <dt className="text-foreground-muted">التحديثات</dt>
            <dd className="font-bold text-foreground">
              {UPDATE_POLICY_LABELS[product.updatePolicy]}
            </dd>
          </div>
        )}
      </dl>

      {/* Cart or Quote Actions */}
      {isCustomQuote ? (
        <div className="space-y-3 pt-2">
          {quoteSuccessNumber ? (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs space-y-1">
              <p className="font-black text-emerald-400">تم استلام طلب عرض السعر</p>
              <p className="font-mono text-foreground">رقم الطلب: {quoteSuccessNumber}</p>
            </div>
          ) : (
            <Button
              type="button"
              onClick={() => setShowQuoteForm(prev => !prev)}
              className="w-full gap-2 font-black"
            >
              <MessageSquareQuote className="h-4 w-4" />
              <span>اطلب عرض سعر مخصص</span>
            </Button>
          )}

          {showQuoteForm && (
            <form onSubmit={handleQuoteSubmit} className="space-y-2.5 pt-2 border-t border-border">
              <Input
                required
                placeholder="الاسم الكامل"
                value={quoteName}
                onChange={e => setQuoteName(e.target.value)}
                className="text-xs"
              />
              <Input
                required
                type="email"
                placeholder="البريد الإلكتروني"
                value={quoteEmail}
                onChange={e => setQuoteEmail(e.target.value)}
                className="text-xs"
              />
              <Input
                required
                placeholder="رقم الهاتف / واتساب"
                value={quotePhone}
                onChange={e => setQuotePhone(e.target.value)}
                className="text-xs"
              />
              <Input
                required
                placeholder="الدولة"
                value={quoteCountry}
                onChange={e => setQuoteCountry(e.target.value)}
                className="text-xs"
              />
              <Textarea
                required
                rows={3}
                placeholder="اشرح متطلبات المشروع أو التعديلات المطلوبة..."
                value={quoteRequirements}
                onChange={e => setQuoteRequirements(e.target.value)}
                className="text-xs"
              />
              {quoteError && <p className="text-xs text-destructive font-bold">{quoteError}</p>}
              <Button type="submit" disabled={isSubmittingQuote} className="w-full font-bold">
                {isSubmittingQuote ? 'جاري الإرسال...' : 'إرسال طلب العرض'}
              </Button>
            </form>
          )}
        </div>
      ) : (
        <div className="space-y-2.5 pt-2">
          <Button
            type="button"
            disabled={!isAvailable}
            onClick={handleAddToCart}
            variant={inCart ? 'secondary' : 'primary'}
            className="w-full gap-2 font-black"
          >
            {inCart ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                <span>مضاف في السلة — عرض السلة</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                <span>أضف إلى السلة</span>
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={!isAvailable}
            onClick={handleBuyNow}
            className="w-full gap-2 font-bold"
          >
            <Zap className="h-4 w-4 text-primary" />
            <span>اشترِ الآن</span>
          </Button>
        </div>
      )}

      {/* Trust Badge */}
      <div className="rounded-xl bg-surface p-3 border border-border/70 flex items-start gap-2.5 text-[11px] text-foreground-secondary leading-relaxed">
        <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <span>
          روابط تحميل خاصة ومؤمّنة تُفعّل فور تأكيد الدفع من إدارة خمسة برمجة بالبلدي.
        </span>
      </div>
    </aside>
  );
}
