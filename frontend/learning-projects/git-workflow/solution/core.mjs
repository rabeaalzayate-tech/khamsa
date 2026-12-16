export function solve(input) {
  const branch = String(input.branch || '').trim();
  const message = String(input.message || '').trim();
  if (!/^(feature|fix)\/[a-z0-9-]+$/.test(branch) || !message) throw new Error('راجع اسم الفرع والرسالة');
  return { branch, commit: message, next: 'افتح طلب دمج وراجع التغيير' };
}
