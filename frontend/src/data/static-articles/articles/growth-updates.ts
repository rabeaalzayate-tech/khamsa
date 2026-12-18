import type { StaticArticle } from '../types';

const updates: Record<string, { title: string; description: string; body: string }> = {
  "nextjs-app-router-engineering-guide-production-performance": {
    title: "Next.js App Router بالعربي: المسارات وجلب البيانات والكاش",
    description: "شرح عملي لـ Next.js App Router من تنظيم المسارات إلى Server Components وجلب البيانات والتحكم في الكاش، مع مثال قابل للتجربة.",
    body: `## تجربة عملية: تتبع جلب البيانات في App Router

ابدأ بصفحة تعرض وقت جلب البيانات. في مشروع Next.js يستخدم App Router، أنشئ ملف app/products/page.tsx. المثال يعرض وقت إنشاء الاستجابة من مصدر تجريبي، ويطلب البيانات باستخدام no-store. جرّبه في بيئة تطوير ثم اختبر سلوك البناء والإنتاج حسب إعدادات مشروعك.

\`\`\`typescript
type Product = { id: number; title: string };

export default async function ProductsPage() {
  const response = await fetch("https://dummyjson.com/products?limit=5", {
    cache: "no-store"
  });
  if (!response.ok) throw new Error("Failed to load products");
  const data: { products: Product[] } = await response.json();
  return <ul>{data.products.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}
\`\`\`

جرّب تغيير خيار الجلب إلى next: { revalidate: 60 } عندما تسمح طبيعة البيانات بإعادة التحقق بعد مدة. قارن الطلبات باستخدام سجلات الخادم، وراجع إعداد Cache Components في إصدارك لأن سلوك التخزين يختلف حسب الإعدادات. تجنب تخزين بيانات مستخدم خاصة في كاش مشترك.

لو ظهرت شاشة خطأ، أضف error.tsx في المقطع المناسب كمكون عميل لعرض واجهة استعادة. افحص حالة HTTP قبل قراءة JSON، وتحقق من شكل البيانات في التطبيقات الفعلية.

راجع [توثيق جلب البيانات في Next.js](https://nextjs.org/docs/app/getting-started/fetching-data) و[دليل التخزين المؤقت](https://nextjs.org/docs/app/guides/caching). ولتجربة عرض أدوات تطبيقك لمساعد، اقرأ [شرح MCP Server](/articles/mcp-server-nodejs-typescript-arabic).`,
  },
  "what-is-a-terminal": {
    title: "ما هو Terminal؟ أوامر الطرفية للمبرمج المبتدئ",
    description: "تعلم استخدام Terminal خطوة بخطوة، مع أوامر عرض الملفات والتنقل وإنشاء مشروع وفهم الفرق بين الطرفية وShell.",
    body: `## تمرين أول: تنقل داخل مجلد مشروع

افتح الطرفية في مجلد تعرفه. نفّذ pwd لمعرفة المسار الحالي في Bash أو PowerShell، ثم اعرض الملفات. في PowerShell يمكن استخدام Get-ChildItem، وفي Bash استخدم ls.

\`\`\`powershell
pwd
Get-ChildItem
mkdir terminal-practice
cd terminal-practice
pwd
\`\`\`

لو المجلد موجود بالفعل اختار اسمًا جديدًا قبل التنفيذ. جرّب الرجوع إلى المجلد الأب باستخدام cd .. ثم ادخل مجددًا. راقب تغير المسار في كل خطوة. وضع اسم المجلد بين علامتي اقتباس يساعد لما يحتوي مسافات.

\`\`\`bash
pwd
ls
mkdir terminal-practice
cd terminal-practice
pwd
\`\`\`

## فهم رسالة الخطأ

لو ظهر إن المسار غير موجود، اعرض الملفات أولًا وتأكد من كتابة الاسم. المسار النسبي يبدأ من مجلدك الحالي، والمسار المطلق يحدد المكان من جذر نظام الملفات. اختلاف نظام التشغيل يغير شكل المسارات وبعض الأوامر.

جرّب تشغيل node --version للتحقق من توفر Node.js. لو الأمر غير معروف، راجع تثبيت Node وإعداد PATH ثم افتح طرفية جديدة. بعد نجاحه، استخدم npm --version للتحقق من مدير الحزم.

## اختبار نفسك

افتح مجلدًا جديدًا واعرض مساره، ثم أنشئ مجلدًا فرعيًا وادخله. اكتب في ملاحظاتك المسار قبل الانتقال وبعده. تجنب أوامر الحذف أثناء التدريب حتى تتأكد من المسار والملفات التي ستتعامل معها.

راجع [شرح أدوات الطرفية المتقدم](/articles/tooling-docs-02-terminal-cli-essentials) للانتقال إلى أوامر إدارة الحزم وتشغيل المشاريع.`,
  },
  "what-is-an-api": {
    title: "ما هو API في البرمجة؟ شرح بالعربي مع مثال JSON",
    description: "افهم معنى API وكيف تتواصل التطبيقات عبر HTTP وJSON. جرّب طلب GET واقرأ الاستجابة وتعرّف على رموز الأخطاء بمثال عملي.",
    body: `## جرّب طلب API واقرأ النتيجة

افتح الطرفية وأرسل طلب قراءة إلى خدمة تجريبية عامة. الأمر التالي يستخدم curl، وقد تحتاج كتابة curl.exe صراحة في بعض بيئات Windows.

\`\`\`bash
curl -i https://jsonplaceholder.typicode.com/todos/1
\`\`\`

لاحظ سطر حالة HTTP ورأس Content-Type ثم جسم JSON. الحالة 200 تعني نجاح الطلب. جرّب معرفًا غير موجود مثل 999999 وراجع الحالة قبل محاولة قراءة الحقول. استجابة الخدمة التجريبية قد تتغير، لذلك افحصها وقت التنفيذ.

## استدعاء API من JavaScript

تقدر تستخدم fetch في المتصفح أو إصدار حديث من Node.js. تحقق من response.ok لأن fetch قد يرجع استجابة HTTP بخطأ من غير ما يرمي استثناء تلقائيًا.

\`\`\`javascript
async function getTodo(id) {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/" + id
  );
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}
getTodo(1).then(console.log).catch(console.error);
\`\`\`

في تطبيق واجهة، اعرض حالة تحميل ورسالة مفهومة عند الفشل. خطأ الشبكة ممكن يحصل قبل وصول أي استجابة، وده سبب وجود catch. لا تضع مفاتيح خدمات خاصة في كود المتصفح.

## تمرين

غيّر المعرف وسجّل حالة HTTP والحقول الموجودة. بعدها ارسم خطوات انتقال الطلب من التطبيق للخادم وعودة البيانات. جرّب فصل الاتصال أثناء الطلب لتلاحظ الفرق بين فشل الشبكة واستجابة الخطأ.

لشرح أعمق، تابع [بناء REST API باستخدام Node.js](/articles/build-rest-api-express-nodejs) و[شرح MCP Server](/articles/mcp-server-nodejs-typescript-arabic).`,
  },
  "information-systems-guide": {
    title: "تخصص نظم المعلومات IS: المواد والوظائف والفرق عن CS",
    description: "ما معنى تخصص IS؟ دليل عملي لمواد نظم المعلومات ومجالات العمل والفرق عن علوم الحاسب وهندسة البرمجيات، وكيف تبدأ التعلم.",
    body: `## مثال عملي يساعدك تفهم تخصص IS

تخيل شركة عندها مخزن ومبيعات. الموظفون محتاجين يعرفوا المنتجات المتاحة قبل قبول الطلبات. محلل نظم المعلومات يسأل عن دورة الطلب، ويحدد البيانات المطلوبة، ويرسم تدفق العمل بين المبيعات والمخزن.

اكتب جدولًا بسيطًا فيه رقم الطلب والمنتج والكمية وحالة الشحن. حدد من يقدر يعدل كل حقل، وإيه اللي يحصل لو الكمية المطلوبة أكبر من المخزون. بعدها ارسم تقريرًا يوضح الطلبات المتأخرة. التمرين يجمع فهم احتياجات المؤسسة وتنظيم البيانات وتصميم النظام.

## هل خريج نظم المعلومات يشتغل مبرمج؟

ممكن، حسب مهاراته وتدريبه ومتطلبات الوظيفة. راجع خطة الجامعة لأن توزيع البرمجة والإدارة وقواعد البيانات يختلف بين البرامج. لو هدفك تطوير البرمجيات، اتعلم لغة واحدة وطبّق مشروعًا يستخدم قاعدة بيانات واختبارات وGit.

قارن إعلانات وظائف محلل نظم ومطور تطبيقات ومحلل بيانات في سوقك. اكتب المهارات المتكررة، واختر مشروعًا يثبت قدرتك على استخدامها. مشروع متابعة الطلبات مع مخطط قاعدة بيانات وتقرير تشغيل بداية مناسبة.

## أسئلة تختار بها المسار

هل تحب فهم عمليات المؤسسات والتواصل مع المستخدمين؟ جرّب تحليل نظام صغير. هل تستمتع بالخوارزميات وبناء البرمجيات؟ جرّب حل مسائل وبناء تطبيق. الجمع بين الاهتمامين ممكن، والاختيار يعتمد على المنهج المتاح والممارسة.

ابدأ [بفهم API](/articles/what-is-an-api) لربط تطبيقك بخدمات أخرى، ثم ارجع لخطة دراستك وحدد المواد التي تحتاج تقوية فيها.`,
  },
};

export function applyArticleUpdates(article: StaticArticle): StaticArticle {
  const update = updates[article.slug];
  if (!update) return article;
  return {
    ...article,
    updatedAt: '2026-12-18T12:00:00.000Z',
    content: article.content + '\n\n' + update.body,
    seo: { ...article.seo, title: update.title, description: update.description,
      ogTitle: update.title, ogDescription: update.description },
  };
}
