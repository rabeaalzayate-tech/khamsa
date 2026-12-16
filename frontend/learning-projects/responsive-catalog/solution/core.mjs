export function solve(input) {
  const max = Number(input.max);
  if (!Number.isFinite(max) || max < 0) throw new Error('السعر غير صالح');
  return [{name:'دفتر',price:45},{name:'قلم',price:20},{name:'حامل شاشة',price:150}].filter(p => p.price <= max);
}
