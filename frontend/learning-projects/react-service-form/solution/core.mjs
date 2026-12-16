export function solve(input) {
  const name = String(input.name || '').trim();
  const quantity = Number(input.quantity);
  if (!name || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99)
    throw new Error('اكتب اسمًا وكمية من 1 إلى 99');
  return { name, quantity, status: 'طلب صالح' };
}
