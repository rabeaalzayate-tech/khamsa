"""Generate the downloadable frontend lab projects. Run from any directory with Python 3."""
from pathlib import Path
import json, shutil, zipfile

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "learning-projects"
DOWNLOADS = ROOT / "public/downloads"
def dump(value): return json.dumps(value, ensure_ascii=False, indent=2)
def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")

# Fields are name, Arabic label, input type and initial value. Each solution has its own contract.
SPECS = [
 dict(id="web-network", title="تتبع طلب صفحة ويب", kind="static",
      fields=[["path","مسار الطلب المحلي","text","/api/example"]],
      body="""const path = String(input.path || '');
  if (!path.startsWith('/api/')) throw new Error('استخدم مسار API محليًا');
  return { path, method: 'GET', note: 'افتح Network لمراجعة الحالة والتوقيت' };""",
      cases=[({"path":"/api/example"},{"path":"/api/example","method":"GET","note":"افتح Network لمراجعة الحالة والتوقيت"})],
      invalid={"path":"https://example.com"}, special="network",
      tasks=["افتح Network وأرسل الطلب المحلي.","جرّب مسارًا غير موجود واقرأ حالة HTTP.","سجّل وقت الاستجابة وخطوات إعادة التجربة."]),
 dict(id="git-workflow", title="مستودع Git وفروع المراجعة", kind="static",
      fields=[["branch","اسم الفرع","text","feature/catalog"],["message","رسالة التغيير","text","Add catalog heading"]],
      body="""const branch = String(input.branch || '').trim();
  const message = String(input.message || '').trim();
  if (!/^(feature|fix)\\/[a-z0-9-]+$/.test(branch) || !message) throw new Error('راجع اسم الفرع والرسالة');
  return { branch, commit: message, next: 'افتح طلب دمج وراجع التغيير' };""",
      cases=[({"branch":"feature/catalog","message":"Add title"},{"branch":"feature/catalog","commit":"Add title","next":"افتح طلب دمج وراجع التغيير"})],
      invalid={"branch":"main","message":""},
      tasks=["نفذ git init ثم احفظ أول commit.","أنشئ فرعين وعدّل الملف نفسه لحل تعارض تجريبي.","راجع الفرق وافتح طلب دمج في مستودع اختبار."]),
 dict(id="accessible-form", title="نموذج تسجيل قابل للوصول", kind="static",
      fields=[["name","الاسم","text","أحمد"],["email","البريد الإلكتروني","email","user@example.com"]],
      body="""const name = String(input.name || '').trim();
  const email = String(input.email || '').trim();
  if (!name || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) throw new Error('راجع الاسم والبريد');
  return { name, email, status: 'تم التحقق' };""",
      cases=[({"name":"أحمد","email":"a@example.com"},{"name":"أحمد","email":"a@example.com","status":"تم التحقق"})],
      invalid={"name":"","email":"bad"},
      tasks=["اختبر كل حقل باستخدام Tab.","اربط رسالة الخطأ بالحقل المعني.","راجع النموذج بقارئ شاشة وسجّل النتائج."]),
 dict(id="responsive-catalog", title="كتالوج بطاقات متجاوب", kind="static",
      fields=[["max","أقصى سعر","number","150"]],
      body="""const max = Number(input.max);
  if (!Number.isFinite(max) || max < 0) throw new Error('السعر غير صالح');
  return [{name:'دفتر',price:45},{name:'قلم',price:20},{name:'حامل شاشة',price:150}].filter(p => p.price <= max);""",
      cases=[({"max":"45"},[{"name":"دفتر","price":45},{"name":"قلم","price":20}])],
      invalid={"max":"-1"}, special="cards",
      tasks=["اختبر الشبكة عند 320 و768 و1440 بكسل.","أضف اسمًا طويلًا واختبر اتجاه RTL.","جرّب الفلتر مع سعر لا يطابق أي منتج."]),
 dict(id="todo-storage", title="قائمة مهام محفوظة محليًا", kind="static",
      fields=[["tasks","المهام الحالية بصيغة JSON","textarea",'[]'],["action","الإجراء add أو remove","text","add"],["value","نص المهمة أو رقمها","text","مراجعة الدرس"]],
      body="""let tasks;
  try { tasks = JSON.parse(input.tasks || '[]'); } catch { throw new Error('JSON غير صالح'); }
  if (!Array.isArray(tasks) || tasks.some(t => typeof t !== 'string')) throw new Error('قائمة غير صالحة');
  if (input.action === 'add' && String(input.value).trim()) return [...tasks, String(input.value).trim()];
  if (input.action === 'remove' && /^\\d+$/.test(String(input.value)) && Number(input.value) < tasks.length)
    return tasks.filter((_, index) => index !== Number(input.value));
  throw new Error('راجع الإجراء والقيمة');""",
      cases=[({"tasks":'["أول"]',"action":"add","value":"ثان"},["أول","ثان"]),({"tasks":'["أول"]',"action":"remove","value":"0"},[])],
      invalid={"tasks":"bad","action":"add","value":"x"}, special="storage",
      tasks=["أضف مهمتين واحذف الأولى.","أعد تحميل الصفحة وتحقق من حفظ القائمة.","اختبر نصًا فارغًا وبيانات تخزين غير صالحة."]),
 dict(id="github-finder", title="باحث حسابات GitHub", kind="static",
      fields=[["user","اسم حساب GitHub","text","octocat"]],
      body="""const user = String(input.user || '').trim();
  if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/.test(user) || user.includes('--'))
    throw new Error('اسم الحساب غير صالح');
  return { login: user, url: 'https://github.com/' + encodeURIComponent(user) };""",
      cases=[({"user":"octocat"},{"login":"octocat","url":"https://github.com/octocat"})],
      invalid={"user":"../secret"}, special="github",
      tasks=["ابحث عن حساب موجود ثم حساب غير موجود.","ابدأ بحثًا جديدًا أثناء الطلب السابق.","راجع رسالة حدود استخدام GitHub عند الفشل."]),
 dict(id="typed-catalog", title="كتالوج منتجات بأنواع TypeScript", kind="vite-ts",
      fields=[["name","اسم المنتج","text","دفتر"],["price","السعر","number","120"]],
      body="""const name = String(input.name || '').trim();
  const rawPrice = String(input.price || '').trim();
  const price = Number(rawPrice);
  if (!name || !rawPrice || !Number.isFinite(price) || price < 0) throw new Error('منتج غير صالح');
  return { name, price, currency: 'EGP' };""",
      cases=[({"name":"دفتر","price":"120"},{"name":"دفتر","price":120,"currency":"EGP"})],
      invalid={"name":"","price":"-1"},
      tasks=["عرّف نوع المنتج في src/catalog.ts.","اختبر السعر النصي والقيم السالبة.","شغّل فحص TypeScript قبل البناء."]),
 dict(id="vite-build", title="إعداد مشروع Vite وبنائه", kind="vite",
      fields=[["mode","وضع التشغيل","text","production"],["base","المسار الأساسي","text","/catalog/"]],
      body="""const mode = String(input.mode || '');
  const base = String(input.base || '');
  if (!['development','production'].includes(mode) || !/^\\/(?:[a-zA-Z0-9_-]+\\/)*$/.test(base))
    throw new Error('إعداد بناء غير صالح');
  return { mode, base, command: mode === 'production' ? 'npm run build' : 'npm run dev' };""",
      cases=[({"mode":"production","base":"/catalog/"},{"mode":"production","base":"/catalog/","command":"npm run build"})],
      invalid={"mode":"unknown","base":"/"},
      tasks=["شغّل npm run dev ثم npm run build.","عاين ملفات dist باستخدام npm run preview.","اختبر قيمة base عند النشر تحت مسار فرعي."]),
 dict(id="react-service-form", title="نموذج طلب خدمة بـ React", kind="react",
      fields=[["name","اسم العميل","text","أحمد"],["quantity","عدد الخدمات","number","2"]],
      body="""const name = String(input.name || '').trim();
  const quantity = Number(input.quantity);
  if (!name || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99)
    throw new Error('اكتب اسمًا وكمية من 1 إلى 99');
  return { name, quantity, status: 'طلب صالح' };""",
      cases=[({"name":"أحمد","quantity":"2"},{"name":"أحمد","quantity":2,"status":"طلب صالح"})],
      invalid={"name":"أحمد","quantity":"0"},
      tasks=["راجع حالة النموذج عند الإرسال.","اختبر القيم الفارغة والكمية الحدية.","أضف اختبار مكون باستخدام Testing Library."]),
 dict(id="design-tokens", title="نظام تصميم صغير للواجهات", kind="static",
      fields=[["theme","الثيم light أو dark","text","dark"],["spacing","المسافة بالبكسل","number","16"]],
      body="""const theme = String(input.theme || '');
  const spacing = Number(input.spacing);
  if (!['light','dark'].includes(theme) || !Number.isFinite(spacing) || spacing < 4 || spacing > 48)
    throw new Error('راجع الثيم والمسافة');
  return { theme, background: theme === 'dark' ? '#172033' : '#ffffff',
    foreground: theme === 'dark' ? '#ffffff' : '#172033', spacing };""",
      cases=[({"theme":"dark","spacing":"16"},{"theme":"dark","background":"#172033","foreground":"#ffffff","spacing":16})],
      invalid={"theme":"other","spacing":"0"}, special="theme",
      tasks=["طبّق قيم الألوان والمسافات على بطاقة.","راجع التباين والتركيز في الثيمين.","وثّق الحالات في Storybook عند توسيع المشروع."]),
 dict(id="bootstrap-dashboard", title="لوحة تحكم باستخدام Bootstrap", kind="bootstrap", special="dashboard",
      fields=[["sales","المبيعات","number","1200"],["orders","عدد الطلبات","number","12"]],
      body="""const sales = Number(input.sales), orders = Number(input.orders);
  if (!Number.isFinite(sales) || sales < 0 || !Number.isSafeInteger(orders) || orders < 0)
    throw new Error('بيانات اللوحة غير صالحة');
  return { sales, orders, average: orders ? Math.round(sales / orders * 100) / 100 : 0 };""",
      cases=[({"sales":"1200","orders":"12"},{"sales":1200,"orders":12,"average":100})],
      invalid={"sales":"-1","orders":"3"},
      tasks=["اعرض المؤشرات في بطاقات Bootstrap.","اختبر حالة عدم وجود طلبات.","راجع توزيع البطاقات على الموبايل والكمبيوتر."]),
 dict(id="next-catalog", title="كتالوج Next.js قابل للفهرسة", kind="next",
      fields=[["slug","معرف المنتج","text","desk"]],
      body="""const slug = String(input.slug || '').trim();
  const products = { desk: 'مكتب', pen: 'قلم' };
  if (!Object.hasOwn(products, slug)) throw new Error('المنتج غير موجود');
  return { slug, title: products[slug], canonical: '/products/' + slug };""",
      cases=[({"slug":"desk"},{"slug":"desk","title":"مكتب","canonical":"/products/desk"})],
      invalid={"slug":"missing"},
      tasks=["افتح صفحة /products/desk وراجع metadata.","جرّب معرفًا غير موجود وتحقق من صفحة 404.","أضف sitemap للمنتجات المنشورة."]),
 dict(id="offline-notes", title="تطبيق ملاحظات يعمل دون اتصال", kind="pwa",
      fields=[["note","نص الملاحظة","text","مراجعة CSS"]],
      body="""const note = String(input.note || '').trim();
  if (!note || note.length > 200) throw new Error('الملاحظة يجب أن تكون بين 1 و200 حرف');
  return { note, length: note.length };""",
      cases=[({"note":"مراجعة"},{"note":"مراجعة","length":6})],
      invalid={"note":""}, special="offline",
      tasks=["ثبّت التطبيق من متصفح يدعم التثبيت.","أوقف الشبكة وأعد تحميل الصفحة.","جرّب تحديث إصدار الكاش بعد تعديل الواجهة."]),
]

