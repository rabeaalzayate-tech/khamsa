import { notFound } from 'next/navigation';
const products: Record<string, string> = {desk:'مكتب', pen:'قلم'};
export const metadata = { title: 'منتج' };
// TODO: generateMetadata لكل منتج
export default async function Product({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  if (!Object.hasOwn(products, slug)) notFound();
  return <main><h1>{products[slug]}</h1></main>;
}
