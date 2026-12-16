# نقطة البداية

~~~sh
npm install
npm run dev
~~~

اختبارات المنطق

~~~sh
node --test core.test.mjs
~~~

أكمل دالة solve في core.mjs حتى تنجح الاختبارات. الواجهة جاهزة لاستدعائها.

في Next.js اضبط رابط الموقع الحقيقي قبل النشر. افتح /products/desk و/products/missing.

افتح العنوان الذي يظهر في الطرفية.

## خطوات المشروع

شغّل npm run dev وافتح /products/desk ثم /products/missing. راجع metadata و/sitemap.xml. اضبط SITE_URL على نطاقك عند النشر وحدث قائمة المنتجات مع الخريطة.

## معايير المراجعة

- افتح صفحة /products/desk وراجع metadata.
- جرّب معرفًا غير موجود وتحقق من صفحة 404.
- أضف sitemap للمنتجات المنشورة.
