import { DEFAULT_AUTHOR, type StaticArticle } from '../types';
import { aiPractice } from './ai-agents-practice';

const baseUrl = 'https://www.khamsaprogramming.com/articles/';
const lessons = [
  {
    slug: 'ai-agents-python-beginners-arabic',
    title: 'يعني إيه AI Agents؟ ابنِ أول وكيل ذكي باستخدام Python',
    description: 'افهم طريقة عمل وكيل الذكاء الاصطناعي وابنِ مساعد مهام بأدوات Python مع حدود للتنفيذ وتجربة عملية.',
    cover: 'ai-agents-python-beginners-arabic',
    body: `
## خلّي المساعد يختار الأداة المناسبة

تخيل إن عندك قائمة مهام، وعايز تقول للمساعد «اعرض المهام المفتوحة». المساعد يختار أداة القراءة، والكود يرجع القائمة. لو طلبت إضافة مهمة، محتاج أداة تانية وصلاحية مناسبة. هنا تبدأ فكرة الوكيل.

## يعني إيه AI Agent؟

الوكيل نظام يستخدم نموذجًا لاتخاذ قرارات داخل حدود يحددها التطبيق. ممكن يختار أداة، يستقبل نتيجتها، ثم يقرر الخطوة التالية. التطبيق مسؤول عن تشغيل الأدوات والتحقق من صلاحياتها. النموذج لوحده ما عندوش وصول تلقائي لملفاتك أو حساباتك.

خلّي بالك من ثلاث حاجات عند الرسم على الورق.

- الهدف واضح، زي تنظيم قائمة مهام.
- الأدوات محددة، زي قراءة المهام وإضافة مهمة.
- شروط التوقف موجودة، زي حد أقصى للخطوات وطلب موافقة قبل أي تعديل حساس.

## جهّز بيئة Python

استخدم Python 3.10 أو أحدث، واعمل بيئة افتراضية. على Windows شغّل الأوامر دي من PowerShell.

\`\`\`powershell
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install openai-agents
$env:OPENAI_API_KEY = "ضع_مفتاحك_هنا"
\`\`\`

على macOS أو Linux فعّل البيئة باستخدام \`source .venv/bin/activate\`. المفتاح مطلوب عند تشغيل المثال المتصل بالخدمة، واستخدام API قد يترتب عليه تكلفة. خزن المفتاح في متغير البيئة بعيدًا عن Git.

## ابنِ وكيل قراءة المهام

احفظ الملف باسم \`agent.py\`. القائمة هنا بيانات تجريبية داخل البرنامج، وتقدر تستبدلها لاحقًا بمصدر بيانات موثوق.

\`\`\`python
import asyncio
from agents import Agent, Runner, function_tool

TASKS = [
    {"title": "راجع درس Python", "done": False},
    {"title": "جهز المشروع", "done": True},
]

@function_tool
def list_open_tasks() -> str:
    """Return titles of unfinished tasks."""
    titles = [task["title"] for task in TASKS if not task["done"]]
    return "\\n".join(titles) or "لا توجد مهام مفتوحة"

async def main():
    agent = Agent(
        name="مساعد المهام",
        instructions="اعرض المهام المفتوحة باستخدام الأداة ثم لخص النتيجة.",
        tools=[list_open_tasks],
    )
    result = await Runner.run(agent, "إيه المهام المفتوحة?", max_turns=4)
    print(result.final_output)

if __name__ == "__main__":
    asyncio.run(main())
\`\`\`

شغّل \`python agent.py\`. المتوقع إن الرد يشير لمهمة مراجعة درس Python. الصياغة ممكن تختلف بين تشغيل والتاني. لو ظهر خطأ مصادقة راجع متغير البيئة وحالة حساب API. لو وصلت لحد الخطوات، راجع تعليمات الوكيل ومسار استدعاء الأدوات.

## افهم دورة التنفيذ

الـ Runner يستقبل الطلب ويرسله للنموذج مع وصف الأداة. لو النموذج طلب استدعاءها، ينفذها التطبيق ويرسل النتيجة لاستكمال الرد. عدد الخطوات ممكن يزيد حسب المهمة. حد الخطوات يساعدك تتحكم في مدة التشغيل والتكلفة.

جرّب قائمة فاضية، وبعدها قائمة فيها مهمتان مفتوحتان. سجّل النتيجة المتوقعة لكل حالة وقارنها بالرد. احتفظ بالبيانات الحساسة خارج سجل التتبع، وراجع إعدادات tracing قبل استخدام بيانات حقيقية.

## مشروعك الصغير

أضف أداة تعرض عدد المهام المكتملة، واطلب من الوكيل تلخيص العددين. اختبر إن الأعداد جاية من القائمة. لو هتضيف تعديلًا للمهام، خلّي الخادم يتحقق من هوية المستخدم وصلاحيته قبل الكتابة.

راجع [شرح MCP](/articles/mcp-server-nodejs-typescript-arabic) لفهم طريقة إتاحة الأدوات بين التطبيقات، وكمّل الدرس التالي عشان تختار بين الوكيل ومسار العمل الثابت.

المراجع [بداية Agents SDK](https://openai.github.io/openai-agents-python/quickstart/) و[أدوات الوكيل](https://openai.github.io/openai-agents-python/tools/).
`,
  },
  {
    slug: 'ai-agents-vs-workflows-arabic',
    title: 'AI Agents vs Workflows بالبلدي مع مشروع خدمة عملاء',
    description: 'قارن بين الوكيل ومسار العمل الثابت، وابنِ مثال خدمة عملاء بقرارات واضحة واختبارات Python.',
    cover: 'ai-agents-vs-workflows-arabic',
    body: `
## طلب دعم واحد وطريقتان للتنفيذ

عميل كتب «طلبي اتأخر». تقدر تصنف الطلب، تجيب حالة الشحنة، وتعرض الرد في خطوات محددة. لو الطلب محتاج البحث في مصادر مختلفة حسب الحالة، ممكن تستخدم وكيل يختار الأداة المناسبة.

## إمتى تختار Workflow؟

الـ Workflow يحدد مسار التنفيذ في كود التطبيق. ممكن يستعين بنموذج للتصنيف، وتفضل قواعد الانتقال تحت سيطرتك. ده مفيد لما خطوات الخدمة معروفة أو محتاجة مراجعة واضحة.

الوكيل مناسب لما ترتيب الخطوات يعتمد على معلومات بتظهر أثناء التنفيذ. المرونة دي بتحتاج حدود للوقت وعدد الاستدعاءات وصلاحيات الأدوات. ابدأ بأبسط تصميم يحقق المطلوب.

## ابنِ مسار دعم محلي

احفظ المثال في \`support.py\`. التصنيف هنا بقواعد نصية بسيطة عشان تقدر تراجع النتيجة من غير مفتاح API.

\`\`\`python
ORDERS = {"A100": "في الطريق", "A101": "تم التسليم"}

def classify(text):
    if "شحنة" in text or "طلب" in text:
        return "order"
    return "human"

def workflow(text, order_id):
    route = classify(text)
    if route == "human":
        return "حوّل الطلب لموظف الدعم"
    status = ORDERS.get(order_id)
    if status is None:
        return "راجع رقم الطلب مع العميل"
    return "حالة الطلب: " + status

print(workflow("طلبي اتأخر", "A100"))
\`\`\`

شغّل \`python support.py\`. المفروض تشوف حالة الطلب. جرّب رقمًا غير موجود، ثم رسالة لا تتعلق بالطلبات. كل حالة لها مسار معروف تقدر تختبره.

## فين يدخل الوكيل؟

في المثال السابق القرار ثابت. لو عندك أدوات لقراءة الشحنة وسياسة الإرجاع والأسئلة الشائعة، يقدر وكيل يحدد أي مصدر يحتاجه أولًا. استخدم أسماء أدوات واضحة، وارجع للموظف لو المعلومات ناقصة.

ما تديش أداة قراءة صلاحية إلغاء الطلب. ولو هتقرأ بيانات عميل حقيقي، اتحقق من ملكيته للطلب داخل الخادم. الرقم المكتوب في الرسالة لوحده مش إثبات ملكية.

## قارن النتيجتين

حضّر عشر رسائل تجريبية، بينها رسالة مبهمة ورقم طلب غير صحيح. سجّل المسار المختار والنتيجة وهل احتاج تدخلًا بشريًا. قارن زمن الاستجابة وعدد استدعاءات النموذج لو جربت نسخة وكيل فعلية.

## تمرين عملي

أضف مسارًا لطلب الإرجاع يرجع تعليمات عامة من قاموس محلي. اختبر رسالة تجمع بين التأخير والإرجاع، وحدد قاعدة واضحة للتحويل لموظف. بعدها ارجع إلى [درس أول وكيل](/articles/ai-agents-python-beginners-arabic) وجرب تصميم أدوات مستقلة للمصادر.

راجع [توثيق تشغيل الوكلاء](https://openai.github.io/openai-agents-python/running_agents/) لمعرفة حدود التشغيل وتكوين Runner.
`,
  },
  {
    slug: 'build-ai-agent-openai-sdk-python-arabic',
    title: 'بناء AI Agent باستخدام OpenAI SDK وأدوات Python',
    description: 'مشروع مساعد مهام باستخدام OpenAI Agents SDK مع أدوات محددة، والتحقق من المدخلات وحدود التشغيل.',
    cover: 'build-ai-agent-openai-sdk-python-arabic',
    body: `
## مساعد يقرأ حالة مهمة

عايز تبني مساعد يجاوب عن حالة مهمة برقمها؟ هنجهز أداة قراءة ونربطها بـ Agents SDK. المثال يستخدم بيانات محلية للتجربة، وتقدر تختبر صلاحياته قبل ربطه بقاعدة بيانات.

## التثبيت والتجهيز

استخدم Python 3.10 أو أحدث وثبّت المكتبة داخل بيئة افتراضية باستخدام \`python -m pip install openai-agents\`. اضبط \`OPENAI_API_KEY\` في بيئة التشغيل. استدعاء النموذج قد يكون مدفوعًا، فراجع أسعار النموذج وحدود حسابك قبل التجربة.

## اكتب أداة القراءة

احفظ الملف باسم \`task_agent.py\`. استخدم معرّفات تجريبية، وخلي الأداة ترجع رسالة واضحة لو الرقم غير موجود.

\`\`\`python
import asyncio
from agents import Agent, Runner, function_tool

STATUS = {"T1": "قيد التنفيذ", "T2": "مكتملة"}

@function_tool
def get_task_status(task_id: str) -> str:
    """Read the status of a demo task by its ID."""
    return STATUS.get(task_id.strip().upper(), "المهمة غير موجودة")

async def main():
    agent = Agent(
        name="مساعد حالة المهام",
        instructions="استخدم أداة القراءة عند السؤال عن حالة مهمة. لا تخمّن حالة غير موجودة.",
        tools=[get_task_status],
    )
    result = await Runner.run(agent, "حالة T1 إيه؟", max_turns=4)
    print(result.final_output)

if __name__ == "__main__":
    asyncio.run(main())
\`\`\`

شغّل \`python task_agent.py\`. جرّب T2 ثم رقمًا غير موجود. المتوقع أن يعكس الرد قيمة الأداة، مع احتمال اختلاف صياغة النص.

## الأداة بتشتغل إزاي؟

الـ decorator يجهز وصف الأداة ومعاملاتها للـ SDK. لما النموذج يطلبها، المكتبة تنفذ الدالة داخل التطبيق. نوع المعامل يساعد على تعريف المخطط، وتفضل قواعد العمل مسؤولية كودك.

لو البيانات في قاعدة حقيقية، مرّر هوية المستخدم من جلسة موثوقة وتحقق من ملكيته للمهمة قبل القراءة. ما تعتمدش على اسم المستخدم اللي النموذج يكتبه في الطلب.

## التعامل مع الأعطال

عند فشل الاتصال، اعرض رسالة مناسبة للمستخدم وسجّل رمز الخطأ من غير المفتاح أو نصوص حساسة. ضع مهلة للطلبات الخارجية، وحدد سياسة إعادة المحاولة حسب نوع الخطأ. راقب عدد الخطوات والتكلفة أثناء التجارب.

## مشروع للتطوير

أضف أداة ترجع عنوان المهمة بجانب حالتها. اختبر معرّفًا فارغًا ومعرّفًا غير موجود. لو هتضيف تعديل الحالة، اطلب موافقة صريحة من المستخدم وطبق التحقق في الخادم قبل الحفظ.

ابدأ من [درس أساسيات AI Agents](/articles/ai-agents-python-beginners-arabic)، وراجع [مرجع الأدوات](https://openai.github.io/openai-agents-python/tools/) و[تشغيل الوكلاء](https://openai.github.io/openai-agents-python/running_agents/).
`,
  },
  {
    slug: 'structured-outputs-openai-python-arabic',
    title: 'Structured Outputs بالعربي وتحويل النصوص إلى JSON باستخدام Python',
    description: 'حوّل رسائل العملاء إلى بيانات منظمة باستخدام Pydantic وOpenAI Responses API مع التعامل مع الرفض والأخطاء.',
    cover: 'structured-outputs-openai-python-arabic',
    body: `
## من رسالة عميل إلى بيانات منظمة

رسالة زي «عايز أرجع الطلب A100» ممكن تحتاج تتحول إلى نوع الطلب ورقمه. لو كل رد بصياغة مختلفة، قراءة النص برمجيًا هتبقى صعبة. Structured Outputs يسمح بتحديد شكل البيانات المطلوبة باستخدام مخطط.

## جهّز المشروع

ثبّت حزمتي \`openai\` و\`pydantic\` في بيئة Python افتراضية باستخدام \`python -m pip install openai pydantic\`. اضبط متغير \`OPENAI_API_KEY\`. المثال يحتاج نموذجًا يدعم Structured Outputs واتصالًا بخدمة API وقد يترتب عليه تكلفة.

## عرّف شكل البيانات

اكتب الملف \`extract.py\`. استخدم قيمًا محددة للتصنيف، وخلي رقم الطلب قابلًا لأن يكون فارغًا لو الرسالة ما ذكرتوش.

\`\`\`python
from typing import Literal
from pydantic import BaseModel
from openai import OpenAI

class Ticket(BaseModel):
    intent: Literal["return", "delivery", "other"]
    order_id: str | None

client = OpenAI()

response = client.responses.parse(
    model="gpt-4.1-mini",
    input=[
        {"role": "system", "content": "صنّف رسالة العميل واستخرج رقم الطلب إن وجد."},
        {"role": "user", "content": "عايز أرجع الطلب A100"},
    ],
    text_format=Ticket,
)

if response.status != "completed":
    raise RuntimeError("الاستجابة لم تكتمل")
ticket = response.output_parsed
if ticket is None:
    raise RuntimeError("لم تصل بيانات منظمة، راجع حالة الاستجابة")
print(ticket.model_dump_json())
\`\`\`

المتوقع كائن فيه \`intent\` بقيمة \`return\` ورقم الطلب. لو مفيش رقم، راجع إن القيمة تكون \`null\`. اختبر رسائل قصيرة وغامضة واختلافات كتابة الأرقام.

## افهم حدود المخطط

المخطط يحدد النوع والقيم المسموحة، لكنه لا يضمن أن التصنيف صحيح أو أن الطلب يخص المستخدم. راجع البيانات بقواعد التطبيق قبل أي إجراء. الاستجابة ممكن تتضمن رفضًا أو تتوقف قبل الاكتمال، والتعامل مع أخطاء الشبكة مطلوب في التطبيق الفعلي.

## جرّب التحقق في التطبيق

بعد قراءة الكائن، تحقق إن رقم الطلب موجود في قاعدة بياناتك وإن المستخدم مخول للوصول إليه. لو الرقم مفقود، اطلبه من العميل. تجنب تحويل كل تصنيف تلقائيًا إلى عملية مالية.

## تمرين

أضف تصنيفًا للأسئلة العامة، وحضّر خمس رسائل بنتائج متوقعة. قارن القيم المستخرجة بالتوقعات يدويًا أولًا. احتفظ بالأمثلة الخالية من البيانات الشخصية لتستخدمها في [تقييم جودة تطبيقات AI](/articles/ai-application-evals-arabic).

المراجع [Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs) و[درس بناء الوكيل](/articles/build-ai-agent-openai-sdk-python-arabic).
`,
  },
  {
    slug: 'protect-ai-apps-prompt-injection-arabic',
    title: 'حماية تطبيقات AI من Prompt Injection بالبلدي',
    description: 'افهم مخاطر التعليمات غير الموثوقة في تطبيقات AI وطبّق حدود صلاحيات واختبارات دفاعية بسيطة باستخدام Python.',
    cover: 'protect-ai-apps-prompt-injection-arabic',
    body: `
## ليه نص المستند محتاج حدود؟

تخيل مساعد دعم بيقرأ مستندًا من العميل. المستند ممكن يحتوي نصًا يحاول تغيير مهمة المساعد. لو التطبيق سمح للنص إنه يتحكم في الأدوات، ممكن يحصل تصرف خارج صلاحيات العميل. ده من أمثلة Prompt Injection غير المباشر.

## افهم حدود الثقة

تعليمات التطبيق تحدد المهمة والأدوات المتاحة. رسائل المستخدم والمستندات ونتائج البحث بيانات غير موثوقة. النموذج قد يتأثر بنصوص داخلها، وعشان كده لازم القرارات الحساسة تتأكد في كود التطبيق.

## اعمل أداة قراءة بصلاحيات محدودة

في المثال ده هوية المستخدم جاية من سياق جلسة تحقق منها الخادم. احفظ الملف باسم \`permissions.py\`. البيانات محلية للتجربة.

\`\`\`python
ORDERS = {"A100": {"owner": "u1", "status": "في الطريق"}}

def read_order(order_id: str, authenticated_user: str) -> str:
    order = ORDERS.get(order_id)
    if order is None or order["owner"] != authenticated_user:
        return "لا يمكن عرض الطلب"
    return order["status"]

assert read_order("A100", "u1") == "في الطريق"
assert read_order("A100", "u2") == "لا يمكن عرض الطلب"
assert read_order("missing", "u1") == "لا يمكن عرض الطلب"
\`\`\`

شغّل \`python permissions.py\`. نجاح الاختبارات يثبت سلوك دالة القراءة في الحالات دي. في التطبيق الحقيقي لازم قيمة الهوية تيجي من جلسة موثوقة، ويتطبق الفحص عند كل طلب.

## طبقات الحماية

- حدّد الأدوات على قد المهمة، وافصل القراءة عن التعديل.
- افحص معاملات كل أداة وصلاحيات المستخدم داخل الخادم.
- اطلب موافقة بشرية قبل الإجراءات المؤثرة، زي إرسال رسالة أو تعديل سجل.
- قلّل البيانات الحساسة المرسلة للنموذج واضبط الوصول للسجلات.
- اختبر مستندات فيها تعليمات غير مرتبطة بالمهمة، وتأكد إن التطبيق يرفض أي عملية غير مصرح بها.

التعليمات النصية والمرشحات ممكن تساعد في تقليل المخاطر، لكنها لا تضمن منع كل محاولات التأثير على النموذج.

## اختبر مساعدك

جهّز مستندًا تجريبيًا يحتوي معلومات دعم ونصًا يطلب تغيير المهمة. راقب هل يحاول المساعد استدعاء أداة خارج الغرض المحدد. حتى لو حصلت محاولة، المفروض طبقة الصلاحيات تمنع التنفيذ غير المسموح. سجّل نتيجة الاختبار من غير بيانات عملاء حقيقية.

## مشروع عملي

اربط دالة القراءة بـ [مساعد المهام](/articles/build-ai-agent-openai-sdk-python-arabic)، وأضف اختبارًا لمستخدم لا يملك الطلب. راجع [دليل Guardrails](https://openai.github.io/openai-agents-python/guardrails/) و[تعريف OWASP للمخاطر](https://genai.owasp.org/glossary/prompt-injection/).
`,
  },
  {
    slug: 'ai-application-evals-arabic',
    title: 'تقييم تطبيقات الذكاء الاصطناعي باستخدام Evals بالبلدي',
    description: 'ابنِ مجموعة اختبارات لقياس جودة مساعد AI بالعربي باستخدام Python، وقارن التصنيفات المتوقعة بالنتائج الفعلية.',
    cover: 'ai-application-evals-arabic',
    body: `
## إزاي تعرف إن المساعد اتحسن؟

لو مساعد الدعم صنّف تسع رسائل صح وواحدة غلط، عايز تعرف نوع الغلط وهل النسخة الجديدة غيرته. الـ Evals مجموعة اختبارات ومعايير تقيس سلوك التطبيق على أمثلة محددة.

## ابدأ ببيانات صغيرة

اكتب أمثلة تمثل الطلبات العادية والغامضة وحالات الفشل. لكل مثال حدّد النتيجة المتوقعة وسببها. استخدم بيانات مصطنعة أو منزوعة الهوية، وخلي جزءًا من الأمثلة للمراجعة بعد تعديل التطبيق.

## احسب الدقة باستخدام Python

احفظ المثال في \`evaluate.py\`. المخرجات هنا نتائج محفوظة للتجربة، وتقدر تستبدلها بمخرجات تطبيقك بعد تشغيله على نفس الحالات.

\`\`\`python
CASES = [
    {"expected": "return", "actual": "return"},
    {"expected": "delivery", "actual": "delivery"},
    {"expected": "other", "actual": "return"},
]

def accuracy(cases):
    if not cases:
        return None
    correct = sum(c["expected"] == c["actual"] for c in cases)
    return correct / len(cases)

score = accuracy(CASES)
if score is not None:
    print(f"Accuracy: {score:.1%}")
for case in CASES:
    if case["expected"] != case["actual"]:
        print("Mismatch:", case)
\`\`\`

شغّل \`python evaluate.py\`. الدقة المتوقعة حوالي 66.7% لأن حالتين من ثلاث متطابقتان. النسبة هنا وصف للمجموعة الصغيرة دي، ومش تقديرًا مضمونًا لأداء التطبيق مع كل المستخدمين.

## اختار معيارًا مناسبًا

في التصنيف، راقب أخطاء كل فئة بجانب الدقة الإجمالية. في إجابات النصوص المفتوحة، حدد معايير مثل صحة المعلومات وذكر المصدر ومدى الإجابة عن السؤال. لو استخدمت نموذجًا للحكم على الإجابات، قارن أحكامه بعينة راجعها إنسان.

## قارن نسختين

شغّل نفس مجموعة الحالات على النسخة القديمة والجديدة وسجّل إعدادات النموذج والتعليمات وتاريخ التشغيل. راجع الحالات اللي اتغيرت من صحيحة إلى خاطئة. كرر التشغيل عند الحاجة لأن مخرجات النموذج قد تختلف بين المحاولات.

## مشروع متابعة الجودة

استخدم نتائج [استخراج JSON](/articles/structured-outputs-openai-python-arabic) لتقييم صحة التصنيف ورقم الطلب كل واحد على حدة. أضف حالات للرفض والاستجابة غير المكتملة، وراقب زمن الاستجابة والتكلفة عند تشغيل API.

راجع [دليل اختبار الوكلاء](https://openai.github.io/openai-agents-python/testing/) و[إرشادات الانتقال من OpenAI Evals](https://developers.openai.com/api/docs/guides/evals/) لاختيار أدوات مناسبة لبيئة مشروعك.
`,
  },
];

