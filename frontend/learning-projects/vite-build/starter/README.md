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

افتح العنوان الذي يظهر في الطرفية.

## خطوات المشروع

شغّل npm run dev ثم npm run build وnpm run preview. لتجربة مسار فرعي اضبط BASE_PATH في بيئة التشغيل، مثل /catalog/، وراجع الروابط الناتجة.

## معايير المراجعة

- شغّل npm run dev ثم npm run build.
- عاين ملفات dist باستخدام npm run preview.
- اختبر قيمة base عند النشر تحت مسار فرعي.