SERVER = r"""
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = process.cwd();
const types = { '.html':'text/html; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.css':'text/css', '.json':'application/json',
  '.webmanifest':'application/manifest+json', '.svg':'image/svg+xml' };
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/api/example') {
      res.writeHead(200, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({message:'استجابة محلية ناجحة'}));
    }
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    if (!file.startsWith(root + sep)) { res.writeHead(403); return res.end(); }
    const data = await readFile(file);
    res.writeHead(200, {'Content-Type': types[extname(file)] || 'application/octet-stream'});
    res.end(data);
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(4173, '127.0.0.1', () => console.log('http://127.0.0.1:4173'));
"""
STYLE = """
* { box-sizing: border-box; }
body { margin: 0; font: 1rem/1.6 system-ui, sans-serif; background: #111827; color: #f9fafb; }
main { max-width: 56rem; margin: auto; padding: clamp(1rem, 4vw, 3rem); }
form, .card { display: grid; gap: .75rem; padding: 1rem; border: 1px solid #64748b; border-radius: 1rem; }
label { display: grid; gap: .25rem; }
input, textarea, button { font: inherit; padding: .6rem; border-radius: .5rem; }
input, textarea { width: 100%; color: #111827; background: white; border: 1px solid #94a3b8; }
button { cursor: pointer; background: #fbbf24; color: #111827; border: 0; font-weight: bold; }
:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; background: #1e293b; padding: 1rem; border-radius: .75rem; }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); gap: 1rem; }
"""
HTML = """<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>مختبر الفرونت إند</title><link rel="stylesheet" href="./style.css"></head>
<body><main><h1 id="title">مختبر الفرونت إند</h1><div id="app"></div></main>
<script type="module" src="./ui.mjs"></script></body></html>
"""
UI = r"""
import spec from './spec.json' with { type: 'json' };
import { solve } from './core.mjs';
export function mount(root = document.querySelector('#app'), solveOverride = solve) {
  const title = document.querySelector('#title');
  if (title) title.textContent = spec.title;
  const form = document.createElement('form');
  const controls = {};
  for (const [name, label, type, value] of spec.fields) {
    const wrapper = document.createElement('label');
    wrapper.append(document.createTextNode(label));
    const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
    if (type !== 'textarea') input.type = type;
    input.name = name; input.value = value; input.required = true; wrapper.append(input);
    form.append(wrapper); controls[name] = input;
  }
  const button = document.createElement('button');
  button.type = 'submit'; button.textContent = 'تنفيذ'; form.append(button);
  const result = document.createElement('div');
  result.id = 'result';
  result.setAttribute('role','status'); result.setAttribute('aria-live','polite');
  if (spec.id === 'accessible-form') {
    for (const input of Object.values(controls)) input.setAttribute('aria-describedby', 'result');
  }
  root.append(form, result);
  if (spec.special === 'storage') {
    try { const saved = localStorage.getItem('frontend-lab-tasks');
      if (saved) controls.tasks.value = JSON.stringify(JSON.parse(saved));
    } catch { controls.tasks.value = '[]'; }
  }
  if (spec.special === 'storage') {
    const list = document.createElement('ul'); root.append(list);
    const render = () => {
      list.replaceChildren();
      let tasks = []; try { tasks = JSON.parse(controls.tasks.value); } catch {}
      if (!Array.isArray(tasks)) return;
      tasks.forEach((task, index) => {
        const item = document.createElement('li'); item.textContent = task + ' ';
        const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'حذف';
        remove.onclick = () => {
          try {
            const updated = solveOverride({tasks: JSON.stringify(tasks), action:'remove', value:String(index)});
            controls.tasks.value = JSON.stringify(updated);
            localStorage.setItem('frontend-lab-tasks', JSON.stringify(updated));
            result.textContent = 'تم حذف المهمة'; render();
          } catch (error) { result.textContent = error.message; }
        };
        item.append(remove); list.append(item);
      });
    };
    controls.tasks.addEventListener('input', render);
    form.addEventListener('lab-updated', render);
    render();
  }
  let controller;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    controller?.abort(); controller = new AbortController();
    const active = controller;
    result.replaceChildren(document.createTextNode('جارٍ التنفيذ...'));
    try {
      const input = Object.fromEntries(new FormData(form));
      let output = solveOverride(input);
      if (spec.special === 'network') {
        const start = performance.now();
        const response = await fetch(output.path, { signal: active.signal });
        output = {...output, status: response.status, milliseconds: Math.round(performance.now() - start)};
      }
      if (spec.special === 'github') {
        const response = await fetch('https://api.github.com/users/' + encodeURIComponent(output.login),
          { signal: active.signal, headers: { Accept: 'application/vnd.github+json' } });
        if (!response.ok) throw new Error('تعذر البحث، HTTP ' + response.status);
        const profile = await response.json();
        output = {...output, name: profile.name, repositories: profile.public_repos};
      }
      if (active.signal.aborted) return;
      if (spec.special === 'storage') {
        controls.tasks.value = JSON.stringify(output);
        try { localStorage.setItem('frontend-lab-tasks', JSON.stringify(output)); } catch {}
        form.dispatchEvent(new Event('lab-updated'));
      }
      if (spec.special === 'offline') {
        let notes = [];
        try { notes = JSON.parse(localStorage.getItem('frontend-lab-notes') || '[]'); } catch {}
        notes.push(output.note); localStorage.setItem('frontend-lab-notes', JSON.stringify(notes));
        output = {notes};
      }
      result.replaceChildren();
      if (spec.special === 'cards') {
        const grid = document.createElement('div'); grid.className = 'cards';
        for (const item of output) {
          const card = document.createElement('div'); card.className = 'card';
          card.textContent = item.name + ' — ' + item.price; grid.append(card);
        }
        result.append(grid);
      } else {
        if (spec.special === 'dashboard') {
          const grid = document.createElement('div'); grid.className = 'row g-3';
          for (const [label, value] of [['المبيعات',output.sales],['الطلبات',output.orders],['المتوسط',output.average]]) {
            const col = document.createElement('div'); col.className = 'col-12 col-md-4';
            const card = document.createElement('div'); card.className = 'card text-dark p-3';
            card.textContent = label + ': ' + value; col.append(card); grid.append(col);
          }
          result.append(grid);
        }
        if (spec.special === 'theme') {
          const card = document.createElement('div'); card.className = 'card';
          card.style.background = output.background; card.style.color = output.foreground;
          card.style.padding = output.spacing + 'px'; card.textContent = 'بطاقة نظام التصميم';
          result.append(card);
        }
        const pre = document.createElement('pre'); pre.dir = 'auto';
        pre.textContent = JSON.stringify(output, null, 2); result.append(pre);
      }
    } catch (error) {
      if (!active.signal.aborted) result.textContent = error.message || 'حدث خطأ';
    }
  });
  if (spec.special === 'offline' && 'serviceWorker' in navigator)
    navigator.serviceWorker.register('./sw.js').catch(() => {});
}
if (document.querySelector('#app')) mount();
"""
SW = """
const CACHE = 'frontend-notes-v1';
const FILES = ['./', './index.html', './style.css', './ui.mjs', './core.mjs', './spec.json', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys =>
  Promise.all(keys.filter(key => key.startsWith('frontend-notes-') && key !== CACHE).map(key => caches.delete(key))))));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
"""
REACT_APP = r"""
'use client';
import { useState, type FormEvent } from 'react';
import spec from '../spec.json';
import { solve } from '../core.mjs';
export default function App() {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(spec.fields.map(([name, , , value]) => [name, value])));
  const [result, setResult] = useState('');
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try { setResult(JSON.stringify(solve(values), null, 2)); }
    catch (error) { setResult(error instanceof Error ? error.message : 'حدث خطأ'); }
  }
  return <main><h1>{spec.title}</h1><form onSubmit={submit}>
    {spec.fields.map(([name, label, type]) => <label key={name}>{label}
      <input type={type} value={values[name]} onChange={event =>
        setValues(previous => ({...previous, [name]: event.target.value}))} />
    </label>)}
    <button type="submit">تنفيذ</button>
  </form><pre role="status" aria-live="polite">{result}</pre></main>;
}
"""
DECL = "export function solve(input: Record<string, string>): unknown;\n"

