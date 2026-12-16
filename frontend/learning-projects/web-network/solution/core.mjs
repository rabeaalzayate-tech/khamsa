export function solve(input) {
  const path = String(input.path || '');
  if (!path.startsWith('/api/')) throw new Error('استخدم مسار API محليًا');
  return { path, method: 'GET', note: 'افتح Network لمراجعة الحالة والتوقيت' };
}
