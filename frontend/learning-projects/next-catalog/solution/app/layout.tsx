import type { ReactNode } from 'react';
import '../style.css';
export const metadata = { metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000') };
export default function Layout({children}: {children: ReactNode}) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