GUIDANCE = {
 "web-network": "شغّل الخادم وافتح Network. أرسل /api/example ثم /api/missing وقارن الحالة والتوقيت. لا يتصل الخادم بأي عنوان خارجي.",
 "git-workflow": "داخل نسخة starter نفّذ git init ثم git add . وgit commit -m initial. أنشئ فرع feature/catalog وعدّل README، ثم احفظ التعديل. ارجع للفرع الأصلي وأنشئ تعديلًا متعارضًا قبل الدمج. استخدم git status وgit diff لفحص النتيجة. رفع المستودع إلى GitHub اختياري.",
 "accessible-form": "جرّب البريد غير الصالح ثم الصالح. استخدم Tab للوصول لكل حقل وزر، وراجع إعلان رسالة الحالة بقارئ شاشة.",
 "responsive-catalog": "غيّر أقصى سعر بين 20 و150. افتح وضع الأجهزة في أدوات المتصفح وراجع الشبكة عند 320 و768 و1440 بكسل.",
 "todo-storage": "اختر add واكتب مهمة، ثم احذفها من القائمة أو استخدم remove مع رقم يبدأ من صفر. أعد تحميل الصفحة للتأكد من التخزين المحلي.",
 "github-finder": "ابحث عن octocat أو حساب عام آخر. جرّب اسمًا غير موجود. البحث يحتاج اتصالًا بالإنترنت وقد يخضع لحدود GitHub العامة.",
 "typed-catalog": "راجع النوع Product في src/catalog.ts. جرّب سعرًا سالبًا، ثم شغّل npx tsc --noEmit. أضف اختبارًا لحالة السعر الفارغ.",
 "vite-build": "شغّل npm run dev ثم npm run build وnpm run preview. لتجربة مسار فرعي اضبط BASE_PATH في بيئة التشغيل، مثل /catalog/، وراجع الروابط الناتجة.",
 "react-service-form": "راجع حالة النموذج في src/App.tsx. اختبر كمية صفرًا وكمية صحيحة، ثم أضف اختبار تفاعل للمكون عند توسيع المشروع.",
 "design-tokens": "جرّب light وdark وقيم مسافات مختلفة. راجع بطاقة المعاينة وأضف اختبارًا للتباين قبل اعتماد ثيم جديد.",
 "bootstrap-dashboard": "افتح اللوحة وغيّر المبيعات وعدد الطلبات. جرّب صفر طلبات وراجع المتوسط. صغّر العرض وتحقق من ترتيب بطاقات Bootstrap.",
 "next-catalog": "شغّل npm run dev وافتح /products/desk ثم /products/missing. راجع metadata و/sitemap.xml. اضبط SITE_URL على نطاقك عند النشر وحدث قائمة المنتجات مع الخريطة.",
 "offline-notes": "افتح التطبيق مرة أثناء الاتصال وانتظر تثبيت Service Worker، ثم أعد التحميل مرة ليصبح تحت سيطرته. فعّل Offline في أدوات المتصفح وأعد التحميل. حدّث اسم الكاش عند تغيير الأصول."
}

