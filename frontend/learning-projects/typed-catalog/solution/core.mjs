export function solve(input) {
  const name = String(input.name || '').trim();
  const rawPrice = String(input.price || '').trim();
  const price = Number(rawPrice);
  if (!name || !rawPrice || !Number.isFinite(price) || price < 0) throw new Error('منتج غير صالح');
  return { name, price, currency: 'EGP' };
}
