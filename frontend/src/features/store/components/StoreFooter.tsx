import React from 'react';
import Link from 'next/link';
import { Store, ShieldCheck, KeyRound, Download, Package } from 'lucide-react';

export function StoreFooter() {
  return (
    <footer
      className="border-t border-white/10 bg-[#0B0B0B] text-white/75 mt-auto"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
        <div className="space-y-3 md:col-span-1">
          <Link href="/FiveStore" className="inline-flex items-center gap-2 text-white">
            <span className="h-8 w-8 rounded-lg bg-[#FFD400] text-[#0B0B0B] flex items-center justify-center font-black">
              <Store className="h-4 w-4" />
            </span>
            <span className="text-base font-black">
              Five<span className="text-[#FFD400]">Store</span>
            </span>
          </Link>
          <p className="leading-relaxed text-white/60">
            متجر خمسة برمجة بالبلدي للأنظمة البرمجية المتكاملة، قوالب المونتاج،
            والتراخيص الرقمية المؤمّنة.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-white font-black">أقسام المتجر</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/FiveStore/products" className="hover:text-[#FFD400]">
                جميع المنتجات
              </Link>
            </li>
            <li>
              <Link
                href="/FiveStore/products?productType=SOFTWARE_SYSTEM"
                className="hover:text-[#FFD400]"
              >
                الأنظمة البرمجية (ERP / POS / صيدليات)
              </Link>
            </li>
            <li>
              <Link
                href="/FiveStore/products?productType=VIDEO_TEMPLATE"
                className="hover:text-[#FFD400]"
              >
                قوالب المونتاج والفيديو
              </Link>
            </li>
            <li>
              <Link
                href="/FiveStore/products?productType=CUSTOM_SOFTWARE"
                className="hover:text-[#FFD400]"
              >
                البرمجة والخدمات المخصصة
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-white font-black">بوابة العميل</h3>
          <ul className="space-y-2">
            <li>
              <Link
                href="/FiveStore/order/track"
                className="inline-flex items-center gap-1.5 hover:text-[#00FFCC]"
              >
                <Package className="h-3.5 w-3.5" />
                <span>تتبع الطلبات</span>
              </Link>
            </li>
            <li>
              <Link
                href="/FiveStore/my-licenses"
                className="inline-flex items-center gap-1.5 hover:text-[#00FFCC]"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>تراخيصي البرمجية</span>
              </Link>
            </li>
            <li>
              <Link
                href="/FiveStore/my-downloads"
                className="inline-flex items-center gap-1.5 hover:text-[#00FFCC]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>مكتبة التنزيلات</span>
              </Link>
            </li>
            <li>
              <Link href="/FiveStore/cart" className="hover:text-[#00FFCC]">
                سلة المشتريات
              </Link>
            </li>
            <li>
              <Link href="/FiveStore/policies" className="hover:text-[#FFD400]">
                سياسات الترخيص والاسترجاع
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-white font-black">الأمان والمنصة</h3>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 space-y-2 text-[11px]">
            <p className="inline-flex items-center gap-1.5 text-[#00FFCC] font-bold">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>حماية HttpOnly + Private R2</span>
            </p>
            <p className="text-white/60">
              جلسات الطلبات والتراخيص محمية بملفات تعريف ارتباط آمنة وروابط تنزيل موقّعة.
            </p>
          </div>
          <Link
            href="/"
            className="inline-block text-[11px] text-white/60 hover:text-[#FFD400]"
          >
            العودة إلى منصة خمسة برمجة بالبلدي التعليمية ←
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-[11px] text-white/50">
        © {new Date().getFullYear()} FiveStore — Khamsa Programming. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
