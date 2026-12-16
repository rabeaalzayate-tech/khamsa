import { notFound } from 'next/navigation';
const products: Record<string, string> = {desk:'مكتب', pen:'قلم'};
export async function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  return {title: products[slug] || 'منتج', alternates: {canonical: '/products/' + encodeURIComponent(slug)}};
}
export default async function Product({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  if (!Object.hasOwn(products, slug)) notFound();
  return <main><h1>{products[slug]}</h1></main>;
}
