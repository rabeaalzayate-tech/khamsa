export function solve(input) {
  const sales = Number(input.sales), orders = Number(input.orders);
  if (!Number.isFinite(sales) || sales < 0 || !Number.isSafeInteger(orders) || orders < 0)
    throw new Error('بيانات اللوحة غير صالحة');
  return { sales, orders, average: orders ? Math.round(sales / orders * 100) / 100 : 0 };
}
