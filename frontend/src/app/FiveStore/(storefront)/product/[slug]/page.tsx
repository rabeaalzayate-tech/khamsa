import { permanentRedirect } from 'next/navigation';

interface LegacyProductRedirectProps {
  params: Promise<{ slug: string }>;
}

export default async function LegacyStoreProductRedirect({
  params,
}: LegacyProductRedirectProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  permanentRedirect(`/FiveStore/products/${encodeURIComponent(decodedSlug)}`);
}