def create_variant(spec, variant, directory):
    solution = variant == "solution"
    kind = spec["kind"]
    core_body = spec["body"] if solution else "throw new Error('أكمل دالة solve في core.mjs');"
    write(directory / "core.mjs", "export function solve(input) {\n  " + core_body + "\n}\n")
    write(directory / "core.d.mts", DECL)
    public_spec = {k:spec.get(k, "") for k in ["id","title","fields","special"]}
    write(directory / "spec.json", dump(public_spec))
    tests = ["import test from 'node:test';", "import assert from 'node:assert/strict';",
             "import { solve } from './core.mjs';"]
    for i,(input_,expected) in enumerate(spec["cases"]):
        tests.append("test('valid case " + str(i+1) + "', () => assert.deepEqual(solve(" + dump(input_) + "), " + dump(expected) + "));")
    tests.append("test('reject invalid input', () => assert.throws(() => solve(" + dump(spec["invalid"]) + ")));")
    if spec["id"] == "typed-catalog":
        tests.append("test('reject empty price', () => assert.throws(() => solve({name:'Desk', price:''})));")
    write(directory / "core.test.mjs", "\n".join(tests) + "\n")
    write(directory / "style.css", STYLE)
    if kind in ["static","pwa"]:
        write(directory / "index.html", HTML.replace("</head>", '<link rel="manifest" href="./manifest.webmanifest"></head>') if kind == "pwa" else HTML)
        write(directory / "ui.mjs", UI)
        write(directory / "server.mjs", SERVER)
        if kind == "pwa":
            write(directory / "sw.js", SW)
            write(directory / "manifest.webmanifest", dump({"name":"ملاحظات محلية","short_name":"ملاحظات",
              "start_url":"./","display":"standalone","icons":[{"src":"./icon.svg","sizes":"any","type":"image/svg+xml"}]}))
            write(directory / "icon.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" rx="24" fill="#172033"/><path d="M42 55h108M42 96h108M42 137h70" stroke="#fbbf24" stroke-width="12"/></svg>')
    else:
        deps = {}
        devdeps = {"typescript":"^5.8.3", "@types/node":"^22.0.0"}
        scripts = {"dev":"vite", "build":"tsc --noEmit && vite build", "preview":"vite preview", "test":"node --test core.test.mjs"}
        if kind in ["react","next"]:
            deps.update({"react":"19.3.0","react-dom":"19.3.0"})
            devdeps.update({"@types/react":"^19.0.0","@types/react-dom":"^19.0.0"})
        if kind == "next":
            deps["next"] = "16.3.6"
            scripts.update({"dev":"next dev", "build":"next build", "start":"next start"})
            write(directory / "app/layout.tsx", """import type { ReactNode } from 'react';
import '../style.css';
export const metadata = { metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000') };
export default function Layout({children}: {children: ReactNode}) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
""")
            write(directory / "app/page.tsx", "import App from '../src/App';\nexport default function Page() { return <App />; }\n")
            metadata = """export async function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  return {title: products[slug] || 'منتج', alternates: {canonical: '/products/' + encodeURIComponent(slug)}};
}
""" if solution else "export const metadata = { title: 'منتج' };\n// TODO: generateMetadata لكل منتج\n"
            write(directory / "app/products/[slug]/page.tsx", """import { notFound } from 'next/navigation';
const products: Record<string, string> = {desk:'مكتب', pen:'قلم'};
""" + metadata + """export default async function Product({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  if (!Object.hasOwn(products, slug)) notFound();
  return <main><h1>{products[slug]}</h1></main>;
}
""")
            write(directory / "app/sitemap.ts", """export default function sitemap() {
  const base = process.env.SITE_URL || 'http://localhost:3000';
  return ['desk','pen'].map(slug => ({url: base + '/products/' + slug}));
}
""")
            write(directory / "src/App.tsx", REACT_APP)
        else:
            devdeps["vite"] = "8.4.4"
            write(directory / "index.html", """<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>مختبر الفرونت</title></head>
<body><div id="root"></div><script type="module" src="/src/main.ts"></script></body></html>
""")
            if kind == "react":
                write(directory / "src/main.ts", "import './render';\n")
                write(directory / "src/render.tsx", """import { createRoot } from 'react-dom/client';
import App from './App';
import '../style.css';
createRoot(document.getElementById('root')!).render(<App />);
""")
                write(directory / "src/App.tsx", REACT_APP)
            else:
                extra = "import 'bootstrap/dist/css/bootstrap.min.css';\n" if kind == "bootstrap" else ""
                if kind == "bootstrap": deps["bootstrap"] = "5.3.9"
                write(directory / "src/main.ts", extra + """import '../style.css';
import { mount } from '../ui.mjs';
import { formatLabel } from './types';
document.title = formatLabel('مختبر الفرونت');
mount(document.getElementById('root')!);
""")
                write(directory / "src/types.ts", """export type LabLabel = string;
export function formatLabel(label: LabLabel): string { return label.trim(); }
""")
                write(directory / "ui.mjs", UI.replace("if (document.querySelector('#app')) mount();", "").rstrip() + "\n")
                write(directory / "ui.d.mts", "export function mount(root: HTMLElement, solveOverride?: (input: Record<string, string>) => unknown): void;\n")
            write(directory / "vite.config.mjs", "import { defineConfig } from 'vite';\nexport default defineConfig({base: process.env.BASE_PATH || '/'});\n")
        if kind == "vite-ts":
            typed_body = spec["body"] if solution else "throw new Error('أكمل دالة solve في catalog.ts');"
            write(directory / "src/catalog.ts", "export type Product = { name: string; price: number; currency: 'EGP' };\n"
              + "export function solve(input: Record<string, string>): Product {\n  " + typed_body + "\n}\n")
            write(directory / "src/main.ts", "import '../style.css';\nimport { mount } from '../ui.mjs';\n"
              + "import { solve } from './catalog';\nmount(document.getElementById('root')!, solve);\n")
            test_file = directory / "core.test.mjs"
            test_file.write_text(test_file.read_text(encoding="utf-8").replace("'./core.mjs'", "'./src/catalog.ts'"), encoding="utf-8")
        write(directory / "package.json", dump({"name":spec["id"]+"-"+variant,"private":True,
          "type":"module","scripts":scripts,"dependencies":deps,"devDependencies":devdeps}))
        write(directory / "tsconfig.json", dump({"compilerOptions":{
          "target":"ES2022","lib":["ES2022","DOM","DOM.Iterable"],"module":"ESNext",
          "moduleResolution":"Bundler","jsx":"react-jsx","strict":True,"noEmit":True,
          "resolveJsonModule":True,"allowJs":True,"skipLibCheck":True,"esModuleInterop":True,
          **({"plugins":[{"name":"next"}]} if kind == "next" else {})},
          "include":["**/*.ts","**/*.tsx",".next/types/**/*.ts"],"exclude":["node_modules"]}))
    run = "node server.mjs" if kind in ["static","pwa"] else "npm install\nnpm run dev"
    write(directory / "README.md", "# " + ("الحل" if solution else "نقطة البداية") + "\n\n~~~sh\n" + run +
      "\n~~~\n\nاختبارات المنطق\n\n~~~sh\nnode --test core.test.mjs\n~~~\n\n" +
      (("راجع src/catalog.ts وقارن التنفيذ بالاختبارات.\n" if solution else "أكمل دالة solve في src/catalog.ts حتى تنجح الاختبارات.\n") if kind == "vite-ts" else ("راجع core.mjs وقارن التنفيذ بالاختبارات.\n" if solution else "أكمل دالة solve في core.mjs حتى تنجح الاختبارات. الواجهة جاهزة لاستدعائها.\n")) +
      ("\nفي Next.js اضبط رابط الموقع الحقيقي قبل النشر. افتح /products/desk و/products/missing.\n" if kind == "next" else "") +
      ("\nافتح http://127.0.0.1:4173 بعد التشغيل.\n" if kind in ["static","pwa"] else "\nافتح العنوان الذي يظهر في الطرفية.\n") +
      "\n## خطوات المشروع\n\n" + GUIDANCE[spec["id"]] + "\n\n## معايير المراجعة\n\n" +
      "\n".join("- " + task for task in spec["tasks"]) + "\n")

def main():
    DOWNLOADS.mkdir(parents=True, exist_ok=True)
    metadata = [{key: spec[key] for key in ["id","title","kind","tasks"]} for spec in SPECS]
    write(ROOT / "src/data/frontend-projects.ts", "// Generated by scripts/generate-frontend-projects.py\nexport const FRONTEND_PROJECTS = " + dump(metadata) + " as const;\n")
    for spec in SPECS:
        folder = OUT / spec["id"]
        if folder.resolve().parent != OUT.resolve(): raise ValueError("Invalid project path")
        if folder.exists(): shutil.rmtree(folder)
        for variant in ["starter","solution"]: create_variant(spec, variant, folder / variant)
        write(folder / "README.md", "# " + spec["title"] + "\n\nافتح starter أولًا، ثم قارن مع solution بعد المحاولة.\n\n" +
          "\n".join("- " + task for task in spec["tasks"]) + "\n\nكل مجلد يحتوي على تعليمات التشغيل والاختبارات.\n")
        target = DOWNLOADS / ("frontend-" + spec["id"] + ".zip")
        with zipfile.ZipFile(target, "w", zipfile.ZIP_DEFLATED) as archive:
            for file in sorted(folder.rglob("*")):
                if file.is_file(): archive.write(file, str(Path(spec["id"]) / file.relative_to(folder)))
    with zipfile.ZipFile(DOWNLOADS / "frontend-all-projects.zip", "w", zipfile.ZIP_DEFLATED) as archive:
        for spec in SPECS:
            folder = OUT / spec["id"]
            for file in sorted(folder.rglob("*")):
                if file.is_file(): archive.write(file, str(Path(spec["id"]) / file.relative_to(folder)))

if __name__ == "__main__": main()
