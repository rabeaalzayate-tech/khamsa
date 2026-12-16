export function solve(input) {
  const slug = String(input.slug || '').trim();
  const products = { desk: 'مكتب', pen: 'قلم' };
  if (!Object.hasOwn(products, slug)) throw new Error('المنتج غير موجود');
  return { slug, title: products[slug], canonical: '/products/' + slug };
}
