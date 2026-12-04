import type { Metadata } from 'next';
import StoreAccountPage from '../page';

export const metadata: Metadata = {
  title: 'مشترياتي | FiveCode Store — خمسة برمجة بالبلدي',
  description: 'عرض جميع مشترياتك وحالة الدفع وتنزيل الملفات الرقمية بعد التأكيد.',
  robots: {
    index: false,
    follow: false,
  },
};

export default StoreAccountPage;
