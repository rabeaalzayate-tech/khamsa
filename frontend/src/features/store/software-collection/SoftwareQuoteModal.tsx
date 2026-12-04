'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { storeApi } from '@/lib/api/store.api';
import { getSoftwareCollectionProducts } from './software-collection.data';
import { trackStoreEvent } from '../analytics/store-events';
import type {
  SoftwareCollectionLocale,
  SoftwareCollectionProduct,
  SoftwareCommercialModel,
} from './software-collection.types';

interface SoftwareQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProductSlug: SoftwareCollectionProduct['slug'];
  initialModel?: SoftwareCommercialModel;
  locale: SoftwareCollectionLocale;
  whatsappNumber?: string | null;
}

const MODEL_LABELS: Record<SoftwareCommercialModel, { ar: string; en: string }> = {
  MONTHLY_SAAS: {
    ar: 'اشتراك SaaS شهري',
    en: 'Monthly SaaS Subscription',
  },
  ANNUAL_SAAS: {
    ar: 'اشتراك SaaS سنوي',
    en: 'Annual SaaS Subscription',
  },
  LIFETIME_SOURCE_CODE: {
    ar: 'رخصة الكود المصدري مدى الحياة',
    en: 'Lifetime Source Code License',
  },
};

const COMMON_COUNTRIES = [
  { ar: 'مصر', en: 'Egypt' },
  { ar: 'السعودية', en: 'Saudi Arabia' },
  { ar: 'الإمارات', en: 'United Arab Emirates' },
  { ar: 'الكويت', en: 'Kuwait' },
  { ar: 'قطر', en: 'Qatar' },
  { ar: 'الأردن', en: 'Jordan' },
  { ar: 'عُمان', en: 'Oman' },
  { ar: 'البحرين', en: 'Bahrain' },
  { ar: 'المغرب', en: 'Morocco' },
  { ar: 'دولة أخرى', en: 'Other' },
];

function sanitizeWhatsappNumber(raw?: string | null): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[^0-9]/g, '');
  return digits.length >= 8 ? digits : null;
}

