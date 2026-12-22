import type { Metadata } from 'next';
import { OrderSuccessRoute } from '@/features/store/components/OrderSuccessRoute';

export const metadata: Metadata = {
  title: 'تأكيد الطلب | FiveCode Store',
  robots: { index: false, follow: false },
};

export default function StoreOrderSuccessPage() {
  return <OrderSuccessRoute />;
}
