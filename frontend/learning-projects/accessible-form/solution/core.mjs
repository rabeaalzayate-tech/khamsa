export function solve(input) {
  const name = String(input.name || '').trim();
  const email = String(input.email || '').trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('راجع الاسم والبريد');
  return { name, email, status: 'تم التحقق' };
}