export function SoftwareQuoteModal({
  isOpen,
  onClose,
  initialProductSlug,
  initialModel = 'ANNUAL_SAAS',
  locale,
  whatsappNumber: initialWhatsappNumber,
}: SoftwareQuoteModalProps) {
  const products = getSoftwareCollectionProducts();
  const isAr = locale === 'ar';

  const [selectedSlug, setSelectedSlug] =
    useState<SoftwareCollectionProduct['slug']>(initialProductSlug);
  const [preferredModel, setPreferredModel] =
    useState<SoftwareCommercialModel>(initialModel);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCountry, setCustomerCountry] = useState(isAr ? 'مصر' : 'Egypt');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedQuoteNumber, setSubmittedQuoteNumber] = useState<string | null>(null);
  const [resolvedWhatsapp, setResolvedWhatsapp] = useState<string | null>(
    sanitizeWhatsappNumber(initialWhatsappNumber),
  );

  const submitGuardRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSelectedSlug(initialProductSlug);
  }, [initialProductSlug]);

  useEffect(() => {
    setPreferredModel(initialModel);
  }, [initialModel]);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMessage(null);
    setSubmittedQuoteNumber(null);

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitGuardRef.current) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || resolvedWhatsapp) return;
    let active = true;
    storeApi
      .getPublicSettings()
      .then(res => {
        if (active && res.success && res.data?.whatsappNumber) {
          setResolvedWhatsapp(sanitizeWhatsappNumber(res.data.whatsappNumber));
        }
      })
      .catch(() => {
        // Keep WhatsApp fallback hidden if official number is unavailable
      });
    return () => {
      active = false;
    };
  }, [isOpen, resolvedWhatsapp]);

  if (!isOpen) return null;

  const selectedProduct =
    products.find(product => product.slug === selectedSlug) ?? products[0];

  const buildWhatsappHref = (): string | null => {
    if (!resolvedWhatsapp) return null;
    const modelText = MODEL_LABELS[preferredModel][locale];
    const text = isAr
      ? `مرحباً فريق FiveCode Store، أرغب في طلب عرض سعر لنظام ${selectedProduct.name} (${selectedProduct.category.ar}) — النموذج المفضل: ${modelText}.`
      : `Hello FiveCode Store team, I would like to request pricing for ${selectedProduct.name} (${selectedProduct.category.en}) — Preferred model: ${modelText}.`;
    return `https://wa.me/${resolvedWhatsapp}?text=${encodeURIComponent(text)}`;
  };

  const whatsappHref = buildWhatsappHref();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitGuardRef.current) return;

    const trimmedName = customerName.trim();
    const trimmedEmail = customerEmail.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedCountry = customerCountry.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage(
        isAr
          ? 'يرجى إدخال الاسم الكامل (حرفان على الأقل).'
          : 'Please enter your full name (at least 2 characters).',
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage(
        isAr
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.',
      );
      return;
    }

    if (!/^[+0-9\s()-]{8,30}$/.test(trimmedPhone)) {
      setErrorMessage(
        isAr
          ? 'يرجى إدخال رقم هاتف أو واتساب صحيح (8 أرقام على الأقل).'
          : 'Please enter a valid phone or WhatsApp number (at least 8 characters).',
      );
      return;
    }

    if (trimmedCountry.length < 2) {
      setErrorMessage(
        isAr ? 'يرجى تحديد الدولة.' : 'Please select or enter your country.',
      );
      return;
    }

    const composedRequirements = [
      `FiveCode Software Collection Quote Request`,
      `Product: ${selectedProduct.name} (${selectedProduct.slug})`,
      `Preferred Model: ${MODEL_LABELS[preferredModel].en} / ${MODEL_LABELS[preferredModel].ar}`,
      trimmedMessage ? `Customer Notes: ${trimmedMessage}` : 'Customer Notes: Standard inquiry',
    ].join('\n');

    submitGuardRef.current = true;
    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await storeApi.submitQuoteRequest({
        productId: null,
        customerName: trimmedName,
        customerEmail: trimmedEmail,
        customerPhone: trimmedPhone,
        customerCountry: trimmedCountry,
        requirements: composedRequirements,
        budgetRange: MODEL_LABELS[preferredModel].en,
      });

      if (!response.success) {
        throw new Error(response.message || 'Quote request failed');
      }

      setSubmittedQuoteNumber(response.data?.quoteNumber ?? 'SUBMITTED');
      setMessage('');
      trackStoreEvent('submit_quote_request', {
        product_slug: selectedProduct.slug,
        product_name: selectedProduct.name,
        product_category: selectedProduct.categorySlug,
        commercial_model: preferredModel,
        source_location: 'quote_modal',
        locale,
      });
    } catch (error) {
      const apiMsg =
        error instanceof Error && error.message
          ? error.message
          : isAr
            ? 'تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.'
            : 'Unable to submit your request right now. Please try again or reach us via WhatsApp.';
      setErrorMessage(apiMsg);
    } finally {
      submitGuardRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="software-quote-modal-title"
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={event => {
        if (event.target === event.currentTarget && !submitting) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/15 bg-[#111215] text-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#111215]/95 backdrop-blur px-6 py-5">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#FFD400]">
              FiveCode Software Collection
            </p>
            <h2
              id="software-quote-modal-title"
              className="text-lg sm:text-xl font-black text-white mt-0.5"
            >
              {isAr ? 'طلب عرض سعر مخصص' : 'Request a Custom Quote'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label={isAr ? 'إغلاق النافذة' : 'Close dialog'}
            className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/80 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {submittedQuoteNumber ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-black text-white">
                  {isAr
                    ? 'تم استلام طلب عرض السعر بنجاح'
                    : 'Quote Request Received Successfully'}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  {isAr
                    ? `شكرًا لتواصلك معنا بخصوص نظام ${selectedProduct.name}. سيراجع فريق FiveCode طلبك ويتواصل معك بالتفاصيل والتسعير.`
                    : `Thank you for your interest in ${selectedProduct.name}. The FiveCode team will review your request and follow up with pricing details.`}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-black/40 px-4 py-2 text-xs font-mono text-[#FFD400]">
                <span>{isAr ? 'رقم الطلب:' : 'Reference:'}</span>
                <strong>{submittedQuoteNumber}</strong>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackStoreEvent('click_whatsapp', {
                        product_slug: selectedProduct.slug,
                        product_name: selectedProduct.name,
                        product_category: selectedProduct.categorySlug,
                        commercial_model: preferredModel,
                        source_location: 'quote_modal_success',
                        locale,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-xs sm:text-sm px-4 py-2.5 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {isAr ? 'المتابعة الفورية عبر واتساب' : 'Follow Up on WhatsApp'}
                    </span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white font-bold text-xs sm:text-sm px-4 py-2.5 transition-colors"
                >
                  {isAr ? 'إغلاق' : 'Close'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {errorMessage && (
                <div
                  id="quote-form-error"
                  role="alert"
                  aria-live="assertive"
                  className="flex items-start gap-2.5 rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200"
                >
                  <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Product & Commercial Model */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-product"
                    className="block text-xs font-bold text-white/80"
                  >
                    {isAr ? 'المنتج البرمجي' : 'Software Product'}
                  </label>
                  <select
                    id="quote-product"
                    value={selectedSlug}
                    onChange={e =>
                      setSelectedSlug(
                        e.target.value as SoftwareCollectionProduct['slug'],
                      )
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#FFD400] focus:outline-none"
                  >
                    {products.map(item => (
                      <option key={item.slug} value={item.slug} className="bg-[#111215]">
                        {item.name} — {item.category[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-model"
                    className="block text-xs font-bold text-white/80"
                  >
                    {isAr ? 'نموذج التعاقد المفضل' : 'Preferred Commercial Model'}
                  </label>
                  <select
                    id="quote-model"
                    value={preferredModel}
                    onChange={e =>
                      setPreferredModel(e.target.value as SoftwareCommercialModel)
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#FFD400] focus:outline-none"
                  >
                    {(Object.keys(MODEL_LABELS) as SoftwareCommercialModel[]).map(
                      modelKey => (
                        <option key={modelKey} value={modelKey} className="bg-[#111215]">
                          {MODEL_LABELS[modelKey][locale]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-bold text-white/80"
                  >
                    {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    ref={nameInputRef}
                    id="quote-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    placeholder={isAr ? 'مثال: أحمد محمود' : 'e.g. Ahmed Mahmoud'}
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-email"
                    className="block text-xs font-bold text-white/80"
                  >
                    {isAr ? 'البريد الإلكتروني *' : 'Email Address *'}
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    dir="ltr"
                    value={customerEmail}
                    onChange={e => setCustomerEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-bold text-white/80"
                  >
                    {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                    placeholder="+20 100 000 0000"
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quote-country"
                    className="block text-xs font-bold text-white/80"
                  >
                    {isAr ? 'الدولة *' : 'Country *'}
                  </label>
                  <select
                    id="quote-country"
                    value={customerCountry}
                    onChange={e => setCustomerCountry(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[#FFD400] focus:outline-none"
                  >
                    {COMMON_COUNTRIES.map(country => (
                      <option
                        key={country.en}
                        value={country[locale]}
                        className="bg-[#111215]"
                      >
                        {country[locale]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Optional Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="quote-message"
                  className="block text-xs font-bold text-white/80"
                >
                  {isAr
                    ? 'تفاصيل إضافية (اختياري — عدد الفروع، المستخدمين، التخصيصات)'
                    : 'Optional Message (branches, team size, custom requirements)'}
                </label>
                <textarea
                  id="quote-message"
                  rows={3}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={
                    isAr
                      ? 'أخبرنا باختصار عن طبيعة عملك وأي متطلبات خاصة...'
                      : 'Briefly describe your business size or any custom requirements...'
                  }
                  className="w-full rounded-xl border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#FFD400] focus:outline-none resize-none"
                />
              </div>

              {/* Transparency strip */}
              <div className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[11px] text-white/65 leading-relaxed">
                <ShieldCheck className="h-4 w-4 text-[#00FFCC] shrink-0 mt-0.5" />
                <span>
                  {isAr
                    ? 'يتم حفظ طلبك رسميًا عبر نظام عروض الأسعار في FiveCode Store دون أي خصم مالي تلقائي.'
                    : 'Your inquiry is submitted directly to the FiveCode Store quote system with zero automatic billing.'}
                </span>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFD400] hover:bg-[#ffdf38] disabled:opacity-60 text-[#0B0B0B] font-black text-sm px-5 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{isAr ? 'جاري الإرسال...' : 'Submitting...'}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>{isAr ? 'إرسال طلب عرض السعر' : 'Submit Quote Request'}</span>
                    </>
                  )}
                </button>

                {whatsappHref && (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackStoreEvent('click_whatsapp', {
                        product_slug: selectedProduct.slug,
                        product_name: selectedProduct.name,
                        product_category: selectedProduct.categorySlug,
                        commercial_model: preferredModel,
                        source_location: 'quote_modal_form',
                        locale,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-bold text-sm px-4 py-3 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{isAr ? 'تواصل عبر واتساب' : 'WhatsApp'}</span>
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
