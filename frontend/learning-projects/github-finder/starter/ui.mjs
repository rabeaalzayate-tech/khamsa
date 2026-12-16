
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