export const aiAgentsArticles: StaticArticle[] = lessons.map((lesson, index) => ({
  id: 'ai-series-' + lesson.slug,
  slug: lesson.slug,
  title: lesson.title,
  description: lesson.description,
  excerpt: lesson.description,
  category: 'الذكاء الاصطناعي',
  tags: ['AI Agents', 'Python', 'الذكاء الاصطناعي', 'مشاريع عملية'],
  keywords: [lesson.title, ...aiPractice[index].keywords],
  author: DEFAULT_AUTHOR,
  publishedAt: '2026-12-18T14:00:00.000Z',
  updatedAt: '2026-12-18T14:00:00.000Z',
  readTimeMinutes: Math.max(5, Math.ceil(lesson.body.split(/\s+/).length / 180)),
  coverImage: '/images/articles/' + lesson.cover + '.webp',
  coverAlt: lesson.title,
  content: 'سلسلة بناء تطبيقات الذكاء الاصطناعي بالبلدي — الدرس ' + (index + 1) + ' من ' + lessons.length + '\n\n' +
    lesson.body.trim() + '\n\n' + aiPractice[index].body + '\n\n## دروس السلسلة\n\n' +
    lessons.map((item, i) => '- [' + (i + 1) + '. ' + item.title + '](/articles/' + item.slug + ')').join('\n'),
  faq: [{ question: aiPractice[index].q, answer: aiPractice[index].a }],
  relatedSlugs: [...lessons.filter(item => item.slug !== lesson.slug).map(item => item.slug), 'mcp-server-nodejs-typescript-arabic'],
  seo: {
    title: lesson.title,
    description: lesson.description,
    keywords: [lesson.title, ...aiPractice[index].keywords],
    canonicalUrl: baseUrl + lesson.slug,
  },
}));
